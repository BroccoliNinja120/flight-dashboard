import React, { useState } from "react";
import {
  Controls,
  Given,
  useGiven,
  useQuery,
  VegaChart
} from "@malloyyo/dashboard";

const A = "#2563eb";
const B = "#eab308";

const valid = n => n !== null && n !== undefined && Number.isFinite(Number(n));

const num = n => valid(n) ? Number(n) : null;

const fmtInt = n => valid(n)
  ? Number(n).toLocaleString("en-US", { maximumFractionDigits: 0 })
  : "—";

const fmtPct = n => valid(n)
  ? `${(Number(n) * 100).toFixed(2)}%`
  : "—";

const fmtPP = n => valid(n)
  ? `${Number(n) > 0 ? "+" : ""}${(Number(n) * 100).toFixed(2)} pp`
  : "—";

const fmtMoney = n => valid(n)
  ? Number(n).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    })
  : "—";

const CSS = `
.pred-page {
  background: #f8fafc;
  color: #0f172a;
  min-height: 100vh;
  padding: 28px;
  font-family: Inter, Arial, sans-serif;
}
.pred-container {
  max-width: 1440px;
  margin: auto;
}
.pred-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}
.pred-header h1 {
  font-size: 30px;
  margin: 0 0 8px;
  letter-spacing: -0.8px;
}
.pred-subtitle {
  color: #64748b;
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
}
.pred-badge {
  background: #e0e7ff;
  color: #3730a3;
  padding: 9px 14px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
}
.pred-card {
  background: white;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 18px;
  min-width: 0;
  box-shadow: 0 2px 6px rgba(15,23,42,.035);
}
.pred-card h2 {
  font-size: 17px;
  margin: 0 0 6px;
}
.pred-kpi-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 16px;
  margin-bottom: 20px;
}
.pred-kpi {
  background: white;
  border: 1px solid #cbd5e1;
  border-top: 4px solid #2563eb;
  border-radius: 10px;
  padding: 20px;
}
.pred-kpi-label {
  color: #64748b;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}
.pred-kpi-value {
  font-size: 32px;
  font-weight: 750;
  margin: 10px 0;
  letter-spacing: -1px;
}
.pred-kpi-caption {
  color: #0f766e;
  font-size: 12px;
  line-height: 1.5;
}
.pred-grid {
  display: grid;
  grid-template-columns: repeat(2,minmax(0,1fr));
  gap: 18px;
}
.pred-section-title {
  font-size: 20px;
  margin: 26px 0 14px;
}
.pred-table-wrap {
  overflow-x: auto;
  max-height: 430px;
}
.pred-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  white-space: nowrap;
}
.pred-table th {
  position: sticky;
  top: 0;
  background: #f1f5f9;
  color: #475569;
  text-align: right;
  padding: 12px 10px;
}
.pred-table td {
  padding: 11px 10px;
  border-bottom: 1px solid #e2e8f0;
  text-align: right;
}
.pred-table th:first-child,
.pred-table td:first-child {
  text-align: left;
}
.pred-table tr:hover td {
  background: #f8fafc;
}
.pred-positive {
  color: #0f766e;
  font-weight: 600;
}
.pred-negative {
  color: #c2410c;
  font-weight: 600;
}
.pred-matrix {
  display: grid;
  grid-template-columns: repeat(2,1fr);
  gap: 10px;
  margin-top: 18px;
}
.pred-cell {
  border-radius: 8px;
  padding: 18px;
  text-align: center;
}
.pred-cell strong {
  display: block;
  font-size: 24px;
  margin-top: 7px;
}
.pred-cost {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  padding: 18px;
  border-radius: 8px;
}
.pred-cost strong {
  font-size: 26px;
  display: block;
  margin-top: 8px;
}
.pred-slider {
  width: 100%;
  accent-color: #2563eb;
  margin: 12px 0 22px;
}
.pred-button {
  background: white;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  padding: 9px 14px;
  color: #334155;
  cursor: pointer;
}
.pred-note {
  color: #475569;
  font-size: 13px;
  line-height: 1.75;
}
.pred-error {
  background: #fef2f2;
  color: #b91c1c;
  padding: 15px;
  border-radius: 8px;
  margin: 16px 0;
}
.pred-empty {
  padding: 35px;
  text-align: center;
  color: #64748b;
}
@media(max-width:1000px) {
  .pred-kpi-grid { grid-template-columns: repeat(2,1fr); }
}
@media(max-width:700px) {
  .pred-grid { grid-template-columns: 1fr; }
  .pred-page { padding: 14px; }
  .pred-kpi-value { font-size: 25px; }
}
`;

