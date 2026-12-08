import React, { useState, useEffect, useRef } from "react";
import {
  Controls, Given, useGiven, useQuery, VegaChart
} from "@malloyyo/dashboard";
import Plotly from "plotly.js-dist-min";

const COLORS = {
  "Model A": "#2563eb",
  "Model B": "#eab308"
};

const ORDER = ["Short", "Medium", "Long"];

const pct = v => v == null
  ? "N/A"
  : `${(Number(v) * 100).toFixed(2)}%`;

const pp = v => v == null
  ? "N/A"
  : `${v >= 0 ? "+" : ""}${(v * 100).toFixed(2)} pp`;

const count = v => v == null
  ? "N/A"
  : Number(v).toLocaleString("en-US");

function Card({ title, subtitle, children }) {
  return (
    <section style={{
      background: "#fff",
      border: "1px solid #e2e8f0",
      borderRadius: 12,
      padding: 22,
      marginBottom: 18,
      minWidth: 0
    }}>
      <h3 style={{ margin: "0 0 6px" }}>{title}</h3>
      <p style={{ color: "#64748b", marginTop: 0, fontSize: 13 }}>
        {subtitle}
      </p>
      {children}
    </section>
  );
}

function Legend() {
  return (
    <div style={{
      display: "flex", gap: 20,
      justifyContent: "center", fontSize: 12
    }}>
      {Object.entries(COLORS).map(([name, color]) => (
        <span key={name}>
          <span style={{
            display: "inline-block",
            background: color,
            width: 12, height: 12,
            marginRight: 6
          }} />
          {name}
        </span>
      ))}
    </div>
  );
}

function tooltipText(d, rich) {
  const basic = `${d.segment} | ${d.model}\nF1-score: ${pct(d.f1)}`;

  return rich
    ? basic +
      `\nEligible flights: ${count(d.flights)}` +
      `\nPrecision: ${pct(d.precision)}` +
      `\nRecall: ${pct(d.recall)}` +
      `\nF1 change (B - A): ${pp(d.delta)}` +
      `\nFalse positives: ${count(d.fp)}` +
      `\nFalse negatives: ${count(d.fn)}`
    : basic;
}

function VegaVersion({ data, rich }) {
  const spec = {
    width: "container",
    height: 280,
    mark: { type: "bar", cornerRadiusEnd: 3 },
    encoding: {
      x: {
        field: "segment", type: "nominal",
        sort: ORDER, title: "Distance segment",
        axis: { labelAngle: 0 }
      },
      xOffset: { field: "model", sort: ["Model A", "Model B"] },
      y: {
        field: "f1", type: "quantitative",
        scale: { domain: [0, 1] },
        axis: { format: "%" }, title: "F1-score"
      },
      color: {
        field: "model",
        scale: {
          domain: ["Model A", "Model B"],
          range: Object.values(COLORS)
        },
        legend: { title: null, orient: "top" }
      },
      tooltip: [
        { field: "segment", title: "Distance" },
        { field: "model", title: "Model" },
        { field: "f1", title: "F1-score", format: ".2%" },
        ...(rich ? [
          { field: "flights", title: "Eligible flights", format: ",d" },
          { field: "precision", title: "Precision", format: ".2%" },
          { field: "recall", title: "Recall", format: ".2%" },
          { field: "deltaLabel", title: "F1 change (B - A)" },
          { field: "fp", title: "False positives", format: ",d" },
          { field: "fn", title: "False negatives", format: ",d" }
        ] : [])
      ]
    },
    config: { view: { stroke: null } }
  };

  return <VegaChart spec={spec} data={data} />;
}

