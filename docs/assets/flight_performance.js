globalThis.process||={env:{},platform:'browser',versions:{},argv:[],cwd:()=>'/'};
import{b as g,c as A,d as i,e as u,f as c,g as b,h as y,i as m,j as x,k as v,l as _}from"./chunk-QK36LCDQ.js";var J=g(A());var e=g(u()),D=[{value:"",text:"All Jan\u2013Jun 2024"},{value:i.dateRange("2024-01-01","2024-04-01"),text:"Q1 2024 (Jan\u2013Mar)"},{value:i.dateRange("2024-04-01","2024-07-01"),text:"Q2 2024 (Apr\u2013Jun)"},{value:i.dateRange("2024-01-01","2024-02-01"),text:"January 2024"},{value:i.dateRange("2024-02-01","2024-03-01"),text:"February 2024"},{value:i.dateRange("2024-03-01","2024-04-01"),text:"March 2024"},{value:i.dateRange("2024-04-01","2024-05-01"),text:"April 2024"},{value:i.dateRange("2024-05-01","2024-06-01"),text:"May 2024"},{value:i.dateRange("2024-06-01","2024-07-01"),text:"June 2024"}],R={"--dash-font":'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',"--dash-bg":"#f8fafc","--dash-fg":"#0f172a","--dash-muted":"#475569","--dash-border":"#cbd5e1","--dash-accent":"#1d4ed8","--dash-accent-fg":"#ffffff","--dash-control-bg":"#ffffff","--dash-controls-bg":"#ffffff","--dash-chip-bg":"#dbeafe","--dash-chip-fg":"#1e40af","--dash-panel-bg":"#ffffff","--dash-radius":"10px","--dash-danger":"#dc2626"},w=`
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
`,s={background:"transparent",view:{stroke:null},axis:{labelColor:"#334155",labelFontSize:11.5,titleColor:"#334155",titleFontSize:12,titleFontWeight:600,titlePadding:10,gridColor:"#f1f5f9",domainColor:"#cbd5e1",tickColor:"#cbd5e1"}},F={height:240,padding:{left:8,right:18,top:12,bottom:10},config:s,layer:[{mark:{type:"area",color:"#dbeafe",opacity:.55},encoding:{x:{field:"month_label",type:"nominal",sort:null,scale:{padding:.5},title:"Month (2024)",axis:{labelAngle:0,labelPadding:8}},y:{field:"flight_count",type:"quantitative",title:"Scheduled Flights",axis:{format:"~s"}}}},{mark:{type:"line",color:"#1d4ed8",strokeWidth:2.5},encoding:{x:{field:"month_label",type:"nominal",sort:null,scale:{padding:.5}},y:{field:"flight_count",type:"quantitative"}}},{mark:{type:"point",color:"#1d4ed8",fill:"#ffffff",strokeWidth:2.5,size:64},encoding:{x:{field:"month_label",type:"nominal",sort:null,scale:{padding:.5}},y:{field:"flight_count",type:"quantitative"},tooltip:[{field:"month_label",title:"Month (2024)"},{field:"flight_count",title:"Total Flights",format:",.0f"},{field:"pct_delayed",title:"Delayed (>15 min)",format:".1%"}]}}]},E={height:240,padding:{left:8,right:18,top:12,bottom:10},config:s,layer:[{mark:{type:"line",color:"#d97706",strokeWidth:2.5},encoding:{x:{field:"month_label",type:"nominal",sort:null,scale:{padding:.5},title:"Month (2024)",axis:{labelAngle:0,labelPadding:8}},y:{field:"avg_delay",type:"quantitative",title:"Average Departure Delay (min)",scale:{zero:!1,padding:12},axis:{format:".1f"}}}},{mark:{type:"point",color:"#d97706",fill:"#ffffff",strokeWidth:2.5,size:64},encoding:{x:{field:"month_label",type:"nominal",sort:null,scale:{padding:.5}},y:{field:"avg_delay",type:"quantitative"},tooltip:[{field:"month_label",title:"Month (2024)"},{field:"avg_delay",title:"Avg Delay (min)",format:".1f"},{field:"pct_delayed",title:"Delayed (>15 min)",format:".1%"},{field:"flight_count",title:"Total Flights",format:",.0f"}]}}]},C={height:260,padding:{left:8,right:18,top:8,bottom:10},config:s,mark:{type:"bar",color:"#1d4ed8",cornerRadiusEnd:4},encoding:{y:{field:"airline",type:"nominal",sort:"-x",title:"Airline Code",axis:{labelPadding:6}},x:{field:"flight_count",type:"quantitative",title:"Total Flights",axis:{format:"~s"}},tooltip:[{field:"airline",title:"Airline"},{field:"flight_count",title:"Total Flights",format:",.0f"},{field:"pct_delayed",title:"Delayed (>15 min)",format:".1%"},{field:"avg_delay",title:"Avg Delay (min)",format:".1f"}]}},S={height:260,padding:{left:8,right:18,top:8,bottom:10},config:s,mark:{type:"bar",color:"#dc2626",cornerRadiusEnd:4},encoding:{y:{field:"airline",type:"nominal",sort:"-x",title:"Airline Code",axis:{labelPadding:6}},x:{field:"pct_delayed",type:"quantitative",title:"Flights Delayed > 15 Minutes (%)",axis:{format:".0%"}},tooltip:[{field:"airline",title:"Airline"},{field:"pct_delayed",title:"Delayed (>15 min)",format:".1%"},{field:"avg_delay",title:"Avg Delay (min)",format:".1f"},{field:"flight_count",title:"Total Flights",format:",.0f"}]}},T={height:260,padding:{left:8,right:18,top:8,bottom:10},config:s,mark:{type:"bar",color:"#ea580c",cornerRadiusEnd:4},encoding:{y:{field:"Origin",type:"nominal",sort:"-x",title:"Origin Airport",axis:{labelPadding:6}},x:{field:"avg_delay",type:"quantitative",title:"Average Departure Delay (min)",axis:{format:".1f"}},tooltip:[{field:"Origin",title:"Origin Airport"},{field:"avg_delay",title:"Avg Delay (min)",format:".1f"},{field:"flight_count",title:"Valid Delay Flights",format:",.0f"}]}},I={height:260,padding:{left:8,right:18,top:8,bottom:10},config:s,mark:{type:"bar",color:"#0f766e",cornerRadiusEnd:4,width:{band:.52}},encoding:{x:{field:"distance_band",type:"nominal",sort:null,title:"Flight Distance Band",axis:{labelAngle:0,labelPadding:8}},y:{field:"pct_delayed",type:"quantitative",title:"Flights Delayed > 15 Minutes (%)",axis:{format:".0%"}},tooltip:[{field:"distance_band",title:"Distance Band"},{field:"pct_delayed",title:"Delayed (>15 min)",format:".1%"},{field:"avg_delay",title:"Avg Delay (min)",format:".1f"},{field:"flight_count",title:"Total Flights",format:",.0f"}]}};function P(t){return typeof t=="number"&&Number.isFinite(t)?new Intl.NumberFormat("en-US").format(Math.round(t)):"\u2014"}function M(t){return typeof t=="number"&&Number.isFinite(t)?`${t.toFixed(1)} min`:"\u2014"}function k(t,r=1){return typeof t=="number"&&Number.isFinite(t)?`${(t*100).toFixed(r)}%`:"\u2014"}function d({title:t,subtitle:r,spec:p,rows:o,loading:n,emptyMessage:l}){let f=Array.isArray(o)&&o.length>0;return(0,e.jsxs)("section",{className:"fp-card",children:[(0,e.jsxs)("header",{className:"fp-card-header",children:[(0,e.jsx)("h2",{className:"fp-card-title",children:t}),(0,e.jsx)("p",{className:"fp-card-subtitle",children:r})]}),f?(0,e.jsx)(v,{spec:p,data:o,style:{opacity:n?.55:1}}):(0,e.jsx)("div",{className:"fp-empty",children:n?"Loading chart data\u2026":l||"No records match the current filters."})]})}function h({givens:t}){let r=c("AIRLINE"),p=c("ORIGIN"),o=c("FLIGHT_DATE"),{rows:n,loading:l,error:f}=b({query:"flight_performance",givens:t}),a=n&&n[0]?n[0]:null,N=!!(r.value||p.value||o.value);return(0,e.jsxs)("div",{className:"fp-page",style:R,children:[(0,e.jsx)("style",{children:w}),(0,e.jsxs)("div",{className:"fp-container",children:[(0,e.jsxs)("header",{className:"fp-header",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h1",{className:"fp-title",children:"US Domestic Flight Performance"}),(0,e.jsx)("p",{className:"fp-subtitle",children:"Operational volume, departure delays (>15 minutes), and cancellation rates across reporting US carriers for January\u2013June 2024."})]}),(0,e.jsx)("div",{className:"fp-period-badge",children:"Reporting Period: January\u2013June 2024"})]}),(0,e.jsx)("div",{className:"fp-controls-wrap",children:(0,e.jsxs)(x,{style:{background:"#ffffff",border:"1px solid #cbd5e1",boxShadow:"0 1px 2px rgba(15, 23, 42, 0.04)",padding:"12px 16px",marginBottom:0},children:[(0,e.jsx)(m,{name:"AIRLINE"}),(0,e.jsx)(m,{name:"ORIGIN"}),(0,e.jsx)(y,{given:"FLIGHT_DATE",presets:D}),N&&(0,e.jsx)("button",{type:"button",className:"fp-reset-btn",onClick:()=>{r.set(""),p.set(""),o.set("")},children:"Clear all filters"})]})}),f&&(0,e.jsxs)("div",{className:"fp-error",children:["Failed to load flight metrics: ",f]}),(0,e.jsxs)("section",{className:"fp-kpi-grid","aria-label":"Key Performance Indicators",children:[(0,e.jsxs)("article",{className:"fp-kpi-card",children:[(0,e.jsx)("div",{className:"fp-kpi-label",children:"Total Flights"}),(0,e.jsx)("div",{className:"fp-kpi-value",children:a?P(a.flight_count):"\u2014"}),(0,e.jsx)("div",{className:"fp-kpi-caption",children:"Jan\u2013Jun 2024 flight records"})]}),(0,e.jsxs)("article",{className:"fp-kpi-card is-delay",children:[(0,e.jsx)("div",{className:"fp-kpi-label",children:"Average Departure Delay"}),(0,e.jsx)("div",{className:"fp-kpi-value",children:a?M(a.avg_delay):"\u2014"}),(0,e.jsx)("div",{className:"fp-kpi-caption",children:"Mean minutes across recorded departures"})]}),(0,e.jsxs)("article",{className:"fp-kpi-card is-delay",children:[(0,e.jsx)("div",{className:"fp-kpi-label",children:"Departure Delay Rate"}),(0,e.jsx)("div",{className:"fp-kpi-value",children:a?k(a.pct_delayed,1):"\u2014"}),(0,e.jsx)("div",{className:"fp-kpi-caption",children:"Share departing >15 minutes late"})]}),(0,e.jsxs)("article",{className:"fp-kpi-card is-cancel",children:[(0,e.jsx)("div",{className:"fp-kpi-label",children:"Cancellation Rate"}),(0,e.jsx)("div",{className:"fp-kpi-value",children:a?k(a.pct_cancelled,2):"\u2014"}),(0,e.jsx)("div",{className:"fp-kpi-caption",children:"Share of flights marked cancelled"})]})]}),(0,e.jsxs)("section",{className:"fp-chart-grid","aria-label":"Flight Performance Charts",children:[(0,e.jsx)(d,{title:"Monthly Flight Volume",subtitle:"Total scheduled flights per month (January\u2013June 2024)",spec:F,rows:a?.monthly_trend,loading:l}),(0,e.jsx)(d,{title:"Monthly Average Departure Delay",subtitle:"Mean departure delay in minutes by month (January\u2013June 2024)",spec:E,rows:a?.monthly_trend,loading:l}),(0,e.jsx)(d,{title:"Departure Delay Rate by Airline",subtitle:"Share of flights departing more than 15 minutes late, ranked highest to lowest",spec:S,rows:a?.delay_rate_by_airline,loading:l}),(0,e.jsx)(d,{title:"Top 10 Origin Airports by Average Delay",subtitle:"Airports with at least 1,000 flights having recorded departure delay data",spec:T,rows:a?.top_delayed_airports,loading:l,emptyMessage:"No origin airports have at least 1,000 flights with valid delay data under the current filters."}),(0,e.jsx)(d,{title:"Top 10 Airlines by Flight Volume",subtitle:"Busiest reporting carriers by total flight count",spec:C,rows:a?.by_airline,loading:l}),(0,e.jsx)(d,{title:"Departure Delay Rate by Distance Band",subtitle:"Percentage of flights delayed >15 minutes across short, medium, and long haul routes",spec:I,rows:a?.delay_by_distance,loading:l})]})]})]})}_(h);
