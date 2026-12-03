import React from "react";
import {
  Controls,
  Given,
  TimeRange,
  VegaChart,
  filters,
  useGiven,
  useQuery,
} from "@malloyyo/dashboard";

const DATE_PRESETS = [
  { value: "", text: "All Jan–Jun 2024" },
  { value: filters.dateRange("2024-01-01", "2024-04-01"), text: "Q1 2024 (Jan–Mar)" },
  { value: filters.dateRange("2024-04-01", "2024-07-01"), text: "Q2 2024 (Apr–Jun)" },
  { value: filters.dateRange("2024-01-01", "2024-02-01"), text: "January 2024" },
  { value: filters.dateRange("2024-02-01", "2024-03-01"), text: "February 2024" },
  { value: filters.dateRange("2024-03-01", "2024-04-01"), text: "March 2024" },
  { value: filters.dateRange("2024-04-01", "2024-05-01"), text: "April 2024" },
  { value: filters.dateRange("2024-05-01", "2024-06-01"), text: "May 2024" },
  { value: filters.dateRange("2024-06-01", "2024-07-01"), text: "June 2024" },
];

const THEME_VARS = {
  "--dash-font": 'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  "--dash-bg": "#f8fafc",
  "--dash-fg": "#0f172a",
  "--dash-muted": "#475569",
  "--dash-border": "#cbd5e1",
  "--dash-accent": "#1d4ed8",
  "--dash-accent-fg": "#ffffff",
  "--dash-control-bg": "#ffffff",
  "--dash-controls-bg": "#ffffff",
  "--dash-chip-bg": "#dbeafe",
  "--dash-chip-fg": "#1e40af",
  "--dash-panel-bg": "#ffffff",
  "--dash-radius": "10px",
  "--dash-danger": "#dc2626",
};

const DASHBOARD_CSS = `
.fp-page {
  min-height: 100%;
  box-sizing: border-box;
  padding: 24px 28px 36px;
  background: #f8fafc;
  color: #0f172a;
  font-family: var(--dash-font);
}
.fp-container {
  max-width: 1320px;
  margin: 0 auto;
}
.fp-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px 24px;
  margin-bottom: 18px;
}
.fp-title {
  margin: 0 0 6px;
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.02em;
  color: #0f172a;
}
.fp-subtitle {
  margin: 0;
  font-size: 14px;
  line-height: 1.5;
  color: #334155;
  max-width: 760px;
}
.fp-period-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  background: #e0e7ff;
  border: 1px solid #c7d2fe;
  color: #1e3a8a;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}
.fp-controls-wrap {
  margin-bottom: 20px;
}
.fp-reset-btn {
  border: 1px solid #cbd5e1;
  background: #f8fafc;
  color: #1e293b;
  border-radius: 6px;
  padding: 6px 11px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  margin-top: 16px;
}
.fp-reset-btn:hover {
  background: #e2e8f0;
}
.fp-kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  margin-bottom: 20px;
}
.fp-kpi-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-top: 3px solid #1d4ed8;
  border-radius: 10px;
  padding: 16px 18px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
}
.fp-kpi-card.is-delay {
  border-top-color: #d97706;
}
.fp-kpi-card.is-cancel {
  border-top-color: #dc2626;
}
.fp-kpi-label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: #475569;
  margin-bottom: 8px;
}
.fp-kpi-value {
  font-size: 28px;
  font-weight: 700;
  line-height: 1.15;
  font-variant-numeric: tabular-nums;
  color: #0f172a;
  margin-bottom: 4px;
}
.fp-kpi-caption {
  font-size: 12px;
  color: #64748b;
}
.fp-chart-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.fp-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 18px 18px 12px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.fp-card-header {
  margin-bottom: 10px;
}
.fp-card-title {
  margin: 0 0 3px;
  font-size: 16px;
  font-weight: 650;
  color: #0f172a;
  line-height: 1.3;
}
.fp-card-subtitle {
  margin: 0;
  font-size: 12.5px;
  color: #475569;
  line-height: 1.4;
}
.fp-empty {
  height: 230px;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 16px;
  color: #475569;
  font-size: 13px;
  background: #f8fafc;
  border-radius: 8px;
  border: 1px dashed #cbd5e1;
}
.fp-error {
  padding: 14px 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  border: 1px solid #fecaca;
  background: #fef2f2;
  color: #991b1b;
  font-size: 13px;
}
@media (max-width: 960px) {
  .fp-kpi-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .fp-chart-grid {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 560px) {
  .fp-page {
    padding: 16px;
  }
  .fp-kpi-grid {
    grid-template-columns: 1fr;
  }
}
`;

