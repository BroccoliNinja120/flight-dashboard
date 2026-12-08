import React, { useState } from "react";
import { useQuery, VegaChart } from "@malloyyo/dashboard";

const A = "#2563eb";
const B = "#eab308";

const valid = n =>
  n !== null && n !== undefined && Number.isFinite(Number(n));

const fmt = (n, d = 0) =>
  valid(n) ? Number(n).toFixed(d) : "—";

const pct = n =>
  valid(n) ? `${(Number(n) * 100).toFixed(2)}%` : "—";

const CSS = `
.ai-page {
  background: #f8fafc;
  color: #0f172a;
  min-height: 100vh;
  padding: 28px;
  font-family: Inter, Arial, sans-serif;
}
.ai-container {
  max-width: 1440px;
  margin: auto;
}
.ai-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 16px;
  margin-bottom: 24px;
}
.ai-header h1 {
  font-size: 30px;
  letter-spacing: -.8px;
  margin: 0 0 8px;
}
.ai-subtitle {
  font-size: 13px;
  color: #64748b;
  line-height: 1.6;
}
.ai-badge {
  background: #e0e7ff;
  color: #3730a3;
  padding: 9px 14px;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 600;
}
.ai-card {
  background: white;
  border: 1px solid #cbd5e1;
  border-radius: 12px;
  padding: 20px;
  margin-bottom: 18px;
  min-width: 0;
  box-shadow: 0 2px 6px rgba(15,23,42,.035);
}
.ai-card h2 {
  font-size: 17px;
  margin: 0 0 6px;
}
.ai-kpi-grid {
  display: grid;
  grid-template-columns: repeat(4,minmax(0,1fr));
  gap: 16px;
  margin-bottom: 22px;
}
.ai-kpi {
  background: white;
  border: 1px solid #cbd5e1;
  border-top: 4px solid #2563eb;
  border-radius: 10px;
  padding: 20px;
}
.ai-kpi-label {
  font-size: 12px;
  color: #64748b;
  font-weight: 600;
  text-transform: uppercase;
}
.ai-kpi-value {
  font-size: 32px;
  font-weight: 750;
  margin: 10px 0;
  letter-spacing: -1px;
}
.ai-kpi-caption {
  color: #0f766e;
  font-size: 12px;
  line-height: 1.6;
}
.ai-grid {
  display: grid;
  grid-template-columns: repeat(2,minmax(0,1fr));
  gap: 18px;
}
.ai-section {
  font-size: 20px;
  margin: 28px 0 14px;
}
.ai-table-wrap {
  overflow-x: auto;
  max-height: 450px;
}
.ai-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}
.ai-table th {
  position: sticky;
  top: 0;
  padding: 12px 10px;
  background: #f1f5f9;
  color: #475569;
  text-align: right;
}
.ai-table td {
  padding: 11px 10px;
  border-bottom: 1px solid #e2e8f0;
  text-align: right;
}
.ai-table th:first-child,
.ai-table td:first-child {
  text-align: left;
}
.ai-table tr:hover td {
  background: #f8fafc;
}
.ai-positive {
  color: #0f766e;
  font-weight: 600;
}
.ai-negative {
  color: #c2410c;
  font-weight: 600;
}
.ai-note {
  color: #475569;
  font-size: 13px;
  line-height: 1.75;
}
.ai-select {
  width: 100%;
  background: white;
  color: #334155;
  border: 1px solid #cbd5e1;
  border-radius: 7px;
  padding: 12px;
  font-size: 13px;
  margin-bottom: 18px;
}
.ai-evidence {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 18px;
  border-top: 4px solid #2563eb;
}
.ai-evidence h3 {
  margin-top: 0;
}
.ai-evidence-score {
  font-size: 30px;
  font-weight: 750;
}
.ai-answer {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-left: 4px solid #2563eb;
  border-radius: 8px;
  padding: 16px;
  margin: 16px 0;
}

.ai-answer h4,
.ai-insight h4 {
  margin: 0 0 10px;
  font-size: 14px;
  color: #0f172a;
}

.ai-answer p {
  font-size: 15px;
  line-height: 1.8;
  color: #1e293b;
  margin: 0;
  white-space: pre-wrap;
}

.ai-insight {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  padding: 18px;
  margin-top: 20px;
}

.ai-insight p {
  margin: 0;
  white-space: pre-wrap;
}
.ai-error {
  background: #fef2f2;
  color: #b91c1c;
  padding: 15px;
  border-radius: 8px;
  margin: 16px 0;
}
.ai-empty {
  padding: 30px;
  text-align: center;
  color: #64748b;
}
@media(max-width:1000px) {
  .ai-kpi-grid { grid-template-columns: repeat(2,1fr); }
}
@media(max-width:700px) {
  .ai-grid { grid-template-columns: 1fr; }
  .ai-page { padding: 14px; }
  .ai-kpi-value { font-size: 25px; }
}
`;