function ReactVersion({ data, rich }) {
  const [hover, setHover] = useState(null);
  const segments = ORDER.filter(s => data.some(d => d.segment === s));

  const W = 560, H = 320;
  const left = 60, top = 20;
  const plotW = 475, plotH = 250;
  const bottom = top + plotH;
  const step = plotW / Math.max(1, segments.length);
  const barW = Math.min(55, step / 3);

  useEffect(() => setHover(null), [data, rich]);

  return (
    <div style={{ position: "relative" }}>
      <Legend />
      <svg viewBox={`0 0 ${W} ${H}`}
        style={{ width: "100%", display: "block" }}>

        {[0, .2, .4, .6, .8, 1].map(v => (
          <g key={v}>
            <line x1={left} x2={left + plotW}
              y1={bottom - v * plotH}
              y2={bottom - v * plotH}
              stroke="#e2e8f0" />
            <text x={left - 10}
              y={bottom - v * plotH + 4}
              textAnchor="end" fontSize="11" fill="#64748b">
              {Math.round(v * 100)}%
            </text>
          </g>
        ))}

        {segments.map((segment, i) => {
          const cx = left + step * (i + .5);

          return (
            <g key={segment}>
              {data.filter(d => d.segment === segment).map(d => {
                if (d.f1 == null) return null;

                const x = d.model === "Model A"
                  ? cx - barW : cx;

                const h = Number(d.f1) * plotH;

                return (
                  <rect key={d.model}
                    x={x} y={bottom - h}
                    width={barW - 2} height={h}
                    rx={3} fill={COLORS[d.model]}
                    tabIndex={0}
                    aria-label={tooltipText(d, rich)}
                    onFocus={() => setHover(d)}
                    onBlur={() => setHover(null)}
                    onMouseEnter={() => setHover(d)}
                    onMouseLeave={() => setHover(null)}
                    onClick={() => setHover(d)}
                    style={{ cursor: "pointer" }}
                  />
                );
              })}
              <text x={cx} y={bottom + 20}
                textAnchor="middle" fontSize="12" fill="#475569">
                {segment}
              </text>
            </g>
          );
        })}

        <text x={left + plotW / 2} y={H - 5}
          textAnchor="middle" fontSize="12">
          Distance segment
        </text>
      </svg>

      {hover && (
        <div role="status" style={{
          position: "absolute", top: 30, right: 12,
          background: "#0f172a", color: "#fff",
          padding: 12, borderRadius: 8,
          fontSize: 12, lineHeight: 1.7,
          whiteSpace: "pre-line", pointerEvents: "none",
          boxShadow: "0 4px 16px #0002"
        }}>
          {tooltipText(hover, rich)}
        </div>
      )}
    </div>
  );
}

function PlotlyVersion({ data, rich }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const traces = ["Model A", "Model B"].map(model => {
      const rows = data.filter(d => d.model === model);

      return {
        type: "bar",
        name: model,
        x: rows.map(d => d.segment),
        y: rows.map(d => d.f1),
        marker: { color: COLORS[model] },
        text: rows.map(d =>
          tooltipText(d, rich).replace(/\n/g, "<br>")
        ),
        textposition: "none", hovertemplate: "%{text}<extra></extra>"
      };
    });

    Plotly.react(el, traces, {
      height: 320,
      autosize: true,
      barmode: "group",
      paper_bgcolor: "#ffffff",
      plot_bgcolor: "#ffffff",
      margin: { l: 65, r: 15, t: 45, b: 50 },
      font: { family: "Arial, sans-serif", size: 12 },
      legend: {
        orientation: "h", x: .5,
        xanchor: "center", y: 1.15
      },
      xaxis: {
        title: { text: "Distance segment" },
        categoryorder: "array",
        categoryarray: ORDER
      },
      yaxis: {
        title: { text: "F1-score" },
        range: [0, 1], tickformat: ".0%", dtick: 0.2,
        gridcolor: "#e2e8f0"
      }
    }, {
      responsive: true,
      displaylogo: false,
      displayModeBar: "hover"
    });

    return () => Plotly.purge(el);
  }, [data, rich]);

  return <div ref={ref} style={{ width: "100%" }} />;
}