const BASE_CHART_CONFIG = {
  background: "transparent",
  view: { stroke: null },
  axis: {
    labelColor: "#334155",
    labelFontSize: 11.5,
    titleColor: "#334155",
    titleFontSize: 12,
    titleFontWeight: 600,
    titlePadding: 10,
    gridColor: "#f1f5f9",
    domainColor: "#cbd5e1",
    tickColor: "#cbd5e1",
  },
};

const MONTHLY_VOLUME_SPEC = {
  height: 240,
  padding: { left: 8, right: 18, top: 12, bottom: 10 },
  config: BASE_CHART_CONFIG,
  layer: [
    {
      mark: { type: "area", color: "#dbeafe", opacity: 0.55 },
      encoding: {
        x: {
          field: "month_label",
          type: "nominal",
          sort: null,
          scale: { padding: 0.5 },
          title: "Month (2024)",
          axis: { labelAngle: 0, labelPadding: 8 },
        },
        y: {
          field: "flight_count",
          type: "quantitative",
          title: "Scheduled Flights",
          axis: { format: "~s" },
        },
      },
    },
    {
      mark: { type: "line", color: "#1d4ed8", strokeWidth: 2.5 },
      encoding: {
        x: { field: "month_label", type: "nominal", sort: null, scale: { padding: 0.5 } },
        y: { field: "flight_count", type: "quantitative" },
      },
    },
    {
      mark: { type: "point", color: "#1d4ed8", fill: "#ffffff", strokeWidth: 2.5, size: 64 },
      encoding: {
        x: { field: "month_label", type: "nominal", sort: null, scale: { padding: 0.5 } },
        y: { field: "flight_count", type: "quantitative" },
        tooltip: [
          { field: "month_label", title: "Month (2024)" },
          { field: "flight_count", title: "Total Flights", format: ",.0f" },
          { field: "pct_delayed", title: "Delayed (>15 min)", format: ".1%" },
        ],
      },
    },
  ],
};

const MONTHLY_DELAY_SPEC = {
  height: 240,
  padding: { left: 8, right: 18, top: 12, bottom: 10 },
  config: BASE_CHART_CONFIG,
  layer: [
    {
      mark: { type: "line", color: "#d97706", strokeWidth: 2.5 },
      encoding: {
        x: {
          field: "month_label",
          type: "nominal",
          sort: null,
          scale: { padding: 0.5 },
          title: "Month (2024)",
          axis: { labelAngle: 0, labelPadding: 8 },
        },
        y: {
          field: "avg_delay",
          type: "quantitative",
          title: "Average Departure Delay (min)",
          scale: { zero: false, padding: 12 },
          axis: { format: ".1f" },
        },
      },
    },
    {
      mark: { type: "point", color: "#d97706", fill: "#ffffff", strokeWidth: 2.5, size: 64 },
      encoding: {
        x: { field: "month_label", type: "nominal", sort: null, scale: { padding: 0.5 } },
        y: { field: "avg_delay", type: "quantitative" },
        tooltip: [
          { field: "month_label", title: "Month (2024)" },
          { field: "avg_delay", title: "Avg Delay (min)", format: ".1f" },
          { field: "pct_delayed", title: "Delayed (>15 min)", format: ".1%" },
          { field: "flight_count", title: "Total Flights", format: ",.0f" },
        ],
      },
    },
  ],
};

const AIRLINE_VOLUME_SPEC = {
  height: 260,
  padding: { left: 8, right: 18, top: 8, bottom: 10 },
  config: BASE_CHART_CONFIG,
  mark: { type: "bar", color: "#1d4ed8", cornerRadiusEnd: 4 },
  encoding: {
    y: {
      field: "airline",
      type: "nominal",
      sort: "-x",
      title: "Airline Code",
      axis: { labelPadding: 6 },
    },
    x: {
      field: "flight_count",
      type: "quantitative",
      title: "Total Flights",
      axis: { format: "~s" },
    },
    tooltip: [
      { field: "airline", title: "Airline" },
      { field: "flight_count", title: "Total Flights", format: ",.0f" },
      { field: "pct_delayed", title: "Delayed (>15 min)", format: ".1%" },
      { field: "avg_delay", title: "Avg Delay (min)", format: ".1f" },
    ],
  },
};