const CRITERIA = [
  ["Numerical accuracy", "avg_numerical_accuracy", "numerical_accuracy"],
  ["Metric selection", "avg_metric_selection", "metric_selection"],
  ["Query validity", "avg_query_validity", "query_validity"],
  ["Business interpretation", "avg_business_interpretation", "business_interpretation"],
  ["Clarity and transparency", "avg_clarity_transparency", "clarity_transparency"]
];

function Card({ title, subtitle, children }) {
  return (
    <section className="ai-card">
      <h2>{title}</h2>
      {subtitle && <div className="ai-subtitle">{subtitle}</div>}
      <div style={{ marginTop: 16 }}>{children}</div>
    </section>
  );
}

function KPI({ label, value, caption, color = B }) {
  return (
    <div className="ai-kpi" style={{ borderTopColor: color }}>
      <div className="ai-kpi-label">{label}</div>
      <div className="ai-kpi-value">{value}</div>
      <div className="ai-kpi-caption">{caption}</div>
    </div>
  );
}

function Chart({
  data,
  max,
  title = "Score",
  horizontal = false,
  order,
  height = 260
}) {
  const category = {
    field: "category",
    type: "nominal",
    title: null,
    sort: order || null,
    axis: { labelAngle: 0, labelLimit: 200 }
  };

  const value = {
    field: "value",
    type: "quantitative",
    title,
    scale: max ? { domain: [0, max] } : { zero: true }
  };

  const spec = {
    height,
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
        { field: "value", title, format: ".2f" }
      ]
    },
    config: {
      view: { stroke: null },
      axis: {
        gridColor: "#e2e8f0",
        labelColor: "#475569"
      }
    }
  };

  return data.length
    ? <VegaChart spec={spec} data={data} />
    : <div className="ai-empty">No evaluation records.</div>;
}

