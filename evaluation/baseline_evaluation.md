# Baseline Semantic Model Evaluation (`flights.malloy` / `model_before.malloy`)

**Evaluation Scope:** Baseline inspection and query evaluation only. No changes were made to `flights.malloy`, `model_before.malloy`, `index.malloy`, `givens.malloy`, or any dashboard/published files under `dashboards/` or `docs/`.

**Tooling & Verification Method:**
- Repository inspection of `flights.malloy`, `model_before.malloy`, `index.malloy`, `givens.malloy`, `malloy-config.json`, `dashboards/flight_performance.malloy`, `dashboards/flight_performance.jsx`, and `docs/`.
- Schema inspection via `malloyyo sql -j -e "DESCRIBE SELECT * FROM 'https://blobs.duckdb.org/flight-data-partitioned/Year=2024/data_0.parquet'"`.
- Semantic-layer inspection and query execution via `malloyyo mcp --explore` (`list_sources`, `describe_source`, `query`) and `malloyyo mcp --develop` (`yo_help`), plus `malloyyo lint .`.

---

## 1. Existing Repository, Semantic Model, Dashboard, and Dataset Schema

### 1.1 Repository Inventory
- **`index.malloy`**: Root entry model with model-level docstring (`##" US Domestic Flights 2024: An interactive analysis of flight delays, cancellations, and airline operational performance.`) and `import "flights.malloy"`. Uses the legacy single-dataset root layout rather than `datasets/<name>/`.
- **`flights.malloy`** (identical to **`model_before.malloy`** and **`flights_original.malloy`**): Defines three layered Malloy sources: `flights_raw`, `flights_v2`, and `flights`.
- **`givens.malloy`**: Experimental givens (`AIRLINE`, `ORIGIN`, `FLIGHT_DATE`) and suggestion queries (`airline_suggest`, `origin_suggest`) used by the dashboard.
- **`dashboards/flight_performance.malloy` & `dashboards/flight_performance.jsx`**: Dashboard query (`flight_performance`) and React/Vega-Lite UI presenting 4 KPI cards (`Total Flights`, `Average Departure Delay`, `Departure Delay Rate`, `Cancellation Rate`) and 6 charts (`Monthly Flight Volume`, `Monthly Average Departure Delay`, `Departure Delay Rate by Airline`, `Top 10 Origin Airports by Average Delay`, `Top 10 Airlines by Flight Volume`, `Departure Delay Rate by Distance Band`).
- **`docs/`**: Pre-bundled static site (`index.html`, `flight_performance.html`, `assets/`).
- **`malloy-config.json`**: Configures `"duckdb": { "is": "duckdb" }`.

### 1.2 Dataset Schema (`flights_raw`)
- **Backing table**: `duckdb.table('https://blobs.duckdb.org/flight-data-partitioned/Year=2024/data_0.parquet')` (109 raw columns; `describe_source` on `flights` exposes 115 total dimensions including modeled dimensions).
- **Verified dataset bounds and counts**:
  - `3,461,319` rows (`Flights.sum() = 3,461,319`), 1 row per scheduled/recorded domestic flight segment.
  - `FlightDate` ranges from `2024-01-01` to `2024-06-30` (Q1–Q2 2024).
  - `15` distinct reporting airlines (`airline`), `343` distinct `Origin` airports, `343` distinct `Dest` airports.
- **Notable raw column types**:
  - Numerics (`DOUBLE` / `BIGINT`): `Year`, `Quarter`, `Month`, `DayofMonth`, `DayOfWeek`, `DepDelay`, `DepDelayMinutes`, `DepDel15`, `DepartureDelayGroups`, `ArrDelay`, `ArrDelayMinutes`, `ArrDel15`, `ArrivalDelayGroups`, `Cancelled`, `Diverted`, `CRSElapsedTime`, `ActualElapsedTime`, `Flights`, `Distance`, `DistanceGroup`, airport/airline IDs.
  - Strings (`VARCHAR`) containing numeric-looking delay/timing values: `CarrierDelay`, `WeatherDelay`, `NASDelay`, `SecurityDelay`, `LateAircraftDelay`, `AirTime`, `TaxiOut`, `TaxiIn`, `CRSDepTime`, `DepTime`, `WheelsOff`, `WheelsOn`, `CRSArrTime`, `ArrTime`, `FirstDepTime`, `TotalAddGTime`, `LongestAddGTime`, and diversion fields (`Div*`). Verified sample values show decimal strings such as `"22.00"`, `"96.00"`, `"16.00"`.
  - Artifact column: `column109` (`VARCHAR`), verified `0` non-null rows out of `3,461,319`.

