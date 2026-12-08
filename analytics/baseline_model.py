import duckdb

con = duckdb.connect()

url = "https://blobs.duckdb.org/flight-data-partitioned/Year=2024/data_0.parquet"

query = f"""
WITH eligible AS (
    SELECT
        CASE
            WHEN MONTH(FlightDate) <= 4 THEN 'Training'
            WHEN MONTH(FlightDate) = 5 THEN 'Validation'
            ELSE 'Testing'
        END AS dataset_split,
        DepDelay >= 15 AS predicted_late,
        ArrDelay >= 15 AS actual_late
    FROM read_parquet('{url}')
    WHERE Cancelled = 0
      AND Diverted = 0
      AND DepDelay IS NOT NULL
      AND ArrDelay IS NOT NULL
      AND Distance IS NOT NULL
),
confusion AS (
    SELECT
        dataset_split,
        COUNT(*) AS total_flights,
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
    FROM eligible
    GROUP BY dataset_split
)
SELECT
    dataset_split,
    total_flights,
    tp,
    fp,
    fn,
    tn,
    ROUND((tp + tn) * 100.0 / total_flights, 2)
        AS accuracy_pct,
    ROUND(tp * 100.0 / NULLIF(tp + fp, 0), 2)
        AS precision_pct,
    ROUND(tp * 100.0 / NULLIF(tp + fn, 0), 2)
        AS recall_pct,
    ROUND(2.0 * tp / NULLIF(2 * tp + fp + fn, 0), 4)
        AS f1_score
FROM confusion
ORDER BY CASE dataset_split
    WHEN 'Training' THEN 1
    WHEN 'Validation' THEN 2
    ELSE 3
END
"""

result = con.sql(query)

result.show(max_width=200)

result.write_csv("analytics/baseline_model_results.csv")

print("Baseline model results saved successfully.")
