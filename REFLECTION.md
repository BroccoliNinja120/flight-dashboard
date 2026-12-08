# US Domestic Flight Analytics

Decision Brief & Reflection | Chan Hao Nham (Evan)
MS in Business Analytics, Gonzaga University | 8 December 2026

GitHub repository  https://github.com/BroccoliNinja120/flight-dashboard

Live dashboard  https://broccolininja120.github.io/flight-dashboard/

## Part 1: Executive Decision Brief

### 1. Business Context & Analytical Models Compared

I chose flight performance because of my background in shipping and logistics at COSCO Shipping Lines. Working in Customer Service and later in Sales and Marketing for the Europe and Mediterranean trade gave me a practical appreciation of schedule disruptions and their effects on customer commitments and coordination between departments. Although aviation and maritime shipping operate differently, both face the challenge of managing delays with limited resources. My dashboard helps airline operations managers decide which late-arrival alert rule to adopt. Model A flags flights with a departure delay of at least 15 minutes; Model B uses distance-specific thresholds of 18, 19 and 21 minutes. Both predict arrivals at least 15 minutes late using observed departure delay, so they are not pre-departure forecasts. Thresholds were developed using January–April data, validated in May and tested in June 2024.

### 2. Performance Metrics Chosen & Why

My operations management experience on the Alibaba.com project influenced my choice of metrics: unnecessary escalations consume resources, but overlooked issues can have serious consequences. In Malloy, precision is true positives divided by all predicted positives, recall is true positives divided by all actual positives, and F1 is their harmonic mean. Accuracy is the proportion of correct classifications. I would not rely on accuracy alone: approximately 75% of eligible June flights were not classified as late, so an always-on-time rule could appear reasonably accurate while detecting no late arrivals. Precision, recall and F1 better capture the operational trade-off.

### 3. Model Evaluation Results

Across 601,272 eligible June flights, Model B increased precision from 81.75% to 87.96%, F1 from 82.26% to 83.39% and accuracy from 91.10% to 92.12%, while recall fell from 82.77% to 79.27%. Medium-distance flights recorded the largest F1 improvement (82.58% to 83.82%). Long-distance flights remained challenging, with Model B recall of 71.41%. Alaska Airlines and Hawaiian Airlines also recorded lower F1 scores under Model B. This reminded me that aggregate KPIs can conceal weaknesses within individual business segments.

### 4. Strategic Business Recommendation

I would pilot Model B rather than replace Model A immediately. It generates 16,673 fewer alerts and reduces alert workload by 10.98% and false alerts by 41.25%, but misses 5,245 additional late arrivals. The cost simulator shows that Model B is preferable when a missed delay costs less than 2.179 times a false alert, assuming only misclassification costs. At hypothetical costs of $10 per false alert and $20 per missed delay, Model B saves $9,380 on the June sample. I would monitor precision, recall, alert volume and cost monthly by airline and distance segment, with particular attention to long flights. One holdout month is insufficient for a network-wide rollout. A higher F1 score alone should not determine the final operational decision.

## Part 2: Technical & Design Reflection

### 1. Before and after the semantic model

In my previous roles, I worked with operational reports and KPIs. This project reminded me how easily the same metric can be interpreted differently when its reporting scope is unclear. I added explicit delay thresholds, denominators, human-readable labels, reusable measures and AI agent guidance. For example, the legacy delay rate includes all scheduled flights, whereas the recorded-departure rate excludes missing departure delays. I also used access modifiers to hide internal predictive thresholds.

When asked about cancellation reasons, the original model returned raw codes; the improved model identified weather (60.88%), carrier-related issues (28.86%) and National Airspace System issues (10.26%). Across twelve questions, the recorded evaluation score improved from 109/120 to 120/120 and query attempts fell from 28 to 15. Numerical accuracy remained unchanged. For me, the main lesson was that semantic modelling improves interpretation and efficiency, not necessarily the arithmetic itself.

### 2. Vega-Lite vs. React vs. Plotly

| Criterion | Vega-Lite | React SVG | Plotly.js |
| --- | --- | --- | --- |
| Time to get right | Not timed; concise specification, tooltip debugging | Not timed; custom layout and hover code | Not timed; setup and hover/axis adjustments |
| Appearance | Consistent, clean | Highly customisable | Polished, interactive |
| Mouse-over | Declarative; context-rich | Full control over content | Rich built-in hover |
| When I would choose it | Standard reporting | Tailored interactions | Exploratory analysis |

Having previously used Power BI, I found it useful to understand how charts are built in code. I chose Vega-Lite for standard charts and React for layout, filters, KPI cards and the cost simulator. Plotly and custom SVG remain available for comparison using the same data.

### 3. Dashboard Design & A/B Feedback

#### 3.1 Dashboard design principles

My experience with operational reports influenced my use of a clear visual hierarchy. Applying Chapter 24’s STACK and CLARIFY principles, I placed key indicators prominently, used consistent blue and yellow for the two models and integrated four dashboards into a single portal. I removed duplicated navigation and preserved filter states between modules. The cost simulator also connects statistical results to a practical management decision.

#### 3.2 User testing & A/B test results

I collected questionnaire feedback from a COSCO Shipping Lines sales professional and a Gonzaga MBA student. Both preferred the context-rich tooltip (Version B) and custom React SVG. Navigation averaged 4.5/5, chart clarity 4/5, model comparison usefulness 4.5/5 and overall rating 4/5.

| Feedback | Shipping sales professional | MBA student |
| --- | --- | --- |
| Navigation / clarity | 4/5 · 4/5 | 5/5 · 4/5 |
| First noticed | Top 10 airlines by volume | Executive KPI cards |
| Highest Model B F1 | Medium (incorrect) | Short (correct) |
| Preferred design | B / React SVG | B / React SVG |
| Reason | Timely, intuitive information | Comparative hover metrics; cohesive design |
| Requested improvements | Delay drivers; more interaction | KPI definitions; global filters; CSV export |

Questionnaire: [Google Forms – dashboard evaluation](https://docs.google.com/forms/d/e/1FAIpQLSfx8t_7I41KqBZ0UyxdUACqYynQzFjUceQVBrlHGxaKBt0_RQ/viewform)

#### 3.3 Feedback-driven improvements

In response, I made Version B the default, added a filter-responsive leading-segment insight, explained predictive metrics and Malloy scoring, and added an overview user guide. I retained independent filters and did not add CSV export or deeper delay-cause analysis. The changes were published in commit 1330114.

#### 3.4 Testing limitations & personal reflection

The questionnaire included a first-impression question, but I did not record a separately observed five-second test, decision task or post-change retest. With only two participants, the findings are directional rather than representative. This project helped me move beyond reporting towards designing tools that support operational decisions.