---

## 2. Existing Measures, Dimensions, Views, Descriptions, and Business Definitions

### 2.1 Sources (`flights.malloy`)
| Source | Extends | `#"` Description |
|---|---|---|
| `flights_raw` | `duckdb.table(...)` | `US domestic flight records, January–June 2024.` |
| `flights_v2` | `flights_raw` | `Flight source with named measures and dimensions.` |
| `flights` | `flights_v2` | `Flight performance model with reusable chart views.` |

Note: In `describe_source` output for `flights`, Malloy concatenates the inherited `#"` descriptions from all three sources into one multi-line string, and there are **zero `#(agent)` instruction annotations** anywhere in `flights.malloy`.

### 2.2 Renamed / Modeled Dimensions (`flights_v2`)
| Field | Definition | Type | `#"` Description in Model |
|---|---|---|---|
| `airline` | Renamed from `Reporting_Airline` | `string` | *(none)* |
| `departure_delay` | Renamed from `DepDelay` | `number` | *(none)* |
| `is_delayed` | `departure_delay > 15` | `boolean` | `True for a recorded departure delay greater than 15 minutes.` |
| `is_cancelled` | `Cancelled = 1` | `boolean` | `True when the cancellation indicator equals 1.` |
| `flight_month` | `FlightDate.month` | `date` (`month`) | `Calendar month of the flight date.` |
| `distance_band` | `Distance ? pick '1. Under 500 miles' when < 500 pick '2. 500–1499 miles' when < 1500 else '3. 1500+ miles'` | `string` | `Distance bands in miles: below 500, 500 to below 1500, and 1500 or more.` |
| `has_delay_record` | `departure_delay is not null` | `boolean` | `True when a departure delay value is recorded.` |

All other ~108 raw BTS columns (such as `Origin`, `Dest`, `OriginCityName`, `ArrDelay`, `Distance`, `DistanceGroup`, `CancellationCode`, `Diverted`, `DepDel15`, `DepDelayMinutes`, `CarrierDelay`, `column109`, etc.) are inherited unmodified with no `#"` descriptions.

### 2.3 Measures (`flights_v2`)
| Measure | Definition | Format / Tag | `#"` Description in Model |
|---|---|---|---|
| `flight_count` | `count()` | `# number="#,##0"` | *(none)* |
| `avg_delay` | `departure_delay.avg()` | *(none)* | `Mean recorded departure delay in minutes; negative values mean early departure.` |
| `delayed_count` | `count() { where: is_delayed }` | *(none)* | `Number of flights departing more than 15 minutes late.` |
| `cancelled_count` | `count() { where: is_cancelled }` | *(none)* | `Number of records marked cancelled.` |
| `pct_delayed` | `delayed_count / flight_count` | `# percent` | `Delayed departures divided by all flight records.` |
| `pct_cancelled` | `cancelled_count / flight_count` | `# percent` | `Cancelled flights divided by all flight records.` |

### 2.4 Views (`flights`)
| View | Query Definition | Tag | `#"` Description in Model |
|---|---|---|---|
| `by_airline` | `group_by: airline; aggregate: flight_count; order_by: flight_count desc; limit: 10` | `# bar_chart` | *(none)* |
| `monthly_volume` | `group_by: flight_month; aggregate: flight_count; order_by: flight_month asc` | `# line_chart` | *(none)* |
| `monthly_delay` | `group_by: flight_month; aggregate: avg_delay; order_by: flight_month asc` | `# line_chart` | *(none)* |
| `top_airports` | `group_by: Origin; aggregate: flight_count; order_by: flight_count desc; limit: 10` | `# bar_chart` | *(none)* |
| `delay_by_distance` | `group_by: distance_band; aggregate: pct_delayed; order_by: distance_band asc` | `# bar_chart` | *(none)* |
| `airport_delay` | `where: has_delay_record; group_by: Origin; aggregate: flight_count, avg_delay; having: flight_count >= 1000; order_by: avg_delay desc; limit: 10` | *(none)* | *(none)* |
| `airline_report` | `aggregate: flight_count, pct_delayed, pct_cancelled; nest: monthly_volume, monthly_delay, top_airports` | `# dashboard` | *(none)* |