const AIRLINE_DELAY_RATE_SPEC = {
  height: 260,
  padding: { left: 8, right: 18, top: 8, bottom: 10 },
  config: BASE_CHART_CONFIG,
  mark: { type: "bar", color: "#dc2626", cornerRadiusEnd: 4 },
  encoding: {
    y: {
      field: "airline",
      type: "nominal",
      sort: "-x",
      title: "Airline Code",
      axis: { labelPadding: 6 },
    },
    x: {
      field: "pct_delayed",
      type: "quantitative",
      title: "Flights Delayed > 15 Minutes (%)",
      axis: { format: ".0%" },
    },
    tooltip: [
      { field: "airline", title: "Airline" },
      { field: "pct_delayed", title: "Delayed (>15 min)", format: ".1%" },
      { field: "avg_delay", title: "Avg Delay (min)", format: ".1f" },
      { field: "flight_count", title: "Total Flights", format: ",.0f" },
    ],
  },
};

const TOP_AIRPORTS_DELAY_SPEC = {
  height: 260,
  padding: { left: 8, right: 18, top: 8, bottom: 10 },
  config: BASE_CHART_CONFIG,
  mark: { type: "bar", color: "#ea580c", cornerRadiusEnd: 4 },
  encoding: {
    y: {
      field: "Origin",
      type: "nominal",
      sort: "-x",
      title: "Origin Airport",
      axis: { labelPadding: 6 },
    },
    x: {
      field: "avg_delay",
      type: "quantitative",
      title: "Average Departure Delay (min)",
      axis: { format: ".1f" },
    },
    tooltip: [
      { field: "Origin", title: "Origin Airport" },
      { field: "avg_delay", title: "Avg Delay (min)", format: ".1f" },
      { field: "flight_count", title: "Valid Delay Flights", format: ",.0f" },
    ],
  },
};

const DISTANCE_DELAY_SPEC = {
  height: 260,
  padding: { left: 8, right: 18, top: 8, bottom: 10 },
  config: BASE_CHART_CONFIG,
  mark: { type: "bar", color: "#0f766e", cornerRadiusEnd: 4, width: { band: 0.52 } },
  encoding: {
    x: {
      field: "distance_band",
      type: "nominal",
      sort: null,
      title: "Flight Distance Band",
      axis: { labelAngle: 0, labelPadding: 8 },
    },
    y: {
      field: "pct_delayed",
      type: "quantitative",
      title: "Flights Delayed > 15 Minutes (%)",
      axis: { format: ".0%" },
    },
    tooltip: [
      { field: "distance_band", title: "Distance Band" },
      { field: "pct_delayed", title: "Delayed (>15 min)", format: ".1%" },
      { field: "avg_delay", title: "Avg Delay (min)", format: ".1f" },
      { field: "flight_count", title: "Total Flights", format: ",.0f" },
    ],
  },
};

function fmtInt(n) {
  return typeof n === "number" && Number.isFinite(n) ? new Intl.NumberFormat("en-US").format(Math.round(n)) : "—";
}

function fmtMinutes(n) {
  return typeof n === "number" && Number.isFinite(n) ? `${n.toFixed(1)} min` : "—";
}

function fmtPct(n, digits = 1) {
  return typeof n === "number" && Number.isFinite(n) ? `${(n * 100).toFixed(digits)}%` : "—";
}

function ChartCard({ title, subtitle, spec, rows, loading, emptyMessage }) {
  const hasRows = Array.isArray(rows) && rows.length > 0;
  return (
    <section className="fp-card">
      <header className="fp-card-header">
        <h2 className="fp-card-title">{title}</h2>
        <p className="fp-card-subtitle">{subtitle}</p>
      </header>
      {hasRows ? (
        <VegaChart spec={spec} data={rows} style={{ opacity: loading ? 0.55 : 1 }} />
      ) : (
        <div className="fp-empty">
          {loading ? "Loading chart data…" : emptyMessage || "No records match the current filters."}
        </div>
      )}
    </section>
  );
}

