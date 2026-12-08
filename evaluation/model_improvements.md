# Model B Improvements & Validation Report (`model_after.malloy` vs. `model_before.malloy`)

**Scope & File Preservation:**
- **Model A (Baseline Backup):** `model_before.malloy` — unchanged (verified identical to `flights.malloy` and `flights_original.malloy`).
- **Published Dashboard Model:** `flights.malloy`, `givens.malloy`, `dashboards/flight_performance.malloy`, `dashboards/flight_performance.jsx`, and `docs/` — unchanged and verified working.
- **Model B (Improved Model):** `model_after.malloy` — created with all semantic improvements and `export { flights }`.
- **MCP Entry Point:** `index.malloy` — updated to `import { flights } from "model_after.malloy"` and `export { flights }` so `malloyyo mcp --explore` discovers and describes Model B's `flights` source without requiring `model_ref`.

---

## 1. Detailed Improvement Log

### 1.1 MCP Source Discoverability
- **Baseline Issue:** `index.malloy` only contained `import "flights.malloy"` without an `export` statement. In `malloyyo mcp --explore`, `list_sources()` returned no sources under `index.malloy`, `describe_source(source="flights")` failed with `source-not-found`, and `describe_source(model_ref="flights.malloy", source="flights")` failed with `model-not-found`.
- **Improvement Implemented:** Added `export { flights }` in `model_after.malloy` (keeping `flights_raw` internal) and updated `index.malloy` to `import { flights } from "model_after.malloy"` and `export { flights }`.
- **Reason for the Improvement:** `malloyyo mcp --explore` exposes only the sources explicitly exported by `index.malloy` (per `yo_help("repo/datasets")`).
- **Expected Analytical Benefit:** AI agents can discover `flights` via `list_sources()`, inspect its schema via `describe_source(source="flights")`, and query it via `query(source="flights", ...)` without guessing or hardcoding `model_ref`.
- **Actual Validation Result:** Verified via `malloyyo mcp --explore`: `list_sources()` now returns `models["index.malloy"].sources["flights"]`, and both `describe_source(source="flights")` and all `query(source="flights", ...)` calls succeeded (`ok: true`) without specifying `model_ref`.
- **Remaining Limitations:** `malloyyo lint .` still prints an informational notice that root `index.malloy` is the legacy single-dataset layout (compared to `datasets/<name>/index.malloy`). Converting layouts is intentionally deferred per repo rules (`yo_help("repo/convert-single-dataset")`) because this repo is already published/configured at the root.

### 1.2 Comprehensive `#"` Documentation & `#(agent)` Instructions
- **Baseline Issue:** `flights` inherited stacked `#"` descriptions from 3 sources, had **zero `#(agent)` annotations**, and omitted `#"` descriptions on all 7 views, key modeled fields (`airline`, `departure_delay`, `flight_count`), and all 108 raw BTS columns.
- **Improvement Implemented:** Added concise `##"` model-level documentation, a single crisp `#"` source description on `flights`, 5 structured `#(agent)` paragraphs on `flights` plus field/view-level `#(agent)` notes, and one-line `#"` descriptions on **every** exposed dimension (54 total), measure (34 total), and view (10 total).
- **Reason for the Improvement:** Per `yo_help("develop/documenting-models")`, `list_sources` shows `##"` and source `#"` while `describe_source` surfaces `#(agent)` as `instructions` and per-field `#"` descriptions.
- **Expected Analytical Benefit:** AI analysts immediately see grain, row counts, metric formulas, denominator distinctions, overlap warnings, and preferred fields before generating queries.
- **Actual Validation Result:** Verified via `describe_source(source="flights")`: `description` is single-sentence, `instructions` renders all 5 `#(agent)` lines cleanly, every view in `views` has a description, and `malloyyo lint .` passed with zero documentation warnings.
- **Remaining Limitations:** None for `flights`; `flights.malloy` remains undocumented by design because it was left untouched for baseline comparison.