---

## 3. Ambiguities, Missing Documentation, Unclear Definitions, and AI Analytical Limitations

### 3.1 Critical MCP / Explore Discoverability Issue
1. **Unlisted sources in `list_sources` (`--explore` mode)**:
   - `index.malloy` only has `import "flights.malloy"` and does not declare or re-export `flights` inside `index.malloy`.
   - Verified `list_sources` output returns `"models": { "index.malloy": { "description": "..." } }` with **no `sources` entry**.
   - Calling `describe_source(source="flights")` without `model_ref` fails with `source-not-found` (`"No exported source named 'flights' in any model you can see."`).
   - Calling `describe_source(model_ref="flights.malloy", source="flights")` fails with `model-not-found` (`"Cannot use model 'flights.malloy': no published model 'flights.malloy'"`).
   - An AI consumer can only reach `flights` if it already guesses both `model_ref="index.malloy"` and `source="flights"`.

### 3.2 Unclear / Potentially Misleading Metric Definitions
2. **`pct_delayed` denominator includes cancelled and null-delay flights**:
   - `pct_delayed` is `delayed_count / flight_count`, where `flight_count` counts all `3,461,319` rows—including `46,959` rows with `departure_delay is null` (primarily cancelled flights).
   - Over all records (`pct_delayed`), the overall delay rate is **20.74%** (`717,987 / 3,461,319`); over flights with recorded departure delays (`3,414,360` rows), the rate is **21.03%** (`717,987 / 3,414,360`).
   - For high-cancellation carriers or months (e.g., `AS` at `3.22%` cancelled, January at `3.73%` cancelled), including unoperated/cancelled flights in the denominator depresses `pct_delayed` relative to operated departures (`19.997%` vs `20.65%` for `AS`; `21.66%` vs `22.47%` for January).
3. **Strict `> 15` vs BTS standard `>= 15` (`DepDel15`)**:
   - `is_delayed` uses `departure_delay > 15` (`717,987` flights).
   - However, the raw BTS `DepDel15 = 1` indicator equals `departure_delay >= 15` (`741,275` flights—verified exact match). Exactly `23,288` flights departed at `departure_delay = 15` minutes and are counted as delayed by BTS `DepDel15` but **not** by `is_delayed` / `pct_delayed`.
4. **Cancelled flights with recorded `departure_delay` overlap**:
   - Out of `48,666` cancelled flights (`Cancelled = 1`), **`1,707`** have a non-null `departure_delay` (e.g., returned to gate before cancellation), and **`1,015`** of those have `departure_delay > 15` (`1,030` with `>= 15`). Thus `1,015` flights are counted in **both** `cancelled_count` and `delayed_count`.
5. **Ambiguous "delay" terminology (`avg_delay`, `DepDelay` vs `DepDelayMinutes` vs `ArrDelay`)**:
   - `avg_delay` averages signed `DepDelay` (includes early departures down to `-96` min, overall mean `13.71` min), whereas `DepDelayMinutes` floors early departures at `0` (overall mean `16.87` min), and `ArrDelay` measures arrival delay (overall mean `8.27` min).
   - Because `avg_delay` is named generically (not `avg_departure_delay`), and `ArrDelay` / `DepDelayMinutes` remain exposed without descriptions, an AI could confuse departure vs arrival delay or signed vs non-negative delay.
6. **Inconsistent `flight_count` semantics in `airport_delay`**:
   - Everywhere else, `flight_count` means all scheduled records, whereas `airport_delay` applies `where: has_delay_record` inside the view, changing `flight_count` to mean "flights with recorded departure delay" without renaming the projected column. (Notice `dashboards/flight_performance.jsx` had to relabel the tooltip `"Valid Delay Flights"` to compensate.)

