# US Domestic Flight Analytics

An integrated business intelligence and predictive analytics project examining US domestic flight performance, semantic model quality, arrival-delay prediction, and interactive visualisation design.

**Author:** Chan Hao Nham (Evan)  
**Programme:** MS in Business Analytics, Gonzaga University  
**Analysis period:** January–June 2024

## Live Dashboard

[Launch the Interactive Analytics Portal](https://broccolininja120.github.io/flight-dashboard/)

The portal integrates four analytical dashboards through a unified navigation interface. Dashboards are loaded on demand and retain their interactive state when users switch between modules.

## 1. Business Objectives

This project addresses four analytical objectives:

- Understand operational flight performance, departure delays, and cancellations.
- Evaluate whether improved semantic definitions help AI agents answer analytical questions more efficiently.
- Compare two arrival-delay prediction rules using an independent holdout dataset.
- Evaluate visualisation frameworks and interaction designs for business decision-making.

The intended audience includes airline operations managers, business analysts, and data professionals.

## 2. Dataset

The project uses US domestic flight records for January–June 2024.

| Attribute | Description |
|---|---|
| Total records | 3,461,319 |
| Granularity | Individual flight record |
| Coverage | US domestic flights |
| Analysis period | January–June 2024 |
| Storage format | Parquet |
| Query engine | DuckDB |
| Semantic modelling | Malloy |

Key variables include airline, origin airport, destination airport, flight date, distance, departure delay, arrival delay, cancellation status, and delay causes.

## 3. Analytics Modules

### Flight Performance

[Open Dashboard](https://broccolininja120.github.io/flight-dashboard/#flight_performance)

Descriptive analysis of flight operations, including:

- Flight volume and monthly trends
- Average departure delay
- Delayed flight percentage
- Cancellation rate
- Airline and airport performance
- Distance-related delay patterns

Interactive filters allow users to explore airlines, origin airports, and reporting periods.

### AI Semantic Model Evaluation

[Open Dashboard](https://broccolininja120.github.io/flight-dashboard/#ai_model_evaluation)

Two semantic models were evaluated using twelve analytical questions and five scoring criteria.

Model A represents the baseline semantic model. Model B introduces clearer metric definitions, business terminology, descriptive annotations, curated dimensions, and reusable analytical views.

| Evaluation Metric | Model A | Model B |
|---|---:|---:|
| Total score | 109/120 | 120/120 |
| Score rate | 90.83% | 100.00% |
| Query attempts | 28 | 15 |
| Failed attempts | 2 | 0 |
| Question completion | 100% | 100% |

The improved semantic model achieved a 9.17 percentage-point increase in evaluation score and a 46.43% reduction in query attempts.

Both models received full numerical accuracy scores. The primary improvements therefore relate to semantic usability, metric selection, business interpretation, and query efficiency rather than numerical accuracy alone.

### Predictive Model Evaluation

[Open Dashboard](https://broccolininja120.github.io/flight-dashboard/#predictive_model_evaluation)

The predictive task identifies flights at risk of arriving at least 15 minutes late using observed departure delay.

#### Model A: Baseline Rule

A flight is classified as at risk when its departure delay is at least 15 minutes.

#### Model B: Calibrated Rule

Departure-delay thresholds are adjusted according to flight distance.

| Distance Segment | Threshold |
|---|---:|
| Short: below 500 miles | 18 minutes |
| Medium: 500–1,499 miles | 19 minutes |
| Long: 1,500 miles and above | 21 minutes |

These are rule-based classifiers rather than trained machine learning algorithms.

#### Evaluation Design

| Dataset | Period | Eligible Flights |
|---|---|---:|
| Training | January–April 2024 | 2,202,967 |
| Validation | May 2024 | 599,226 |
| Holdout testing | June 2024 | 601,272 |

Cancelled flights, diverted flights, and records with missing required predictive variables are excluded.

June data is reserved for holdout evaluation and is not used for threshold calibration.

#### Holdout Results

| Metric | Model A | Model B |
|---|---:|---:|
| Accuracy | 91.10% | 92.12% |
| Precision | 81.75% | 87.96% |
| Recall | 82.77% | 79.27% |
| F1 score | 82.26% | 83.39% |
| True positives | 124,108 | 118,863 |
| False positives | 27,703 | 16,275 |
| False negatives | 25,837 | 31,082 |
| True negatives | 423,624 | 435,052 |

Model B improves precision, accuracy, and F1 score at the expense of recall.

#### Business Impact

Compared with Model A, Model B produces:

- 16,673 fewer operational alerts
- 10.98% lower alert workload
- 11,428 fewer false alerts
- 41.25% reduction in false alerts
- 5,245 additional missed late arrivals

The break-even ratio between missed-delay cost and false-alert cost is approximately 2.179.

Model B is preferable when the cost of a missed late arrival is less than 2.179 times the cost of a false alert, assuming the cost model considers only false positives and false negatives.

Model A may be preferable when identifying as many late arrivals as possible is the operational priority.

An interactive cost simulator allows decision-makers to evaluate these trade-offs under different cost assumptions.

### Visualisation Framework Comparison

[Open Dashboard](https://broccolininja120.github.io/flight-dashboard/#visualisation_comparison)

Three visualisation frameworks are compared using equivalent predictive evaluation data:

| Framework | Primary Strength |
|---|---|
| Vega-Lite | Declarative and reproducible chart specifications |
| Custom React SVG | Detailed control over visual design and behaviour |
| Plotly.js | Built-in interactive visualisation capabilities |

The dashboard includes shared filters, comparable chart scales, alternative tooltip designs, and validation tables.

Basic tooltips are compared with context-rich tooltips containing additional information such as sample size, precision, recall, and F1 score changes.

## 4. Semantic Model Architecture

The semantic layer separates raw data fields from curated business definitions.

Key improvements include:

- Explicit metric definitions and denominators
- Human-readable airline and cancellation labels
- Reusable dimensions, measures, and analytical views
- Clear distinctions between alternative delay definitions
- Safe conversion of numeric fields stored as text
- Protected predictive threshold definitions
- Null-safe predictive performance calculations
- Source and field descriptions for AI-assisted analysis

The baseline model is retained to support comparative evaluation and reproducibility.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| Malloy | Semantic modelling and analytical queries |
| DuckDB | Analytical query execution |
| Python | Data profiling and predictive rule evaluation |
| Parquet | Columnar data storage |
| React | Interactive dashboard development |
| Vega-Lite | Declarative visualisation |
| SVG | Custom visualisation components |
| Plotly.js | Interactive charts |
| HTML, CSS, JavaScript | Integrated analytics portal |
| Git and GitHub | Version control |
| GitHub Pages | Public deployment |
| PowerShell | Automated build workflow |

## 6. Repository Structure

    flight-dashboard/
    |
    |-- analytics/                  Predictive analysis scripts and results
    |-- dashboards/                 Malloy queries and React dashboards
    |-- evaluation/                 AI evaluation evidence and results
    |-- portal/                     Integrated portal source
    |-- docs/                       Published GitHub Pages website
    |
    |-- model_before.malloy         Baseline semantic model
    |-- model_after.malloy          Improved semantic model
    |-- predictive_model.malloy     Predictive definitions and measures
    |-- predictive_givens.malloy    Predictive dashboard filters
    |-- evaluation.malloy           AI evaluation semantic model
    |-- givens.malloy               Flight performance filters
    |-- index.malloy                Semantic model entry point
    |-- build.ps1                   Automated build script
    |-- package.json                JavaScript dependencies
    |-- README.md                   Project documentation

## 7. Build and Deployment

Prerequisites:

- Node.js and npm
- Malloyyo CLI
- Python
- Git
- PowerShell

Install JavaScript dependencies:

    npm install

Validate the dashboards:

    malloyyo lint .

Run the development server:

    malloyyo dashboard dev --port 4175

Build the complete analytics portal:

    .\build.ps1

Preview the published website locally:

    python -m http.server 4176 --directory docs

The automated build script validates the dashboards, generates the static website, restores the evaluation CSV, and restores the custom master portal.

GitHub Pages serves the published website from the docs directory on the main branch.

## 8. Limitations

- The dataset covers six months of historical flight operations.
- Predictive performance is evaluated on one monthly holdout period.
- Observed departure delay is required, so predictions are intended for use at or after departure rather than before departure.
- Distance-specific thresholds may not generalise to every airline or airport.
- Higher precision does not necessarily imply better operational outcomes when missed delays are costly.
- Cost simulator values represent hypothetical business assumptions rather than verified airline operating costs.
- AI evaluation scores reflect recorded evaluator assessments and have not been independently re-scored.
- Direct AI answers are reconstructed from recorded evaluation evidence rather than verbatim response transcripts.
- Overview KPIs are fixed benchmark summaries; filters operate independently within each dashboard.
- User testing and subsequent design feedback are documented separately when completed.

## 9. Future Development

Potential extensions include:

- Rolling monthly validation and performance monitoring
- Airline-specific threshold calibration
- Additional weather, airport congestion, and route variables
- Comparison with statistical and machine learning classifiers
- Operational cost estimation using airline-specific data
- Further semantic model evaluation with independent AI agents
- Dashboard usability testing and accessibility improvements

## Author

Chan Hao Nham (Evan)

MS in Business Analytics  
Gonzaga University

This project demonstrates the integration of semantic modelling, business intelligence, predictive analytics, interactive visualisation, and business decision support.