### 1.3 Business Definitions, Denominators, and Metric Preservation
- **Baseline Issue:** `flight_count`, `avg_delay`, `pct_delayed`, and `pct_cancelled` had unclear scope/denominators: `pct_delayed` silently divided by all `flight_count` (including cancelled flights with null `DepDelay`), `is_delayed` used `> 15` without noting BTS `DepDel15` (`>= 15`), and no measure separated scheduled vs. operated vs. recorded-departure populations.
- **Improvement Implemented:**
  - **Preserved exact baseline measures** (`flight_count`, `avg_delay`, `delayed_count`, `cancelled_count`, `pct_delayed`, `pct_cancelled`) with explicit documentation of their formulas and edge cases.
  - **Added explicit population dimensions & measures:** `scheduled_flight_count` (`3,461,319`), `operated_flight_count` (`Cancelled = 0`: `3,412,653`), `recorded_departure_count` (`DepDelay is not null`: `3,414,360`), `completed_flight_count` (`Cancelled = 0 and Diverted = 0`: `3,403,465`), and `diverted_count` / `pct_diverted` (`9,188` / `0.27%`).
  - **Added explicit delay-threshold & denominator variants:**
    - `delayed_count` (`departure_delay > 15`: `717,987`) vs. `delayed_15_plus_count` (`departure_delay >= 15`, matching `DepDel15 = 1`: `741,275`).
    - `pct_delayed_scheduled` (`20.74%`, alias of `pct_delayed`), `pct_delayed_recorded` (`21.03%`), `pct_delayed_15_plus_scheduled` (`21.42%`), `pct_delayed_15_plus_recorded` (`21.71%`), and `pct_operated_delayed` (`21.01%`).
  - **Added unambiguous delay-magnitude measures:** `avg_departure_delay` (`13.71` min, signed), `avg_departure_delay_minutes` (`16.87` min, non-negative), `avg_arrival_delay` (`8.27` min, signed), and `avg_arrival_delay_minutes` (`16.90` min, non-negative).
- **Reason for the Improvement:** Preserving existing measures keeps before/after dashboard parity intact while giving AI agents unambiguous choices for every standard aviation definition.
- **Expected Analytical Benefit:** Prevents silent denominator or threshold mismatches (e.g., `23,288` flights at exactly `15` minutes and `46,959` null-delay rows) and lets agents cite the exact definition used.
- **Actual Validation Result:** Parity queries between Model A and Model B matched identically across overall KPIs, all 15 airlines, all 6 months, all 3 distance bands, and top 10 airports (`exact_match=True`). All new measures compiled and returned exact expected values.
- **Remaining Limitations:** An AI agent still has multiple delay-rate measures to choose from; this relies on the agent reading `#(agent)` guidance to pick and state the appropriate metric.

### 1.4 Cancellation and Delay Overlap Handling
- **Baseline Issue:** `1,707` cancelled flights have non-null `DepDelay`, and `1,015` have `DepDelay > 15` (`1,030` with `>= 15`), causing them to be counted in both `cancelled_count` and `delayed_count` without any model warning or exclusion option.
- **Improvement Implemented:** Documented the `1,707` / `1,015` overlap in `#(agent)` annotations and added explicit dimensions (`is_operated`, `is_cancelled_with_delay_record`, `is_operated_delayed`, `is_operated_delayed_15_plus`) and measures (`cancelled_with_delay_record_count`, `cancelled_and_delayed_count`, `operated_delayed_count`, `operated_delayed_15_plus_count`, `pct_operated_delayed`).
- **Reason for the Improvement:** Users asking for "delays on operated flights" or "cancellations vs. delays" expect mutually exclusive counts or explicit awareness of gate-pushback cancellations.
- **Expected Analytical Benefit:** Eliminates hidden double-counting when analyzing operational reliability across carriers or weather events.
- **Actual Validation Result:** Verified in Model B: `cancelled_with_delay_record_count = 1,707`, `cancelled_and_delayed_count = 1,015`, `operated_delayed_count = 716,972` (`717,987 - 1,015`), and `pct_operated_delayed = 21.01%` (`0.210092`).
- **Remaining Limitations:** `recorded_departure_count` (`3,414,360`) still includes the `1,707` cancelled flights with non-null `DepDelay` because `has_delay_record` literally checks `departure_delay is not null`; `operated_flight_count` (`3,412,653`) and `pct_operated_delayed` are provided for strict non-cancelled analysis.