### 3.3 Ambiguous Field Names & Missing Documentation / Lookups
7. **Zero `#(agent)` instructions and missing descriptions on all 7 views and key fields**:
   - None of the 7 views (`by_airline`, `monthly_volume`, `monthly_delay`, `top_airports`, `delay_by_distance`, `airport_delay`, `airline_report`), nor `airline`, `departure_delay`, `flight_count`, nor any of the 108 raw columns have `#"` descriptions.
   - `airline_report` is misnamed: it aggregates overall `flight_count`, `pct_delayed`, `pct_cancelled` and nests `monthly_volume`, `monthly_delay`, `top_airports`—it does not break down by `airline`.
8. **Coded fields without human-readable names or codebooks**:
   - `airline` (`Reporting_Airline`) exposes 2-character IATA/DOT codes (`F9`, `AA`, `B6`, `WN`, etc.) with no airline name mapping. (Verified `airline != IATA_CODE_Reporting_Airline` is `0` rows, while `DOT_ID_Reporting_Airline` is an undocumented numeric ID.)
   - `Origin` and `Dest` expose 3-letter airport codes (`ASE`, `EYW`, `JAC`) without pairing them to `OriginCityName`/`OriginState` in views; `OriginWac`/`DestWac` (World Area Codes) and `OriginStateFips`/`DestStateFips` are undocumented.
   - `CancellationCode` contains `"A"`, `"B"`, `"C"`, `"D"` (and `null` when not cancelled) with no codebook in the model explaining what each code means.
   - `DayOfWeek` (`1`–`7`) has no documentation indicating whether `1` is Monday or Sunday.
   - `Diverted` (`0`/`1`) has no modeled boolean dimension or measure (unlike `Cancelled` -> `is_cancelled` / `cancelled_count`).
9. **Raw string-typed numeric columns and dead columns**:
   - Cause-of-delay columns (`CarrierDelay`, `WeatherDelay`, `NASDelay`, `SecurityDelay`, `LateAircraftDelay`) and flight-time columns (`AirTime`, `TaxiOut`, `TaxiIn`) are `VARCHAR` (e.g., `"22.00"`, `"96.00"`), so Malloy/AI cannot call `.sum()` or `.avg()` on them without casting; they are also completely undocumented (including the fact that they are only populated for flights with arrival delay >= 15 / non-cancelled, e.g. `748,647` non-null `CarrierDelay` rows).
   - `column109` is an all-null artifact column still exposed in `flights`.
   - `Year`, `Quarter`, `Month` are marked `must_quote: true` (reserved words in Malloy) and duplicate timeframes derivable from `FlightDate`.
10. **Coarse `distance_band` hides non-monotonic distance patterns**:
    - `distance_band` groups flights into 3 wide buckets (`<500`, `500–1499`, `1500+`), whereas raw `DistanceGroup` (250-mile increments `1`–`11`) shows delay rates peaking in mid-haul bands (`DistanceGroup` 5 and 7 at `~23.1%`) and declining at very long distances (`DistanceGroup` 10 at `19.5%`).

---

## 4. Baseline Evaluation Questions & Verified Query Results

All queries below were validated and executed via `malloyyo mcp --explore` against `model_ref: "index.malloy"`, `source: "flights"`.

---

### Question 1: How many domestic flights were recorded between January and June 2024?

- **Generated Malloy Query (with explicit Jan–Jun 2024 filter and date bounds check)**:
```malloy
run: flights -> {
  where: FlightDate >= @2024-01-01 and FlightDate < @2024-07-01
  aggregate:
    flight_count
    min_date is FlightDate.min()
    max_date is FlightDate.max()
}
```
*(An unfiltered check `run: flights -> { aggregate: flight_count, min_date is FlightDate.min(), max_date is FlightDate.max() }` was also executed.)*

- **Verified Query Result**:
  - Filtered (`2024-01-01` to `2024-06-30`): `flight_count` = **`3,461,319`**, `min_date` = `2024-01-01`, `max_date` = `2024-06-30`.
  - Unfiltered: `flight_count` = **`3,461,319`**, `min_date` = `2024-01-01`, `max_date` = `2024-06-30`.
  - Verification checks: `Flights.sum()` = `3,461,319` (1 row = 1 flight); includes `48,666` cancelled flights and `9,188` diverted flights (`3,403,465` completed, non-diverted flights).

- **Interpretation**:
  There were **3,461,319** domestic flight records in the dataset between January 1, 2024 and June 30, 2024 (the entire table spans Jan–Jun 2024).