function Card({ title, subtitle, children }) {
  return (
    <section className="pred-card">
      <h2>{title}</h2>
      {subtitle && <p className="pred-subtitle">{subtitle}</p>}
      <div style={{ marginTop: 16 }}>{children}</div>
    </section>
  );
}

function KPI({ label, value, caption, color = B }) {
  return (
    <div className="pred-kpi" style={{ borderTopColor: color }}>
      <div className="pred-kpi-label">{label}</div>
      <div className="pred-kpi-value">{value}</div>
      <div className="pred-kpi-caption">{caption}</div>
    </div>
  );
}

function Delta({ value }) {
  return (
    <span className={Number(value) >= 0
      ? "pred-positive" : "pred-negative"}>
      {fmtPP(value)}
    </span>
  );
}

function pairedRows(rows, labelField, metric) {
  return (rows || []).flatMap(r => [
    {
      category: r[labelField],
      model: "Model A",
      value: num(r[`${metric}_a`])
    },
    {
      category: r[labelField],
      model: "Model B",
      value: num(r[`${metric}_b`])
    }
  ]).filter(r => r.value !== null);
}

function ComparisonChart({ data, horizontal = false, order }) {
  const category = {
    field: "category",
    type: "nominal",
    title: null,
    sort: order || null,
    axis: { labelAngle: 0, labelLimit: 180 }
  };

  const value = {
    field: "value",
    type: "quantitative",
    title: "Performance",
    scale: { domain: [0, 1] },
    axis: { format: ".0%" }
  };

  const spec = {
    height: horizontal ? 340 : 260,
    mark: { type: "bar", cornerRadiusEnd: 3 },
    encoding: {
      ...(horizontal
        ? {
            y: category,
            yOffset: { field: "model" },
            x: value
          }
        : {
            x: category,
            xOffset: { field: "model" },
            y: value
          }),
      color: {
        field: "model",
        type: "nominal",
        scale: {
          domain: ["Model A", "Model B"],
          range: [A, B]
        },
        legend: { orient: "top", title: null }
      },
      tooltip: [
        { field: "category", title: "Category" },
        { field: "model", title: "Model" },
        { field: "value", title: "Performance", format: ".2%" }
      ]
    },
    config: {
      view: { stroke: null },
      axis: { gridColor: "#e2e8f0", labelColor: "#475569" }
    }
  };

  return data.length
    ? <VegaChart spec={spec} data={data} />
    : <div className="pred-empty">No eligible records.</div>;
}