### 1.5 Ambiguous Field Names & Misleading `airline_report` View Name
- **Baseline Issue:** `airline_report` was named as an airline breakdown despite aggregating overall network KPIs and nesting `monthly_volume`, `monthly_delay`, and `top_airports`. Inside `airport_delay`, `flight_count` actually meant "recorded-delay flights" due to `where: has_delay_record`. Raw `ArrDelay` lacked a paired name alongside `departure_delay`, and `avg_delay` lacked "departure" in its name.
- **Improvement Implemented:**
  - Renamed `airline_report` to `network_performance_report` (and added a real `airline_delay_ranking` view grouped by `airline, airline_name`).
  - Updated `airport_delay` to project `recorded_departure_count` (instead of `flight_count`), `origin_city`, `origin_state`, `delayed_count`, `pct_delayed_recorded`, and `avg_delay`.
  - Renamed `ArrDelay` to `arrival_delay`, `ArrDelayMinutes` to `arrival_delay_minutes`, `DepDelayMinutes` to `departure_delay_minutes`, `CRSElapsedTime` to `scheduled_elapsed_minutes`, `ActualElapsedTime` to `actual_elapsed_minutes`, `OriginCityName`/`OriginState` to `origin_city`/`origin_state` (and `dest_*`), and added `avg_departure_delay`.
- **Reason for the Improvement:** Eliminates misleading names that trick AI agents into picking the wrong view (`airline_report`) or misinterpreting a filtered column (`flight_count` inside `airport_delay`).
- **Expected Analytical Benefit:** Higher view-selection accuracy and clearer output tables without requiring post-query column relabeling.
- **Actual Validation Result:** Both `network_performance_report` and `airport_delay` executed cleanly in `--explore` mode (`ok: true`, `problems: []`), with `airport_delay` returning `ASE` (Aspen, CO) at `29.95` min across `3,919` `recorded_departure_count`.
- **Remaining Limitations:** Queries written explicitly against Model A's `airline_report` view name will not find `airline_report` in Model B (intentional correction per requirement 7).

### 1.6 Safe Numeric Conversions for `VARCHAR` Operational Fields
- **Baseline Issue:** `CarrierDelay`, `WeatherDelay`, `NASDelay`, `SecurityDelay`, `LateAircraftDelay`, `AirTime`, `TaxiOut`, and `TaxiIn` were stored as `VARCHAR` (e.g., `"22.00"`, `"96.00"`), preventing `.avg()` / `.sum()` without runtime errors or manual casts.
- **Improvement Implemented:** Computed regex-guarded numeric dimensions in internal `flights_raw` (`pick trim(col)::number when col is not null and trim(col) ~ r'^-?[0-9]+(\.[0-9]+)?$' else null`), projected them cleanly into `flights` (`carrier_delay_minutes`, `weather_delay_minutes`, `nas_delay_minutes`, `security_delay_minutes`, `late_aircraft_delay_minutes`, `air_time_minutes`, `taxi_out_minutes`, `taxi_in_minutes`), and added corresponding `avg_*` measures.
- **Reason for the Improvement:** Ensures malformed, empty, or whitespace-only text safely evaluates to `NULL` rather than throwing a DuckDB cast failure, while keeping raw `VARCHAR` columns out of the published `flights` source.
- **Expected Analytical Benefit:** AI agents can directly analyze delay causes (carrier, weather, NAS, security, late aircraft) and taxi/air times using typed numeric measures.
- **Actual Validation Result:** Verified SQL scan of all 8 columns found `0` invalid non-null values; synthetic edge-case validation (`'22.00'`, `' -5.5 '`, `''`, `'   '`, `'N/A'`, `NULL`) returned `22`, `-5.5`, and `NULL` for all invalid/empty cases without errors. In Model B, all 8 `avg_*` measures executed cleanly (`avg_air_time_minutes = 116.04`, `avg_taxi_out_minutes = 17.83`, `avg_taxi_in_minutes = 8.19`, `avg_carrier_delay_minutes = 23.61`, `avg_weather_delay_minutes = 4.70`, `avg_nas_delay_minutes = 14.13`, `avg_security_delay_minutes = 0.14`, `avg_late_aircraft_delay_minutes = 29.55`).
- **Remaining Limitations:** Delay-cause columns in BTS (`CarrierDelay`, etc.) are only populated for qualifying delayed arrivals (`748,647` rows for `CarrierDelay`), so their averages reflect conditional means across populated rows rather than all flights (documented in `#"`).