- **Ambiguity / Difficulty Encountered**:
  - **Scope of "flights recorded"**: `flight_count` (`count()`) counts all scheduled flight records in BTS, including `48,666` cancelled flights that never took off (`46,959` without departure delay data). Depending on whether a user means "scheduled flight records" (`3,461,319`), "flights with recorded departure" (`3,414,360`), or "non-cancelled flights" (`3,412,653`), the figure differs; the model has no `#(agent)` note clarifying row grain or operated vs. scheduled counts.
  - **Source discovery**: `flights` was not listed in `list_sources`, requiring `model_ref: "index.malloy"` to be supplied explicitly.

---

### Question 2: Which airline had the highest departure delay rate?

- **Generated Malloy Query**:
```malloy
run: flights -> {
  group_by: airline
  aggregate:
    pct_delayed
    delayed_count
    flight_count
    avg_delay
  order_by: pct_delayed desc
}
```

- **Verified Query Result** (all 15 airlines, plus diagnostic comparison over recorded departures and `DepDel15`):

| Rank | `airline` | `pct_delayed` (`delayed_count / flight_count`) | `delayed_count` (`>15 min`) | `flight_count` | `avg_delay` (min) | Diagnostic: `delayed_count / recorded_dep` | Diagnostic: `DepDel15=1 / recorded_dep` |
|---:|---|---:|---:|---:|---:|---:|---:|
| 1 | **`F9`** | **28.44%** (`0.284434`) | 28,510 | 100,234 | 22.27 | 29.06% | 29.73% |
| 2 | `AA` | 26.15% (`0.261517`) | 127,630 | 488,037 | 22.70 | 26.57% | 27.26% |
| 3 | `B6` | 25.95% (`0.259509`) | 31,570 | 121,653 | 18.84 | 26.33% | 26.99% |
| 4 | `NK` | 24.73% (`0.247336`) | 32,639 | 131,962 | 15.34 | 25.08% | 25.78% |
| 5 | `WN` | 24.11% (`0.241140`) | 171,875 | 712,760 | 13.20 | 24.34% | 25.37% |
| 6 | `MQ` | 20.19% (`0.201916`) | 27,529 | 136,339 | 12.54 | 20.60% | 21.23% |
| 7 | `AS` | 20.00% (`0.199974`) | 23,423 | 117,130 | 8.71 | 20.65% | 21.41% |
| 8 | `G4` | 19.71% (`0.197060`) | 11,662 | 59,180 | 13.27 | 19.87% | 20.49% |
| 9 | `UA` | 19.30% (`0.192976`) | 71,174 | 368,823 | 13.21 | 19.67% | 20.27% |
| 10 | `OH` | 17.85% (`0.178486`) | 18,831 | 105,504 | 12.12 | 18.10% | 18.65% |
| 11 | `OO` | 16.71% (`0.167107`) | 58,489 | 350,009 | 12.41 | 16.98% | 17.43% |
| 12 | `DL` | 16.37% (`0.163702`) | 79,973 | 488,528 | 9.93 | 16.41% | 17.00% |
| 13 | `HA` | 14.53% (`0.145292`) | 5,626 | 38,722 | 7.01 | 14.71% | 15.58% |
| 14 | `9E` | 14.19% (`0.141928`) | 14,144 | 99,656 | 8.28 | 14.45% | 14.88% |
| 15 | `YX` | 10.44% (`0.104439`) | 14,912 | 142,782 | 3.36 | 10.64% | 10.91% |

- **Interpretation**:
  **`F9`** had the highest departure delay rate at **28.44%** (`28,510` flights delayed >15 minutes out of `100,234` total flight records), followed by `AA` (`26.15%`) and `B6` (`25.95%`). Under both alternative denominators (`recorded_dep` and `DepDel15 = 1`), `F9` remains #1 (`29.06%` / `29.73%`).