function PerformanceTable({ rows, label, labelField }) {
  return (
    <div className="pred-table-wrap">
      <table className="pred-table">
        <thead>
          <tr>
            <th>{label}</th>
            <th>Flights</th>
            <th>Precision A</th>
            <th>Precision B</th>
            <th>Recall A</th>
            <th>Recall B</th>
            <th>F1 A</th>
            <th>F1 B</th>
            <th>F1 Change</th>
          </tr>
        </thead>
        <tbody>
          {(rows || []).map((r, i) => (
            <tr key={i}>
              <td>{r[labelField]}</td>
              <td>{fmtInt(r.sample_size)}</td>
              <td>{fmtPct(r.precision_a)}</td>
              <td>{fmtPct(r.precision_b)}</td>
              <td>{fmtPct(r.recall_a)}</td>
              <td>{fmtPct(r.recall_b)}</td>
              <td>{fmtPct(r.f1_a)}</td>
              <td>{fmtPct(r.f1_b)}</td>
              <td><Delta value={r.f1_delta} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      {!rows?.length && (
        <div className="pred-empty">No matching records.</div>
      )}
    </div>
  );
}

function Matrix({ data, model }) {
  const cells = [
    ["True Positive", "tp", true],
    ["False Negative", "fn", false],
    ["False Positive", "fp", false],
    ["True Negative", "tn", true]
  ];

  return (
    <div className="pred-matrix">
      {cells.map(([label, key, correct]) => (
        <div key={key} className="pred-cell"
          style={{
            background: correct ? "#dbeafe" : "#ffedd5",
            color: correct ? "#1e40af" : "#9a3412"
          }}>
          <span style={{ fontSize: 12 }}>{label}</span>
          <strong>{fmtInt(data?.[`${key}_${model}`])}</strong>
        </div>
      ))}
    </div>
  );
}

function CostSimulator({ confusion, impact }) {
  const [fpCost, setFpCost] = useState(10);
  const [fnCost, setFnCost] = useState(20);

  const available = (
    Number(confusion?.tp_a || 0)
    + Number(confusion?.fp_a || 0)
    + Number(confusion?.fn_a || 0)
    + Number(confusion?.tn_a || 0)
  ) > 0
    && ["fp_a", "fn_a", "fp_b", "fn_b"]
      .every(k => valid(confusion?.[k]));

  const costA = available
    ? Number(confusion.fp_a) * fpCost
      + Number(confusion.fn_a) * fnCost
    : null;

  const costB = available
    ? Number(confusion.fp_b) * fpCost
      + Number(confusion.fn_b) * fnCost
    : null;

  const preferred = !available ? "No eligible flights"
    : costA === costB ? "Either model"
    : costB < costA ? "Model B" : "Model A";

  const savings = available ? Math.abs(costA - costB) : null;
  const maxCost = Math.max(costA || 0, costB || 0, 1);

  return (
    <Card title="Interactive Operational Cost Simulator"
      subtitle="Adjust the estimated cost of unnecessary alerts and missed late arrivals to identify the more economical model for the selected flights.">

      <label>Cost per false alert: <strong>${fpCost}</strong></label>
      <input className="pred-slider" type="range"
        min="1" max="100" value={fpCost}
        onChange={e => setFpCost(Number(e.target.value))} />

      <label>Cost per missed late arrival: <strong>${fnCost}</strong></label>
      <input className="pred-slider" type="range"
        min="1" max="200" value={fnCost}
        onChange={e => setFnCost(Number(e.target.value))} />

      <div className="pred-grid">
        {[
          ["Model A", costA, A],
          ["Model B", costB, B]
        ].map(([label, cost, color]) => (
          <div className="pred-cost" key={label}>
            {label} estimated error cost
            <strong>{fmtMoney(cost)}</strong>
            <div style={{
              height: 10,
              background: "#e2e8f0",
              borderRadius: 5,
              marginTop: 12
            }}>
              <div style={{
                width: `${available ? cost / maxCost * 100 : 0}%`,
                height: "100%",
                background: color,
                borderRadius: 5
              }} />
            </div>
          </div>
        ))}
      </div>

      <div style={{
        background: "#f1f5f9",
        padding: 20,
        borderRadius: 8,
        marginTop: 18
      }}>
        <div className="pred-subtitle">Preferred model under these assumptions</div>
        <h2 style={{ fontSize: 25, marginTop: 8 }}>{preferred}</h2>
        <p className="pred-positive">
          Estimated savings: {fmtMoney(savings)}
        </p>
        <p className="pred-note">
          Current cost ratio: {(fnCost / fpCost).toFixed(3)}x
          {" | "}
          Break-even ratio: {valid(impact?.break_even_cost_ratio)
            ? `${Number(impact.break_even_cost_ratio).toFixed(3)}x`
            : "Not applicable"}
        </p>
      </div>

      <p className="pred-note">
        Cost = false positives x false-alert cost + false negatives
        x missed-arrival cost. All monetary inputs are hypothetical.
        This simplified calculation excludes implementation costs
        and the cost of processing correct alerts.
      </p>

      <button className="pred-button"
        onClick={() => { setFpCost(10); setFnCost(20); }}>
        Reset assumptions
      </button>
    </Card>
  );
}

export default function Dashboard({ givens }) {
  const airline = useGiven("PRED_AIRLINE");
  const origin = useGiven("PRED_ORIGIN");
  const distance = useGiven("PRED_DISTANCE");

  const { rows, loading, error } = useQuery({
    query: "predictive_model_evaluation",
    givens
  });

  const summary = rows?.[0];
  const overall = Array.isArray(summary?.overall_performance) ? summary.overall_performance[0] : summary?.overall_performance;
  const confusion = Array.isArray(summary?.confusion_comparison) ? summary.confusion_comparison[0] : summary?.confusion_comparison;
  const rawImpact = Array.isArray(summary?.business_impact)
    ? summary.business_impact[0]
    : summary?.business_impact;

  const impact = (() => {
    const keys = [
      "tp_a", "fp_a", "fn_a", "tn_a",
      "tp_b", "fp_b", "fn_b", "tn_b"
    ];

    if (!keys.every(k => valid(confusion?.[k]))) {
      return rawImpact;
    }

    const tpA = Number(confusion.tp_a);
    const fpA = Number(confusion.fp_a);
    const fnA = Number(confusion.fn_a);
    const tnA = Number(confusion.tn_a);

    const tpB = Number(confusion.tp_b);
    const fpB = Number(confusion.fp_b);
    const fnB = Number(confusion.fn_b);

    const sampleSize = tpA + fpA + fnA + tnA;

    const alertsA = tpA + fpA;
    const alertsB = tpB + fpB;

    const alertsAvoided = alertsA - alertsB;
    const falseAlertsAvoided = fpA - fpB;
    const additionalMissed = fnB - fnA;

    return {
      ...rawImpact,
      sample_size: sampleSize,
      alert_count_a: alertsA,
      alert_count_b: alertsB,
      alerts_avoided: alertsAvoided,
      false_alerts_avoided: falseAlertsAvoided,
      additional_missed_flights: additionalMissed,
      workload_reduction: alertsA > 0
        ? alertsAvoided / alertsA : null,
      false_alert_reduction: fpA > 0
        ? falseAlertsAvoided / fpA : null,
      break_even_cost_ratio: additionalMissed > 0
        ? falseAlertsAvoided / additionalMissed : null
    };
  })();

  const distanceRows = summary?.performance_by_distance || [];
  const airlineRows = summary?.performance_by_airline || [];
  const airportRows = summary?.performance_by_origin || [];

  const overallRows = overall
    ? [
        ["Precision", "precision"],
        ["Recall", "recall"],
        ["F1-score", "f1"],
        ["Accuracy", "accuracy"]
      ].flatMap(([label, field]) => [
        { category: label, model: "Model A", value: num(overall[`${field}_a`]) },
        { category: label, model: "Model B", value: num(overall[`${field}_b`]) }
      ]).filter(r => r.value !== null)
    : [];

  return (
    <div className="pred-page">
      <style>{CSS}</style>
      <div className="pred-container">

        <header className="pred-header">
          <div>
            <h1>Flight Arrival Delay Prediction</h1>
            <p className="pred-subtitle">
              Compare two operational alert rules for identifying flights likely to arrive at least 15 minutes late. Use the filters to explore specific airlines, airports and distance segments.
            </p>
          </div>
          <div className="pred-badge">June 2024 | Holdout Testing</div>
        </header>

        <Controls style={{
          background: "#fff",
          border: "1px solid #cbd5e1",
          padding: 14,
          marginBottom: 20
        }}>
          <Given name="PRED_AIRLINE" />
          <Given name="PRED_ORIGIN" />
          <Given name="PRED_DISTANCE" />
          <button className="pred-button" onClick={() => {
            airline.set("");
            origin.set("");
            distance.set("");
          }}>Clear all filters</button>
        </Controls>

        {error && <div className="pred-error">{String(error)}</div>}
        {loading && <p className="pred-subtitle">Loading evaluation...</p>}

        {!loading && overall && Number(overall.sample_size) === 0 && (
          <div className="pred-empty">
            No eligible flights match the selected filters.
          </div>
        )}

        <Card title="Understanding the Performance Metrics"
          subtitle="A practical guide for operational decision-makers.">
          <div className="pred-grid">
            <div className="pred-note">
              <p><strong>Precision | Alert reliability</strong><br />
                Of all flights flagged as late, how many actually arrive late?</p>
              <p><strong>Recall | Delay detection</strong><br />
                Of all flights that actually arrive late, how many are successfully identified?</p>
            </div>
            <div className="pred-note">
              <p><strong>F1-score | Balanced performance</strong><br />
                Combines precision and recall into one measure. Higher is generally better.</p>
              <p><strong>Accuracy | Overall correctness</strong><br />
                The percentage of all flights classified correctly.</p>
            </div>
          </div>
          <p className="pred-note">
            <strong>Business implication:</strong> More reliable alerts can reduce unnecessary work,
            but missed delays may increase operational risks.
            Use the cost simulator to evaluate this trade-off.
          </p>
        </Card>

        <section className="pred-kpi-grid">
          <KPI label="Eligible Test Flights"
            value={fmtInt(overall?.sample_size)}
            caption={`Actual late rate: ${fmtPct(overall?.actual_late_rate)}`} />

          <KPI label="Model B Precision"
            value={fmtPct(overall?.precision_b)}
            caption={`${fmtPP(overall?.precision_delta)} versus Model A`} />

          <KPI label="Model B F1-score"
            value={fmtPct(overall?.f1_b)}
            caption={`${fmtPP(overall?.f1_delta)} versus Model A`} />

          <KPI label="False Alert Reduction"
            value={fmtPct(impact?.false_alert_reduction)}
            caption={`${fmtInt(impact?.false_alerts_avoided)} fewer false alerts`}
            color="#0f766e" />
        </section>

        <h2 className="pred-section-title">01 | Overall Model Performance</h2>

        <div className="pred-grid">
          <Card title="Classification Metrics"
            subtitle="Precision, recall, F1-score and accuracy.">
            <ComparisonChart data={overallRows}
              order={["Precision", "Recall", "F1-score", "Accuracy"]} />
          </Card>

          <Card title="Performance Trade-offs"
            subtitle="Model B compared with the fixed-threshold baseline.">
            <div className="pred-table-wrap">
              <table className="pred-table">
                <thead>
                  <tr>
                    <th>Metric</th>
                    <th>Model A</th>
                    <th>Model B</th>
                    <th>Change</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["Precision", "precision"],
                    ["Recall", "recall"],
                    ["F1-score", "f1"],
                    ["Accuracy", "accuracy"]
                  ].map(([label, field]) => (
                    <tr key={field}>
                      <td>{label}</td>
                      <td>{fmtPct(overall?.[`${field}_a`])}</td>
                      <td>{fmtPct(overall?.[`${field}_b`])}</td>
                      <td><Delta value={overall?.[`${field}_delta`]} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="pred-note">
              Higher precision means more reliable alerts.
              Higher recall means fewer missed late arrivals.
              F1 balances both metrics.
            </p>
          </Card>
        </div>

        <div className="pred-grid">
          <Card title="Model A | Confusion Matrix"
            subtitle="Fixed departure-delay threshold of 15 minutes.">
            <Matrix data={confusion} model="a" />
          </Card>

          <Card title="Model B | Confusion Matrix"
            subtitle="Distance-calibrated departure-delay thresholds.">
            <Matrix data={confusion} model="b" />
          </Card>
        </div>

        <h2 className="pred-section-title">02 | Segment Performance</h2>

        <div className="pred-grid">
          <Card title="F1-score by Distance"
            subtitle="Comparison across short, medium and long flights.">
            <ComparisonChart
              data={pairedRows(distanceRows, "prediction_segment", "f1")}
              order={["Short", "Medium", "Long"]} />
          </Card>

          <Card title="Recall by Distance"
            subtitle="Late-arrival detection across distance segments.">
            <ComparisonChart
              data={pairedRows(distanceRows, "prediction_segment", "recall")}
              order={["Short", "Medium", "Long"]} />
          </Card>
        </div>

        <Card title="Distance Segment Details">
          <PerformanceTable rows={distanceRows}
            label="Distance" labelField="prediction_segment" />
        </Card>

        <Card title="Top 10 Airlines by Model B F1-score"
          subtitle="Ranked within the selected test population.">
          <ComparisonChart horizontal
            data={pairedRows(airlineRows.slice(0, 10), "airline_name", "f1")}
            order={airlineRows.slice(0, 10).map(r => r.airline_name)} />
        </Card>

        <Card title="Airline Performance Details">
          <PerformanceTable rows={airlineRows}
            label="Airline" labelField="airline_name" />
        </Card>

        <Card title="Origin Airport Performance"
          subtitle="Airports with at least 1,000 eligible flights.">
          <PerformanceTable rows={airportRows}
            label="Airport" labelField="Origin" />
        </Card>

        <h2 className="pred-section-title">03 | Operational Decision Support</h2>

        <section className="pred-kpi-grid">
          <KPI label="Alerts Avoided"
            value={fmtInt(impact?.alerts_avoided)}
            caption="Model A alerts minus Model B alerts"
            color="#0f766e" />

          <KPI label="Alert Workload Reduction"
            value={fmtPct(impact?.workload_reduction)}
            caption="Assuming equal handling effort per alert"
            color="#0f766e" />

          <KPI label="Additional Missed Flights"
            value={fmtInt(impact?.additional_missed_flights)}
            caption="Additional false negatives under Model B"
            color="#ea580c" />

          <KPI label="Break-even Cost Ratio"
            value={valid(impact?.break_even_cost_ratio)
              ? `${Number(impact.break_even_cost_ratio).toFixed(3)}x`
              : "—"}
            caption="Missed-arrival cost / false-alert cost" />
        </section>

        <CostSimulator confusion={confusion} impact={impact} />

        <h2 className="pred-section-title">04 | Methodology and Limitations</h2>

        <div className="pred-grid">
          <Card title="Model Development">
            <div className="pred-note">
              <p><strong>Training:</strong> January-April 2024.</p>
              <p><strong>Validation:</strong> May 2024.</p>
              <p><strong>Holdout testing:</strong> June 2024.</p>
              <p><strong>Target:</strong> Arrival delay of at least 15 minutes.</p>
              <p><strong>Model A:</strong> Fixed 15-minute departure-delay threshold.</p>
              <p><strong>Model B:</strong> Distance-calibrated thresholds.</p>
              <table className="pred-table">
                <thead>
                  <tr>
                    <th>Segment</th>
                    <th>Distance</th>
                    <th>Threshold</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Short</td><td>Under 500 mi</td><td>18 min</td></tr>
                  <tr><td>Medium</td><td>500-1,499 mi</td><td>19 min</td></tr>
                  <tr><td>Long</td><td>1,500+ mi</td><td>21 min</td></tr>
                </tbody>
              </table>
            </div>
          </Card>

          <Card title="Interpretation and Limitations">
            <div className="pred-note">
              <p>
                Both models are evaluated on the same completed flights
                with valid departure delay, arrival delay and distance.
              </p>
              <p>
                These are rule-based classifiers, not trained
                machine-learning algorithms. Departure delay must
                already be available when an alert is generated.
              </p>
              <p>
                Cancelled and diverted flights are excluded.
                Findings may not generalise beyond the June holdout
                period or to future operating conditions.
              </p>
              <p>
                Model B should not be preferred solely because its
                precision or F1-score is higher. Missed late arrivals
                and operational error costs must also be considered.
              </p>
              <p>
                Financial scenarios use hypothetical unit costs,
                not observed airline expenditure.
              </p>
            </div>
          </Card>
        </div>

        <footer className="pred-subtitle"
          style={{ padding: "12px 0 24px" }}>
          US Domestic Flight Analytics | Predictive Evaluation |
          January-June 2024
        </footer>

      </div>
    </div>
  );
}