### 1.7 Human-Readable Labels for Coded Dimensions
- **Baseline Issue:** `airline` (`F9`, `AA`), `CancellationCode` (`A`–`D`), `DayOfWeek` (`1`–`7`), and `DistanceGroup` (`1`–`11`) exposed raw codes without labels.
- **Improvement Implemented:** Added verified `pick` dimensions:
  - `airline_name` for all 15 reporting carriers verified against BTS TranStats (`F9` -> `'Frontier Airlines'`, `AA` -> `'American Airlines'`, etc., with `else airline`).
  - `cancellation_reason` (`'A'` -> `'Carrier'`, `'B'` -> `'Weather'`, `'C'` -> `'National Air System'`, `'D'` -> `'Security'`, `'Not Cancelled'` when `Cancelled = 0`).
  - `day_of_week_name` (`1` = `'Monday'` .. `7` = `'Sunday'`, verified directly against `STRFTIME(FlightDate, '%A')`).
  - `distance_group_label` (`1`..`11` mapped to verified 250-mile ranges, e.g., `'01. Under 250 miles'` .. `'11. 2,500+ miles'`).
- **Reason for the Improvement:** Avoids requiring an AI agent to guess or recall carrier/cancellation/weekday codes from memory.
- **Expected Analytical Benefit:** Directly produces human-readable tables and charts; eliminates errors like confusing `DayOfWeek = 1` (Monday vs. Sunday).
- **Actual Validation Result:** Verified via `airline_delay_ranking`, `cancellation_breakdown`, `delay_by_distance_group`, and weekday aggregation queries (`Monday`..`Sunday` matched `DayOfWeek` 1..7 with zero nulls).
- **Remaining Limitations:** Unseen airline codes in future partitions fall back to the raw 2-letter code (`else airline`). Airport names beyond `OriginCityName`/`DestCityName` (e.g., full airport facility names) are not in the Parquet source and were not invented.

### 1.8 Improved Views & Exclusion of Irrelevant Raw Fields
- **Baseline Issue:** Model A exposed 115 dimensions including dead `column109` (100% null), 40+ empty/sparse diversion-leg fields (`Div1*`–`Div5*`), reserved-word `Year`/`Quarter`/`Month` (`must_quote: true`), redundant numeric IDs (`OriginAirportSeqID`, `OriginWac`, etc.), and raw `VARCHAR` columns—while lacking views for airline delay ranking, cancellation reasons, and fine-grained distance analysis.
- **Improvement Implemented:** Used a query-stage projection (`flights_raw -> { select: ... }`) to exclude ~61 irrelevant, broken, or redundant raw columns (reducing dimensions from 115 to 54 well-documented fields), enriched existing views (`by_airline`, `monthly_volume`, `monthly_delay`, `top_airports`, `delay_by_distance`, `airport_delay`), and added `airline_delay_ranking`, `delay_by_distance_group`, `cancellation_breakdown`, and `network_performance_report`.
- **Reason for the Improvement:** Malloy's `except:` removes raw columns before inherited expressions resolve, so projecting clean columns via `flights_raw -> { select: ... }` is the cleanest pure-Malloy way to drop raw `VARCHAR` sources after parsing them.
- **Expected Analytical Benefit:** Reduces `describe_source` noise by >50%, prevents reserved-word syntax errors on `Year`/`Month`/`Quarter`, and gives AI agents ready-to-run views for common analytical questions.
- **Actual Validation Result:** All 10 views compiled and executed with `ok: true`, `problems: []`. Dimension count dropped from `115` (Model A) to `54` (Model B), with zero `must_quote` reserved-word fields remaining.
- **Remaining Limitations:** Detailed multi-leg diversion fields (`Div1Airport`..`Div5TailNum`) and raw HHMM strings (`CRSDepTime`, `DepTime`, `CRSArrTime`, `ArrTime`) were omitted to keep the schema focused; `DepTimeBlk`/`ArrTimeBlk` remain available for time-of-day analysis.