function Table({ columns, rows }) {
  return (
    <div className="ai-table-wrap">
      <table className="ai-table">
        <thead>
          <tr>
            {columns.map(([key, label]) => (
              <th key={key}>{label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {columns.map(([key]) => (
                <td key={key}>{r[key] ?? "—"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && (
        <div className="ai-empty">No matching records.</div>
      )}
    </div>
  );
}

function Evidence({ row, model }) {
  const color = model === "Model A" ? A : B;

  return (
    <div className="ai-evidence" style={{ borderTopColor: color }}>
      <h3>{model}</h3>
      <div className="ai-evidence-score">
        {fmt(row?.score_sum)}/10
      </div>

      <p className="ai-subtitle">
        Attempts: {fmt(row?.total_attempts)}
        {" | "}
        Failed: {fmt(row?.total_failures)}
        {" | "}
        Status: {row?.execution_status || "—"}
      </p>

      <div className="ai-answer"
        style={{ borderLeftColor: color }}>
        <h4>Direct Answer</h4>
        <p>
          {row?.direct_answer || "No reconstructed answer available."}
        </p>
      </div>
      <Table
        columns={[
          ["criterion", "Criterion"],
          ["score", "Score / 2"]
        ]}
        rows={CRITERIA.map(([label, avg, field]) => ({
          criterion: label,
          score: fmt(row?.[field])
        }))}
      />

      <h4>Evaluation evidence</h4>
      <p className="ai-note">
        {row?.evaluation_notes || "No evidence available."}
      </p>
    </div>
  );
}

export default function Dashboard({ givens }) {
  const [selected, setSelected] = useState("");
  const [part, setPart] = useState("All");

  const { rows, loading, error } = useQuery({
    query: "ai_model_evaluation",
    givens
  });

  const summary = rows?.[0];
  const models = summary?.model_summary || [];
  const criteria = summary?.criteria_comparison || [];
  const parts = summary?.score_by_part || [];
  const questions = summary?.question_comparison || [];
  const evidence = summary?.question_evidence || [];

  const a = models.find(r => r.model_name === "Model A");
  const b = models.find(r => r.model_name === "Model B");

  const scoreDelta = a && b
    ? (Number(b.score_rate) - Number(a.score_rate)) * 100
    : null;

  const reduction = a && b && Number(a.total_attempts) > 0
    ? (1 - Number(b.total_attempts) / Number(a.total_attempts)) * 100
    : null;

  const scoreRows = models.map(r => ({
    category: "Total score",
    model: r.model_name,
    value: Number(r.score_sum)
  }));

  const partRows = parts.map(r => ({
    category: r.question_part,
    model: r.model_name,
    value: Number(r.score_sum)
  }));

  const criteriaRows = criteria.flatMap(r =>
    CRITERIA.map(([label, field]) => ({
      category: label,
      model: r.model_name,
      value: Number(r[field])
    }))
  );

  const attemptsRows = models.flatMap(r => [
    {
      category: "Query attempts",
      model: r.model_name,
      value: Number(r.total_attempts)
    },
    {
      category: "Failed attempts",
      model: r.model_name,
      value: Number(r.total_failures)
    }
  ]);

  const partOptions = [
    ...new Set(evidence.map(r => r.question_part))
  ].sort();

  const filteredEvidence = evidence.filter(r =>
    part === "All" || r.question_part === part
  );

  const ids = [
    ...new Set(filteredEvidence.map(r => r.question_id))
  ].sort();

  const selectedId = ids.includes(selected)
    ? selected
    : ids[0];

  const selectedA = evidence.find(r =>
    r.question_id === selectedId && r.model_name === "Model A"
  );

  const selectedB = evidence.find(r =>
    r.question_id === selectedId && r.model_name === "Model B"
  );

  const questionRows = questions
    .filter(r => ids.includes(r.question_id))
    .map(r => ({
      category: r.question_id,
      model: r.model_name,
      value: Number(r.score_sum)
    }));

  const questionAttempts = questions
    .filter(r => ids.includes(r.question_id))
    .map(r => ({
      category: r.question_id,
      model: r.model_name,
      value: Number(r.total_attempts)
    }));

  const questionTable = ids.map(id => {
    const qa = questions.find(r =>
      r.question_id === id && r.model_name === "Model A"
    );
    const qb = questions.find(r =>
      r.question_id === id && r.model_name === "Model B"
    );

    const gain = qa && qb
      ? Number(qb.score_sum) - Number(qa.score_sum)
      : null;

    return {
      id,
      scoreA: fmt(qa?.score_sum),
      scoreB: fmt(qb?.score_sum),
      gain: valid(gain) ? (
        <span className={gain >= 0 ? "ai-positive" : "ai-negative"}>
          {gain > 0 ? "+" : ""}{gain}
        </span>
      ) : "—",
      attemptsA: fmt(qa?.total_attempts),
      attemptsB: fmt(qb?.total_attempts),
      failuresA: fmt(qa?.total_failures),
      failuresB: fmt(qb?.total_failures)
    };
  });

  return (
    <div className="ai-page">
      <style>{CSS}</style>
      <div className="ai-container">

        <header className="ai-header">
          <div>
            <h1>AI Semantic Model Evaluation</h1>
            <div className="ai-subtitle">
              Baseline versus improved semantic model |
              US Domestic Flight Analytics
            </div>
          </div>
          <div className="ai-badge">
            {fmt(a?.question_count)} Questions | A/B Evaluation
          </div>
        </header>

        {loading && <p className="ai-subtitle">Loading evaluation...</p>}
        {error && <div className="ai-error">{String(error)}</div>}

        <div className="ai-card">
          <h2>Understanding the AI Evaluation</h2>
          <div className="ai-grid">
            <div>
              <p><strong>What is Malloy?</strong></p>
              <p className="ai-subtitle">
                Malloy defines business metrics, data relationships
                and analytical rules in a consistent way.
                It helps the AI interpret data without repeatedly
                guessing how each metric should be calculated.
              </p>
            </div>
            <div>
              <p><strong>What does the evaluation score mean?</strong></p>
              <p className="ai-subtitle">
                Each semantic model was evaluated using 12 questions.
                Each question has five criteria worth two points each,
                giving a maximum total score of 120.
              </p>
            </div>
          </div>
          <p className="ai-note">
            <strong>Key finding:</strong> The improved semantic model
            increased the recorded score from 109/120 to 120/120
            and reduced query attempts from 28 to 15.
            Both models achieved full numerical accuracy scores.
            The improvement reflects clearer metric selection,
            query construction and business interpretation,
            rather than improved calculation accuracy.
          </p>
          <p className="ai-subtitle">
            Select a question below to compare the answers,
            evaluation criteria and query attempts for both models.
          </p>
        </div>
<section className="ai-kpi-grid">
          <KPI
            label="Baseline Score"
            value={a ? `${a.score_sum}/${a.maximum_score}` : "—"}
            caption={`Model A | ${pct(a?.score_rate)}`}
            color={A}
          />
          <KPI
            label="Improved Score"
            value={b ? `${b.score_sum}/${b.maximum_score}` : "—"}
            caption={`Model B | ${pct(b?.score_rate)}`}
          />
          <KPI
            label="Score Improvement"
            value={valid(scoreDelta) ? `${fmt(scoreDelta, 2)} pp` : "—"}
            caption="Change in evaluation score rate"
            color="#0f766e"
          />
          <KPI
            label="Query Attempt Reduction"
            value={valid(reduction) ? `${fmt(reduction, 2)}%` : "—"}
            caption={a && b
              ? `${a.total_attempts - b.total_attempts} fewer attempts`
              : "—"}
            color="#0f766e"
          />
        </section>

        <h2 className="ai-section">01 | Overall Evaluation</h2>

        <div className="ai-grid">
          <Card title="Total Evaluation Score"
            subtitle="Five scoring criteria per question.">
            <Chart data={scoreRows}
              max={Math.max(1, ...models.map(r => Number(r.maximum_score)))}
              title="Total points" />
          </Card>

          <Card title="Score by Evaluation Part"
            subtitle="Core analytics versus semantic reasoning.">
            <Chart data={partRows}
              title="Total points"
              order={["Part 1", "Part 2"]} />
          </Card>
        </div>

        <Card title="Model Summary">
          <Table
            columns={[
              ["model", "Model"],
              ["questions", "Questions"],
              ["score", "Score"],
              ["rate", "Score Rate"],
              ["avg", "Avg. Score"],
              ["success", "Completion"],
              ["attempts", "Attempts"],
              ["failed", "Failed"],
              ["avgAttempts", "Attempts / Question"]
            ]}
            rows={models.map(r => ({
              model: r.model_name,
              questions: fmt(r.question_count),
              score: `${r.score_sum}/${r.maximum_score}`,
              rate: pct(r.score_rate),
              avg: fmt(r.average_score, 2),
              success: pct(r.success_rate),
              attempts: fmt(r.total_attempts),
              failed: fmt(r.total_failures),
              avgAttempts: fmt(r.average_attempts, 2)
            }))}
          />
        </Card>

        <h2 className="ai-section">02 | Quality and Query Efficiency</h2>

        <div className="ai-grid">
          <Card title="Evaluation Criteria"
            subtitle="Average score per criterion, from 0 to 2.">
            <Chart data={criteriaRows}
              max={2}
              horizontal
              height={300}
              title="Average score"
              order={CRITERIA.map(r => r[0])} />
          </Card>

          <Card title="Query Execution Efficiency"
            subtitle="Total attempts and unsuccessful query attempts.">
            <Chart data={attemptsRows}
              title="Attempts"
              order={["Query attempts", "Failed attempts"]}
              height={300} />
          </Card>
        </div>

        <Card title="Criteria-Level Comparison">
          <Table
            columns={[
              ["criterion", "Criterion"],
              ["a", "Model A"],
              ["b", "Model B"],
              ["change", "Improvement"]
            ]}
            rows={CRITERIA.map(([label, field]) => {
              const ca = criteria.find(r => r.model_name === "Model A");
              const cb = criteria.find(r => r.model_name === "Model B");
              const change = ca && cb
                ? Number(cb[field]) - Number(ca[field])
                : null;

              return {
                criterion: label,
                a: fmt(ca?.[field], 2),
                b: fmt(cb?.[field], 2),
                change: (
                  <span className={change >= 0 ? "ai-positive" : "ai-negative"}>
                    {valid(change) && change > 0 ? "+" : ""}
                    {fmt(change, 2)}
                  </span>
                )
              };
            })}
          />
        </Card>

        <h2 className="ai-section">03 | Question-Level Analysis</h2>

        <Card title="Evaluation Part"
          subtitle="This selection applies to the question-level section.">
          <select className="ai-select"
            value={part}
            onChange={e => setPart(e.target.value)}>
            <option value="All">All evaluation questions</option>
            {partOptions.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </Card>

        <div className="ai-grid">
          <Card title="Score by Question"
            subtitle="Maximum of 10 points per question.">
            <Chart data={questionRows}
              max={10}
              horizontal
              height={420}
              order={ids}
              title="Score" />
          </Card>

          <Card title="Query Attempts by Question"
            subtitle="Number of query attempts required to answer.">
            <Chart data={questionAttempts}
              horizontal
              height={420}
              order={ids}
              title="Attempts" />
          </Card>
        </div>

        <Card title="Question-Level Comparison">
          <Table
            columns={[
              ["id", "Question"],
              ["scoreA", "Score A"],
              ["scoreB", "Score B"],
              ["gain", "Score Gain"],
              ["attemptsA", "Attempts A"],
              ["attemptsB", "Attempts B"],
              ["failuresA", "Failures A"],
              ["failuresB", "Failures B"]
            ]}
            rows={questionTable}
          />
        </Card>

        <Card title="Interactive Evaluation Evidence"
          subtitle="Compare direct answers, scoring criteria, query evidence and model-specific insights.">

          <select className="ai-select"
            value={selectedId || ""}
            onChange={e => setSelected(e.target.value)}>
            {ids.map(id => {
              const q = evidence.find(r => r.question_id === id);
              return (
                <option key={id} value={id}>
                  {id} | {q?.question}
                </option>
              );
            })}
          </select>

          <h3 style={{ fontSize: 16, lineHeight: 1.6 }}>
            {selectedA?.question || selectedB?.question || "No question selected"}
          </h3>

          <div className="ai-grid">
            <Evidence row={selectedA} model="Model A" />
            <Evidence row={selectedB} model="Model B" />
          </div>
          <div className="ai-insight">
            <h4>Comparative Insight</h4>
            <p className="ai-note">
              {selectedB?.comparative_insight ||
               selectedA?.comparative_insight ||
               "No comparative insight available."}
            </p>
          </div>

          <p className="ai-subtitle" style={{ marginTop: 12 }}>
            Direct answers are reconstructed from recorded evaluation
            evidence and are not verbatim AI response transcripts.
          </p>
        </Card>

        <h2 className="ai-section">04 | Semantic Model Improvements</h2>

        <Card title="What Changed in Model B"
          subtitle="Changes designed to improve AI discoverability and analytical reliability.">
          <Table
            columns={[
              ["area", "Improvement Area"],
              ["before", "Baseline Model"],
              ["after", "Improved Model"],
              ["impact", "Expected Benefit"]
            ]}
            rows={[
              {
                area: "Metric definitions",
                before: "Legacy delay measures",
                after: "Explicit >15 and >=15 minute measures",
                impact: "Consistent interpretation"
              },
              {
                area: "Denominator governance",
                before: "Ambiguous flight populations",
                after: "Scheduled, operated and recorded populations",
                impact: "Transparent rate calculations"
              },
              {
                area: "Data types",
                before: "Delay causes stored as text",
                after: "Safely converted numeric fields",
                impact: "Fewer query failures"
              },
              {
                area: "Business dimensions",
                before: "Raw airline and cancellation codes",
                after: "Human-readable business labels",
                impact: "Clearer business interpretation"
              },
              {
                area: "Reusable views",
                before: "More ad-hoc calculations",
                after: "Governed analytical views",
                impact: "Reduced query effort"
              },
              {
                area: "AI discoverability",
                before: "Limited semantic guidance",
                after: "Descriptions, agent guidance and exports",
                impact: "Improved model navigation"
              }
            ]}
          />
        </Card>

        <div className="ai-grid">
          <Card title="Business Implications">
            <div className="ai-note">
              <p>
                Governed metrics reduce the risk of inconsistent
                answers when analysts or AI agents interpret
                flight performance.
              </p>
              <p>
                Reusable views and safe data conversions can
                reduce repeated query attempts and simplify
                analytical workflows.
              </p>
              <p>
                Human-readable dimensions make analytical
                findings easier for operational stakeholders
                to interpret.
              </p>
            </div>
          </Card>

          <Card title="Recommendation">
            <div className="ai-note">
              <p>
                Use the improved semantic model as the preferred
                analytical interface for the evaluated flight dataset.
              </p>
              <p>
                Retain legacy metric definitions where required
                for backwards compatibility, while documenting
                their differences from governed metrics.
              </p>
              <p>
                Continue testing with unseen questions and
                independent human review before relying on
                AI-generated answers for production decisions.
              </p>
            </div>
          </Card>
        </div>

        <h2 className="ai-section">05 | Methodology and Limitations</h2>

        <div className="ai-grid">
          <Card title="Evaluation Methodology">
            <div className="ai-note">
              <p>
                <strong>Model A:</strong> Original baseline semantic model.
              </p>
              <p>
                <strong>Model B:</strong> Improved semantic model.
              </p>
              <p>
                Both models were evaluated against the same
                flight dataset and question set.
              </p>
              <p>
                Each answer was scored using five criteria,
                with up to two points per criterion and
                ten points per question.
              </p>
              <p>
                Query attempts and failed attempts were recorded
                separately from answer quality.
              </p>
            </div>
          </Card>

          <Card title="Evaluation Limitations">
            <div className="ai-note">
              <p>
                Results are based on a limited question set and
                recorded AI-evaluator scores, not independent
                human-validated ground truth.
              </p>
              <p>
                Direct answers are reconstructed from recorded evidence rather than original response transcripts. Scores remain unchanged from the initial AI evaluation. A perfect score on this benchmark does not
                guarantee accuracy on unseen analytical questions.
              </p>
              <p>
                Query attempts measure execution effort,
                not actual labour costs or production latency.
              </p>
              <p>
                This semantic model evaluation is distinct
                from the arrival-delay predictive model comparison.
              </p>
            </div>
          </Card>
        </div>

        <footer className="ai-subtitle"
          style={{ padding: "12px 0 24px" }}>
          US Domestic Flight Analytics | AI Semantic Evaluation |
          January-June 2024
        </footer>

      </div>
    </div>
  );
}