import duckdb
import csv
from itertools import product

con = duckdb.connect()

url = "https://blobs.duckdb.org/flight-data-partitioned/Year=2024/data_0.parquet"

con.execute(f"""
CREATE TEMP TABLE historical_flights AS
SELECT
    CASE
        WHEN MONTH(FlightDate) <= 4 THEN 'Training'
        ELSE 'Validation'
    END AS dataset_split,
    CASE
        WHEN Distance < 500 THEN 'Short'
        WHEN Distance < 1500 THEN 'Medium'
        ELSE 'Long'
    END AS distance_segment,
    DepDelay AS departure_delay,
    ArrDelay >= 15 AS actual_late
FROM read_parquet('{url}')
WHERE FlightDate >= DATE '2024-01-01'
  AND FlightDate < DATE '2024-06-01'
  AND Cancelled = 0
  AND Diverted = 0
  AND DepDelay IS NOT NULL
  AND ArrDelay IS NOT NULL
  AND Distance IS NOT NULL
""")

query = """
WITH thresholds AS (
    SELECT range AS threshold
    FROM range(0, 41)
),
confusion AS (
    SELECT
        dataset_split,
        distance_segment,
        threshold,
        COUNT(*) AS sample_size,
        COUNT(*) FILTER (
            WHERE departure_delay >= threshold
              AND actual_late
        ) AS tp,
        COUNT(*) FILTER (
            WHERE departure_delay >= threshold
              AND NOT actual_late
        ) AS fp,
        COUNT(*) FILTER (
            WHERE departure_delay < threshold
              AND actual_late
        ) AS fn,
        COUNT(*) FILTER (
            WHERE departure_delay < threshold
              AND NOT actual_late
        ) AS tn
    FROM historical_flights
    CROSS JOIN thresholds
    GROUP BY 1, 2, 3
)
SELECT *,
    tp * 1.0 / NULLIF(tp + fp, 0) AS precision,
    tp * 1.0 / NULLIF(tp + fn, 0) AS recall,
    2.0 * tp / NULLIF(2 * tp + fp + fn, 0) AS f1
FROM confusion
ORDER BY dataset_split, distance_segment, f1 DESC
"""

result = con.sql(query)

result.write_csv("analytics/threshold_search.csv")

rows = result.fetchall()
columns = [c[0] for c in result.description]
records = [dict(zip(columns, r)) for r in rows]

segments = ["Short", "Medium", "Long"]
candidates = {}

for segment in segments:
    training = [
        r for r in records
        if r["dataset_split"] == "Training"
        and r["distance_segment"] == segment
    ]

    training.sort(
        key=lambda r: (-r["f1"], abs(r["threshold"] - 15), r["threshold"])
    )

    candidates[segment] = [
        r["threshold"] for r in training[:5]
    ]

    print(f"{segment} training candidates: {candidates[segment]}")

validation = {
    (r["distance_segment"], r["threshold"]): r
    for r in records
    if r["dataset_split"] == "Validation"
}

combinations = []

for thresholds in product(*(candidates[s] for s in segments)):
    selected = [
        validation[(s, t)]
        for s, t in zip(segments, thresholds)
    ]

    tp = sum(r["tp"] for r in selected)
    fp = sum(r["fp"] for r in selected)
    fn = sum(r["fn"] for r in selected)

    f1 = 2 * tp / (2 * tp + fp + fn)

    combinations.append({
        "thresholds": thresholds,
        "f1": f1,
        "tp": tp,
        "fp": fp,
        "fn": fn
    })

combinations.sort(
    key=lambda r: (
        -r["f1"],
        sum(abs(t - 15) for t in r["thresholds"]),
        r["thresholds"]
    )
)

best = combinations[0]

print("\nFINAL MODEL B THRESHOLDS")

with open(
    "analytics/model_b_thresholds.csv",
    "w",
    newline=""
) as f:
    writer = csv.writer(f)
    writer.writerow(["distance_segment", "threshold"])

    for segment, threshold in zip(
        segments, best["thresholds"]
    ):
        writer.writerow([segment, threshold])
        print(f"{segment}: {threshold} minutes")

print("\nMODEL B VALIDATION PERFORMANCE")
print(f"Precision: {best['tp'] / (best['tp'] + best['fp']):.4%}")
print(f"Recall: {best['tp'] / (best['tp'] + best['fn']):.4%}")
print(f"F1-score: {best['f1']:.4%}")

print("\nCalibration completed.")
print("June testing data was not used in calibration.")