---

## 2. Unsupported Syntax / Technical Notes Observed During Development
- `import { flights as alias } from "..."` is **unsupported** (`syntax-error: Unsupported keyword 'as'`).
- `except: RawCol` in `extend` **cannot** hide a raw column that an inherited `dimension:` in the same inheritance chain still references (`failed-field-definition`). Using `flights_raw -> { select: ... } extend { ... }` cleanly solved this in pure Malloy.
- `duckdb.sql(...)` is **not valid** inside a scalar `dimension:` expression; native `trim(col)::number` combined with `trim(col) ~ r'^-?[0-9]+(\.[0-9]+)?$'` inside `pick ... else null` compiles cleanly to DuckDB `TRY`-equivalent `CASE WHEN REGEXP_MATCHES(...) THEN CAST(...) ELSE NULL END`.

---

## 3. Complete Validation Summary

### 3.1 Lint, Compilation, and Preservation Checks
- `malloyyo lint .`: Passed (`✓ flight_performance`, zero documentation warnings).
- `compile_file` (`malloyyo mcp --develop`):
  - `model_before.malloy`: `ok=True`, `problems=[]`
  - `model_after.malloy`: `ok=True`, `problems=[]`
  - `index.malloy`: `ok=True`, `problems=[]`
  - `dashboards/flight_performance.malloy`: `ok=True`, `problems=[]`
- Backup parity (`Compare-Object` in PowerShell): Zero differences between `flights.malloy`, `model_before.malloy`, and `flights_original.malloy`.

### 3.2 Model A vs. Model B Parity Verification
All shared metrics returned **exact row-for-row matches** (`exact_match=True`):
- Overall KPIs (`flight_count=3,461,319`, `avg_delay=13.7078`, `delayed_count=717,987`, `cancelled_count=48,666`, `pct_delayed=0.207432`, `pct_cancelled=0.014060`): `1` row matched.
- By airline (`airline`): `15` rows matched.
- By month (`flight_month`): `6` rows matched.
- By distance band (`distance_band`): `3` rows matched.
- Top 10 origin airports (`where: has_delay_record`, `having: count() >= 1000`): `10` rows matched.

### 3.3 Existing Dashboard Verification
- Executed `run: flight_performance` against `dashboards/flight_performance.malloy`: `ok=True`, `problems=[]`.
- Verified KPIs (`flight_count: 3461319`, `avg_delay: 13.707809369837978`, `pct_delayed: 0.20743161783123718`, `pct_cancelled: 0.014059958068008178`) and all 5 nested arrays (`monthly_trend`: 6, `by_airline`: 10, `delay_rate_by_airline`: 15, `top_delayed_airports`: 10, `delay_by_distance`: 3).

### 3.4 Model B New Metrics & Views Verification (`malloyyo mcp --explore`, no `model_ref`)
- **Population & overlap measures:** `scheduled_flight_count = 3,461,319`, `operated_flight_count = 3,412,653`, `recorded_departure_count = 3,414,360`, `completed_flight_count = 3,403,465`, `diverted_count = 9,188` (`pct_diverted = 0.27%`), `cancelled_with_delay_record_count = 1,707`, `cancelled_and_delayed_count = 1,015`.
- **Distinguished delay metrics:** `delayed_15_plus_count = 741,275`, `operated_delayed_count = 716,972`, `operated_delayed_15_plus_count = 740,245`, `pct_delayed_recorded = 21.03%`, `pct_delayed_15_plus_scheduled = 21.42%`, `pct_delayed_15_plus_recorded = 21.71%`, `pct_operated_delayed = 21.01%`, `avg_departure_delay_minutes = 16.87`, `avg_arrival_delay = 8.27`, `avg_arrival_delay_minutes = 16.90`.
- **All 10 views executed with `ok=True`, `problems=[]`:** `by_airline` (10 rows), `airline_delay_ranking` (15 rows), `monthly_volume` (6 rows), `monthly_delay` (6 rows), `top_airports` (10 rows), `delay_by_distance` (3 rows), `delay_by_distance_group` (11 rows), `airport_delay` (10 rows), `cancellation_breakdown` (4 rows), `network_performance_report` (1 row with 5 nested tables).