export default function Dashboard({ givens }) {
  const airline = useGiven("PRED_AIRLINE");
  const origin = useGiven("PRED_ORIGIN");
  const distance = useGiven("PRED_DISTANCE");

  const [rich, setRich] = useState(true);

  const { rows, loading, error } = useQuery({
    query: "visualisation_comparison",
    givens
  });

  const segments = rows?.[0]?.performance_by_distance || [];

  const data = React.useMemo(() =>
    segments.flatMap(r =>
      ["a", "b"].map(m => ({
        segment: r.prediction_segment,
        model: `Model ${m.toUpperCase()}`,
        flights: r.sample_size,
        f1: r[`f1_${m}`],
        precision: r[`precision_${m}`],
        recall: r[`recall_${m}`],
        fp: r[`fp_${m}`],
        fn: r[`fn_${m}`],
        delta: r.f1_delta,
        deltaLabel: pp(r.f1_delta)
      }))
    ), [segments]
  );

  const rankedB = data
    .filter(d => d.model === "Model B" &&
      d.f1 != null && Number.isFinite(Number(d.f1)))
    .sort((a, b) => Number(b.f1) - Number(a.f1));

  const bestB = rankedB[0];

  const buttonStyle = active => ({
    border: "1px solid #cbd5e1",
    borderRadius: 7,
    padding: "10px 16px",
    background: active ? "#2563eb" : "#fff",
    color: active ? "#fff" : "#334155",
    cursor: "pointer"
  });

  return (
    <main style={{
      background: "#f8fafc", color: "#0f172a",
      padding: 26, minHeight: "100vh",
      fontFamily: "Inter, Arial, sans-serif"
    }}>
      <div style={{ maxWidth: 1450, margin: "auto" }}>
        <h1 style={{ marginBottom: 6 }}>
          Visualisation Framework Comparison
        </h1>
        <p style={{ color: "#64748b" }}>
          Identical data, three implementations |
          June 2024 holdout evaluation
        </p>

        <Card title="Shared Filters"
          subtitle="Select an airline, origin airport or distance segment. All three charts update together. Clear all filters to restore the full test population.">
          <Controls>
            <Given name="PRED_AIRLINE" />
            <Given name="PRED_ORIGIN" />
            <Given name="PRED_DISTANCE" />
            <button style={buttonStyle(false)} onClick={() => {
              airline.set("");
              origin.set("");
              distance.set("");
            }}>
              Clear all filters
            </button>
          </Controls>
        </Card>

        <Card title="Tooltip Design Experiment"
          subtitle="Both user-testing participants preferred Design B. It is now the default; Design A remains available for comparison.">
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button style={buttonStyle(!rich)}
              onClick={() => setRich(false)}>
              Design A | Basic
            </button>
            <button style={buttonStyle(rich)}
              onClick={() => setRich(true)}>
              Design B | Context-rich
            </button>
          </div>
          <p style={{ fontSize: 13, color: "#64748b" }}>
            {rich
              ? "F1-score, sample size, precision, recall, F1 change and classification errors."
              : "Distance segment, model and F1-score only."}
          </p>
        </Card>

        {loading && <p>Loading holdout data...</p>}
        {error && <p style={{ color: "#b91c1c" }}>{String(error)}</p>}

        {!loading && !data.length && <p>No eligible records.</p>}

        {!loading && !error && bestB && (
          <Card
            title={`${bestB.segment} leads Model B with ${pct(bestB.f1)} F1`}
            subtitle="Highest F1 among the currently selected distance segments.">
            <p style={{ color: "#475569", lineHeight: 1.7 }}>
              Based on {count(bestB.flights)} eligible flights in this segment.
              F1 balances alert reliability and the ability to detect late arrivals.
              Change the filters to explore how the leading segment varies.
            </p>
          </Card>
        )}

        {!!data.length && (
          <>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
              gap: 16
            }}>
              <Card title="01 | Vega-Lite"
                subtitle="Declarative visual encoding">
                <VegaVersion data={data} rich={rich} />
              </Card>

              <Card title="02 | React"
                subtitle="Custom SVG with React state | Preferred by both test participants">
                <ReactVersion data={data} rich={rich} />
              </Card>

              <Card title="03 | Plotly.js"
                subtitle="Interactive charting library">
                <PlotlyVersion data={data} rich={rich} />
              </Card>
            </div>

            <Card title="Shared Data Validation"
              subtitle="Values supplied to all three chart implementations.">
              <div style={{ overflowX: "auto" }}>
                <table style={{
                  width: "100%", borderCollapse: "collapse",
                  fontSize: 13
                }}>
                  <thead>
                    <tr style={{ background: "#f1f5f9" }}>
                      {["Distance", "Model", "Flights", "F1-score",
                        "Precision", "Recall", "F1 change"].map(h => (
                        <th key={h} style={{ padding: 12 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map(d => (
                      <tr key={`${d.segment}-${d.model}`}
                        style={{ borderBottom: "1px solid #e2e8f0" }}>
                        {[d.segment, d.model, count(d.flights),
                          pct(d.f1), pct(d.precision), pct(d.recall),
                          d.deltaLabel].map((v, i) => (
                          <td key={i} style={{
                            padding: 12, textAlign: "center"
                          }}>{v}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </>
        )}

        <Card title="Framework Design Trade-offs"
          subtitle="Implementation characteristics, not measured usability results.">
          <p><strong>Vega-Lite:</strong> concise declarative specifications and consistent visual encoding.</p>
          <p><strong>React:</strong> direct control over rendering, tooltip behaviour and component state.</p>
          <p><strong>Plotly.js:</strong> built-in interactive controls, zoom and chart export.</p>
          <p><strong>Experimental control:</strong> identical data, model colours, metric definitions and percentage scales.</p>
          <p><strong>Evaluation:</strong> compare task completion, interpretation accuracy, tooltip usefulness and user preference through actual user testing.</p>
        </Card>
      </div>
    </main>
  );
}