export default function Dashboard({ givens }) {
  const airline = useGiven("AIRLINE");
  const origin = useGiven("ORIGIN");
  const flightDate = useGiven("FLIGHT_DATE");

  const { rows, loading, error } = useQuery({ query: "flight_performance", givens });
  const summary = rows && rows[0] ? rows[0] : null;

  const hasFilters = Boolean(airline.value || origin.value || flightDate.value);
  const clearFilters = () => {
    airline.set("");
    origin.set("");
    flightDate.set("");
  };

  return (
    <div className="fp-page" style={THEME_VARS}>
      <style>{DASHBOARD_CSS}</style>
      <div className="fp-container">
        <header className="fp-header">
          <div>
            <h1 className="fp-title">US Domestic Flight Performance</h1>
            <p className="fp-subtitle">
              Operational volume, departure delays (&gt;15 minutes), and cancellation rates across reporting US
              carriers for January–June 2024.
            </p>
          </div>
          <div className="fp-period-badge">Reporting Period: January–June 2024</div>
        </header>

        <div className="fp-controls-wrap">
          <Controls
            style={{
              background: "#ffffff",
              border: "1px solid #cbd5e1",
              boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
              padding: "12px 16px",
              marginBottom: 0,
            }}
          >
            <Given name="AIRLINE" />
            <Given name="ORIGIN" />
            <TimeRange given="FLIGHT_DATE" presets={DATE_PRESETS} />
            {hasFilters && (
              <button type="button" className="fp-reset-btn" onClick={clearFilters}>
                Clear all filters
              </button>
            )}
          </Controls>
        </div>

        {error && <div className="fp-error">Failed to load flight metrics: {error}</div>}

        <section className="fp-kpi-grid" aria-label="Key Performance Indicators">
          <article className="fp-kpi-card">
            <div className="fp-kpi-label">Total Flights</div>
            <div className="fp-kpi-value">{summary ? fmtInt(summary.flight_count) : "—"}</div>
            <div className="fp-kpi-caption">Jan–Jun 2024 flight records</div>
          </article>

          <article className="fp-kpi-card is-delay">
            <div className="fp-kpi-label">Average Departure Delay</div>
            <div className="fp-kpi-value">{summary ? fmtMinutes(summary.avg_delay) : "—"}</div>
            <div className="fp-kpi-caption">Mean minutes across recorded departures</div>
          </article>

          <article className="fp-kpi-card is-delay">
            <div className="fp-kpi-label">Departure Delay Rate</div>
            <div className="fp-kpi-value">{summary ? fmtPct(summary.pct_delayed, 1) : "—"}</div>
            <div className="fp-kpi-caption">Share departing &gt;15 minutes late</div>
          </article>

          <article className="fp-kpi-card is-cancel">
            <div className="fp-kpi-label">Cancellation Rate</div>
            <div className="fp-kpi-value">{summary ? fmtPct(summary.pct_cancelled, 2) : "—"}</div>
            <div className="fp-kpi-caption">Share of flights marked cancelled</div>
          </article>
        </section>

        <section className="fp-chart-grid" aria-label="Flight Performance Charts">
          <ChartCard
            title="Monthly Flight Volume"
            subtitle="Total scheduled flights per month (January–June 2024)"
            spec={MONTHLY_VOLUME_SPEC}
            rows={summary?.monthly_trend}
            loading={loading}
          />

          <ChartCard
            title="Monthly Average Departure Delay"
            subtitle="Mean departure delay in minutes by month (January–June 2024)"
            spec={MONTHLY_DELAY_SPEC}
            rows={summary?.monthly_trend}
            loading={loading}
          />

          <ChartCard
            title="Departure Delay Rate by Airline"
            subtitle="Share of flights departing more than 15 minutes late, ranked highest to lowest"
            spec={AIRLINE_DELAY_RATE_SPEC}
            rows={summary?.delay_rate_by_airline}
            loading={loading}
          />

          <ChartCard
            title="Top 10 Origin Airports by Average Delay"
            subtitle="Airports with at least 1,000 flights having recorded departure delay data"
            spec={TOP_AIRPORTS_DELAY_SPEC}
            rows={summary?.top_delayed_airports}
            loading={loading}
            emptyMessage="No origin airports have at least 1,000 flights with valid delay data under the current filters."
          />

          <ChartCard
            title="Top 10 Airlines by Flight Volume"
            subtitle="Busiest reporting carriers by total flight count"
            spec={AIRLINE_VOLUME_SPEC}
            rows={summary?.by_airline}
            loading={loading}
          />

          <ChartCard
            title="Departure Delay Rate by Distance Band"
            subtitle="Percentage of flights delayed >15 minutes across short, medium, and long haul routes"
            spec={DISTANCE_DELAY_SPEC}
            rows={summary?.delay_by_distance}
            loading={loading}
          />
        </section>
      </div>
    </div>
  );
}
