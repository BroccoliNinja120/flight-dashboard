import duckdb
import csv

con = duckdb.connect()

url = "https://blobs.duckdb.org/flight-data-partitioned/Year=2024/data_0.parquet"

with open("analytics/model_b_thresholds.csv", newline="") as f:
    thresholds = {
        r["distance_segment"]: int(r["threshold"])
        for r in csv.DictReader(f)
    }

con.execute(f"""
CREATE TEMP TABLE test_predictions AS
WITH eligible AS (
    SELECT
        Reporting_Airline AS airline,
        Origin AS origin,
        CASE
            WHEN Distance < 500 THEN 'Short'
            WHEN Distance < 1500 THEN 'Medium'
            ELSE 'Long'
        END AS distance_segment,
        DepDelay AS departure_delay,
        ArrDelay >= 15 AS actual_late
    FROM read_parquet('{url}')
    WHERE FlightDate >= DATE '2024-06-01'
      AND FlightDate < DATE '2024-07-01'
      AND Cancelled = 0
      AND Diverted = 0
      AND DepDelay IS NOT NULL
      AND ArrDelay IS NOT NULL
      AND Distance IS NOT NULL
),
predictions AS (
    SELECT *,
        departure_delay >= 15 AS pred_a,
        departure_delay >= CASE distance_segment
            WHEN 'Short' THEN {thresholds["Short"]}
            WHEN 'Medium' THEN {thresholds["Medium"]}
            ELSE {thresholds["Long"]}
        END AS pred_b
    FROM eligible
)
SELECT
    airline,
    origin,
    distance_segment,
    actual_late,
    'Model A' AS model_name,
    pred_a AS predicted_late
FROM predictions

UNION ALL

SELECT
    airline,
    origin,
    distance_segment,
    actual_late,
    'Model B' AS model_name,
    pred_b AS predicted_late
FROM predictions
""")

def evaluate(segment_column, filename):

    segment_expr = (
        segment_column if segment_column
        else "'Overall'"
    )

    query = f"""
    WITH confusion AS (
        SELECT
            model_name,
            {segment_expr} AS segment,
            COUNT(*) AS sample_size,
            COUNT(*) FILTER (
                WHERE predicted_late AND actual_late
            ) AS tp,
            COUNT(*) FILTER (
                WHERE predicted_late AND NOT actual_late
            ) AS fp,
            COUNT(*) FILTER (
                WHERE NOT predicted_late AND actual_late
            ) AS fn,
            COUNT(*) FILTER (
                WHERE NOT predicted_late AND NOT actual_late
            ) AS tn
        FROM test_predictions
        GROUP BY 1, 2
    )
    SELECT *,
        ROUND(
            100.0 * (tp + tn) / sample_size, 4
        ) AS accuracy_pct,
        ROUND(
            100.0 * tp / NULLIF(tp + fp, 0), 4
        ) AS precision_pct,
        ROUND(
            100.0 * tp / NULLIF(tp + fn, 0), 4
        ) AS recall_pct,
        ROUND(
            200.0 * tp / NULLIF(2 * tp + fp + fn, 0), 4
        ) AS f1_pct,
        ROUND(
            100.0 * fp / NULLIF(fp + tn, 0), 4
        ) AS false_positive_rate_pct,
        ROUND(
            100.0 * fn / NULLIF(fn + tp, 0), 4
        ) AS false_negative_rate_pct,
        ROUND(
            100.0 * (tp + fp) / sample_size, 4
        ) AS alert_rate_pct,
        ROUND(
            100.0 * (tp + fn) / sample_size, 4
        ) AS actual_late_rate_pct
    FROM confusion
    ORDER BY segment, model_name
    """

    result = con.sql(query)
    result.write_csv(filename)

    print(f"\nSaved: {filename}")

    if segment_column in (None, "distance_segment"):
        result.show(max_width=240)

evaluate(
    None,
    "analytics/test_overall.csv"
)

evaluate(
    "distance_segment",
    "analytics/test_by_distance.csv"
)

evaluate(
    "airline",
    "analytics/test_by_airline.csv"
)

evaluate(
    "origin",
    "analytics/test_by_origin.csv"
)

print("\nFinal holdout testing completed.")
print("Model B thresholds were not modified.")