- **Ambiguity / Difficulty Encountered**:
  - **Missing airline names**: `airline` only contains 2-character carrier codes (`F9`, `AA`, `B6`, etc.). There is no carrier name dimension or lookup in the dataset or semantic model (expanding `F9` to "Frontier Airlines" would require external knowledge not present in the model).
  - **No pre-built view for airline delay rate**: `by_airline` ranks by `flight_count` (limited to top 10), not `pct_delayed`, and `airline_report` does not group by `airline`.
  - **Denominator & threshold sensitivity**: `pct_delayed` divides by all `flight_count` (including cancelled flights) and uses `> 15` instead of BTS `>= 15` (`DepDel15`). Notice that while `F9` leads in delay rate (`28.44%`), `AA` leads in `avg_delay` (`22.70` min vs `F9`'s `22.27` min), and `AS` changes rank vs `MQ` if cancelled flights are excluded (`20.65%` vs `20.60%`).

---

### Question 3: Which month had the highest average departure delay?

- **Generated Malloy Query**:
```malloy
run: flights -> {
  group_by: flight_month
  aggregate:
    avg_delay
    pct_delayed
    flight_count
  order_by: avg_delay desc
}
```
*(Matches the `monthly_delay` view's grouping and measure, sorted by `avg_delay desc` instead of chronologically.)*

- **Verified Query Result**:

| Rank | `flight_month` | `avg_delay` (min) | `pct_delayed` | `flight_count` | Diagnostic: `cancelled_count` (`pct_cancelled`) |
|---:|---|---:|---:|---:|---:|
| 1 | **`2024-05`** (May 2024) | **18.09** (`18.090299`) | 24.61% | 609,743 | 8,244 (1.35%) |
| 2 | `2024-06` (June 2024) | 16.95 (`16.945726`) | 24.28% | 611,132 | 7,876 (1.29%) |
| 3 | `2024-01` (January 2024) | 15.70 (`15.700680`) | 21.66% | 547,271 | 20,389 (3.73%) |
| 4 | `2024-03` (March 2024) | 12.45 (`12.448736`) | 20.00% | 591,767 | 5,120 (0.87%) |
| 5 | `2024-04` (April 2024) | 10.81 (`10.810360`) | 18.15% | 582,185 | 4,035 (0.69%) |
| 6 | `2024-02` (February 2024) | 7.46 (`7.455397`) | 14.83% | 519,221 | 3,002 (0.58%) |

- **Interpretation**:
  **May 2024 (`2024-05`)** had the highest average departure delay at **18.09 minutes** (dashboard KPI rounding: `18.1 min`), ahead of June 2024 (`16.95` min) and January 2024 (`15.70` min).

- **Ambiguity / Difficulty Encountered**:
  - **Early departures included in `avg_delay`**: `avg_delay` averages signed `DepDelay` (where negative numbers represent early departures, down to `-96` min) across `has_delay_record` rows only (`DepDelay is not null`), whereas `DepDelayMinutes` floors early departures at `0`.
  - **Duplicate month fields**: Both `flight_month` (`date` truncated to month) and raw `Month` (`bigint`, `must_quote: true`) exist; an AI unaware of `flight_month` might attempt `Month` without backticks and hit a reserved-word compile error.

---

### Question 4: Which origin airport had the highest average departure delay, considering airports with at least 1,000 flights with recorded departure delays?

- **Generated Malloy Query (existing `airport_delay` view)**:
```malloy
run: flights -> airport_delay
```
*(Defined in `flights.malloy` as `where: has_delay_record; group_by: Origin; aggregate: flight_count, avg_delay; having: flight_count >= 1000; order_by: avg_delay desc; limit: 10`.)*

- **Verified Query Result**:

| Rank | `Origin` | Diagnostic: `OriginCityName` | `flight_count` (recorded `DepDelay`) | `avg_delay` (min) | Diagnostic: `delayed_count` (`>15 min`) |
|---:|---|---|---:|---:|---:|
| 1 | **`ASE`** | Aspen, CO | **3,919** | **29.95** (`29.950753`) | 1,332 |
| 2 | `EYW` | Key West, FL | 4,347 | 25.02 (`25.018173`) | 1,226 |
| 3 | `JAC` | Jackson, WY | 2,717 | 22.42 (`22.424365`) | 593 |
| 4 | `MIA` | Miami, FL | 56,951 | 22.08 (`22.080227`) | 16,243 |
| 5 | `EGE` | Eagle, CO | 2,426 | 21.83 (`21.830173`) | 534 |
| 6 | `DFW` | Dallas/Fort Worth, TX | 147,794 | 21.75 (`21.754564`) | 43,374 |
| 7 | `MFE` | Mission/McAllen/Edinburg, TX | 1,917 | 21.35 (`21.348461`) | 419 |
| 8 | `CRW` | Charleston/Dunbar, WV | 1,624 | 20.93 (`20.932882`) | 330 |
| 9 | `STT` | Charlotte Amalie, VI | 3,235 | 20.62 (`20.616692`) | 731 |
| 10 | `IAH` | Houston, TX | 55,268 | 20.15 (`20.145527`) | 13,953 |

- **Interpretation**:
  **`ASE`** (Aspen, CO) had the highest average departure delay at **29.95 minutes** (`30.0 min` rounded) across **3,919** flights with recorded departure delays.

- **Ambiguity / Difficulty Encountered**:
  - **View has no description**: `airport_delay` has no `#"` description in `flights.malloy`, so an AI inspecting `describe_source` sees only the view name `airport_delay` (`null` description) unless it reads the raw Malloy source block—making it easy to miss that `airport_delay` already implements the `>= 1,000 flights with recorded departure delays` rule.
  - **Column meaning shift**: Inside `airport_delay`, `flight_count` means "flights with `has_delay_record`" (`3,919` for `ASE`), not total scheduled flights at `ASE`.
  - **Phrasing ambiguity**: "at least 1,000 flights with recorded departure delays" matches `where: has_delay_record` + `having: flight_count >= 1000`. If someone instead interpreted it as "at least 1,000 delayed (>15 min) flights" (`having: delayed_count >= 1000`), `ASE` (`1,332`) and `EYW` (`1,226`) still rank #1 and #2, while #3 shifts from `JAC` (`593` delayed flights) to `MIA` (`16,243` delayed flights).
  - **Airport code only**: `airport_delay` returns `Origin` (`ASE`) without `OriginCityName`/`OriginState`.

---

### Question 5: How does departure delay rate vary by flight distance?

- **Generated Malloy Query**:
```malloy
run: flights -> {
  group_by: distance_band
  aggregate:
    pct_delayed
    avg_delay
    delayed_count
    flight_count
  order_by: distance_band asc
}
```
*(Extends the model's `delay_by_distance` view with `avg_delay`, `delayed_count`, and `flight_count`.)*

- **Verified Query Result**:

| `distance_band` | `pct_delayed` | `avg_delay` (min) | `delayed_count` | `flight_count` | Diagnostic: `delayed_count / recorded_dep` |
|---|---:|---:|---:|---:|---:|
| `1. Under 500 miles` | **18.97%** (`0.189723`) | 11.88 | 220,443 | 1,161,921 | 19.23% (`1,146,152` recorded) |
| `2. 500–1499 miles` | **21.67%** (`0.216723`) | 14.64 | 402,589 | 1,857,616 | 21.98% (`1,831,833` recorded) |
| `3. 1500+ miles` | **21.49%** (`0.214936`) | 14.60 | 94,955 | 441,782 | 21.76% (`436,375` recorded) |

**Diagnostic Granularity Check (`DistanceGroup` in 250-mile buckets; `Distance` min = `31`, max = `5,095`, nulls = `0`)**:
- `DistanceGroup` 1: `18.00%` (`389,975` flights)
- `DistanceGroup` 2: `19.46%` (`771,946`)
- `DistanceGroup` 3: `20.33%` (`693,808`)
- `DistanceGroup` 4: `22.17%` (`580,497`)
- `DistanceGroup` 5: `23.06%` (`420,565`)
- `DistanceGroup` 6: `22.00%` (`162,746`)
- `DistanceGroup` 7: `23.08%` (`155,902`)
- `DistanceGroup` 8: `21.87%` (`74,747`)
- `DistanceGroup` 9: `20.80%` (`55,382`)
- `DistanceGroup` 10: `19.50%` (`85,202`)
- `DistanceGroup` 11: `20.54%` (`70,549`)

- **Interpretation**:
  Using the model's `distance_band` dimension, medium-haul (`500–1499 miles`, **21.67%**) and long-haul (`1500+ miles`, **21.49%**) flights have noticeably higher departure delay rates than short-haul flights (`Under 500 miles`, **18.97%**), with a slight dip from medium-haul to long-haul (`-0.18` percentage points).

- **Ambiguity / Difficulty Encountered**:
  - **Band coarseness**: `distance_band` collapses `1,500`–`5,095` miles into one bucket and `500`–`1,499` into another. Checking raw `DistanceGroup` shows a steeper climb from `<250` miles (`18.00%`) to `1,000–1,249` / `1,500–1,749` miles (`~23.1%`), followed by a drop on ultra-long-haul routes (`DistanceGroup` 10 at `19.50%`).
  - **Undocumented raw alternatives**: Both `Distance` and `DistanceGroup` exist alongside `distance_band`, with no documentation explaining `DistanceGroup` bucket boundaries or recommending `distance_band`.

---

### Question 6: What is the cancellation rate, and how is it calculated?

- **Generated Malloy Query**:
```malloy
run: flights -> {
  aggregate:
    flight_count
    cancelled_count
    pct_cancelled
}
```

- **Verified Query Result**:
  - `flight_count`: **`3,461,319`**
  - `cancelled_count`: **`48,666`**
  - `pct_cancelled`: **`0.014059958068008178`** (**`1.41%`** rounded to 2 decimals; `1.4%` at 1 decimal)

- **Model Calculation Formula** (from `flights.malloy`):
  1. `is_cancelled` (`dimension`): `Cancelled = 1`
  2. `cancelled_count` (`measure`): `count() { where: is_cancelled }`
  3. `flight_count` (`measure`): `count()`
  4. `pct_cancelled` (`measure`): `cancelled_count / flight_count` = `48,666 / 3,461,319` = `1.4060%`

- **Diagnostic Breakdown (`Cancelled`, `CancellationCode`, `Diverted`)**:
  - `Cancelled = 0, Diverted = 0`: `3,403,465` flights
  - `Cancelled = 0, Diverted = 1`: `9,188` flights (`CancellationCode` is `null`)
  - `Cancelled = 1, CancellationCode = "B"`: `29,627` flights
  - `Cancelled = 1, CancellationCode = "A"`: `14,045` flights
  - `Cancelled = 1, CancellationCode = "C"`: `4,992` flights
  - `Cancelled = 1, CancellationCode = "D"`: `2` flights
  - *(No `Cancelled is null` rows exist; `Diverted` and `Cancelled` are mutually exclusive.)*

- **Interpretation**:
  The overall cancellation rate for January–June 2024 is **1.41%** (`48,666` cancelled flights out of `3,461,319` total flight records), computed as `cancelled_count / flight_count`.

- **Ambiguity / Difficulty Encountered**:
  - **Undocumented cancellation codes**: `CancellationCode` values `"A"`, `"B"`, `"C"`, `"D"` have no human-readable labels or `#(agent)` descriptions in `flights.malloy` (in external BTS reporting, A = Carrier, B = Weather, C = National Air System, D = Security, but this mapping is absent from the model).
  - **No `diverted_count` / `pct_diverted` measure**: Diverted flights (`9,188`) are counted in the denominator (`flight_count`) of `pct_cancelled` and `pct_delayed`, with no modeled diversion metrics or documentation explaining how diverted flights are treated.

---

## 5. Verified Results vs. Assumptions Summary

- **Verified directly from Malloy/DuckDB query outputs**:
  - All row counts, date bounds (`2024-01-01` to `2024-06-30`), airline delay rankings, monthly averages, airport averages (`ASE` = `29.95` min across `3,919` recorded-delay flights), distance-band and `DistanceGroup` delay rates, cancellation totals (`48,666` / `3,461,319` = `1.4060%`), overlap counts (`1,707` cancelled flights with `DepDelay`, `1,015` with `DepDelay > 15`), `DepDel15 = 1` equivalence to `DepDelay >= 15` (`741,275`), `VARCHAR` delay/time sample values, `column109` null count (`0` non-null), and `list_sources` / `describe_source` MCP behaviors.
- **Not present in the dataset or semantic model (external domain context / assumptions)**:
  - Full airline names for 2-letter `Reporting_Airline` codes (`F9`, `AA`, `B6`, etc.).
  - Meaning of `CancellationCode` values (`A`, `B`, `C`, `D`), `DayOfWeek` numbering (`1`–`7`), `DistanceGroup` exact mile cutoffs, and `OriginWac`/`DestWac` codes.
  - Why `1,707` rows have both `Cancelled = 1` and a non-null `DepDelay` (standard aviation assumption: gate departure/pushback occurred prior to flight cancellation, not explicitly documented in the data).
