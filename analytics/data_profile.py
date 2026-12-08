import duckdb

con = duckdb.connect()

url = "https://blobs.duckdb.org/flight-data-partitioned/Year=2024/data_0.parquet"

query = f"""
SELECT
    DATE_TRUNC('month', FlightDate) AS flight_month,
    COUNT(*) AS scheduled_flights,
    COUNT(*) FILTER (
        WHERE Cancelled = 1
    ) AS cancelled_flights,
    COUNT(*) FILTER (
        WHERE Diverted = 1
    ) AS diverted_flights,
    COUNT(*) FILTER (
        WHERE DepDelay IS NULL
    ) AS missing_departure_delay,
    COUNT(*) FILTER (
        WHERE ArrDelay IS NULL
    ) AS missing_arrival_delay,
    COUNT(*) FILTER (
        WHERE Cancelled = 0
          AND Diverted = 0
          AND DepDelay IS NOT NULL
          AND ArrDelay IS NOT NULL
          AND Distance IS NOT NULL
    ) AS eligible_flights,
    COUNT(*) FILTER (
        WHERE Cancelled = 0
          AND Diverted = 0
          AND DepDelay IS NOT NULL
          AND ArrDelay >= 15
          AND Distance IS NOT NULL
    ) AS late_arrivals
FROM read_parquet('{url}')
GROUP BY 1
ORDER BY 1
"""

con.sql(query).show()
