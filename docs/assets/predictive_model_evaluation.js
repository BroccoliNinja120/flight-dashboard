globalThis.process||={env:{},platform:'browser',versions:{},argv:[],cwd:()=>'/'};
import{b as B,c as re,e as J,f as k,g as H,i as C,j as G,k as q,l as V}from"./chunk-QK36LCDQ.js";var $=B(re());var e=B(J()),Q="#2563eb",T="#eab308",b=t=>t!=null&&Number.isFinite(Number(t)),w=t=>b(t)?Number(t):null,y=t=>b(t)?Number(t).toLocaleString("en-US",{maximumFractionDigits:0}):"\u2014",p=t=>b(t)?`${(Number(t)*100).toFixed(2)}%`:"\u2014",z=t=>b(t)?`${Number(t)>0?"+":""}${(Number(t)*100).toFixed(2)} pp`:"\u2014",j=t=>b(t)?Number(t).toLocaleString("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0}):"\u2014",ie=`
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
`;function d({title:t,subtitle:i,children:o}){return(0,e.jsxs)("section",{className:"pred-card",children:[(0,e.jsx)("h2",{children:t}),i&&(0,e.jsx)("p",{className:"pred-subtitle",children:i}),(0,e.jsx)("div",{style:{marginTop:16},children:o})]})}function v({label:t,value:i,caption:o,color:a=T}){return(0,e.jsxs)("div",{className:"pred-kpi",style:{borderTopColor:a},children:[(0,e.jsx)("div",{className:"pred-kpi-label",children:t}),(0,e.jsx)("div",{className:"pred-kpi-value",children:i}),(0,e.jsx)("div",{className:"pred-kpi-caption",children:o})]})}function W({value:t}){return(0,e.jsx)("span",{className:Number(t)>=0?"pred-positive":"pred-negative",children:z(t)})}function D(t,i,o){return(t||[]).flatMap(a=>[{category:a[i],model:"Model A",value:w(a[`${o}_a`])},{category:a[i],model:"Model B",value:w(a[`${o}_b`])}]).filter(a=>a.value!==null)}function M({data:t,horizontal:i=!1,order:o}){let a={field:"category",type:"nominal",title:null,sort:o||null,axis:{labelAngle:0,labelLimit:180}},s={field:"value",type:"quantitative",title:"Performance",scale:{domain:[0,1]},axis:{format:".0%"}},m={height:i?340:260,mark:{type:"bar",cornerRadiusEnd:3},encoding:{...i?{y:a,yOffset:{field:"model"},x:s}:{x:a,xOffset:{field:"model"},y:s},color:{field:"model",type:"nominal",scale:{domain:["Model A","Model B"],range:[Q,T]},legend:{orient:"top",title:null}},tooltip:[{field:"category",title:"Category"},{field:"model",title:"Model"},{field:"value",title:"Performance",format:".2%"}]},config:{view:{stroke:null},axis:{gridColor:"#e2e8f0",labelColor:"#475569"}}};return t.length?(0,e.jsx)(q,{spec:m,data:t}):(0,e.jsx)("div",{className:"pred-empty",children:"No eligible records."})}function S({rows:t,label:i,labelField:o}){return(0,e.jsxs)("div",{className:"pred-table-wrap",children:[(0,e.jsxs)("table",{className:"pred-table",children:[(0,e.jsx)("thead",{children:(0,e.jsxs)("tr",{children:[(0,e.jsx)("th",{children:i}),(0,e.jsx)("th",{children:"Flights"}),(0,e.jsx)("th",{children:"Precision A"}),(0,e.jsx)("th",{children:"Precision B"}),(0,e.jsx)("th",{children:"Recall A"}),(0,e.jsx)("th",{children:"Recall B"}),(0,e.jsx)("th",{children:"F1 A"}),(0,e.jsx)("th",{children:"F1 B"}),(0,e.jsx)("th",{children:"F1 Change"})]})}),(0,e.jsx)("tbody",{children:(t||[]).map((a,s)=>(0,e.jsxs)("tr",{children:[(0,e.jsx)("td",{children:a[o]}),(0,e.jsx)("td",{children:y(a.sample_size)}),(0,e.jsx)("td",{children:p(a.precision_a)}),(0,e.jsx)("td",{children:p(a.precision_b)}),(0,e.jsx)("td",{children:p(a.recall_a)}),(0,e.jsx)("td",{children:p(a.recall_b)}),(0,e.jsx)("td",{children:p(a.f1_a)}),(0,e.jsx)("td",{children:p(a.f1_b)}),(0,e.jsx)("td",{children:(0,e.jsx)(W,{value:a.f1_delta})})]},s))})]}),!t?.length&&(0,e.jsx)("div",{className:"pred-empty",children:"No matching records."})]})}function K({data:t,model:i}){return(0,e.jsx)("div",{className:"pred-matrix",children:[["True Positive","tp",!0],["False Negative","fn",!1],["False Positive","fp",!1],["True Negative","tn",!0]].map(([a,s,m])=>(0,e.jsxs)("div",{className:"pred-cell",style:{background:m?"#dbeafe":"#ffedd5",color:m?"#1e40af":"#9a3412"},children:[(0,e.jsx)("span",{style:{fontSize:12},children:a}),(0,e.jsx)("strong",{children:y(t?.[`${s}_${i}`])})]},s))})}function oe({confusion:t,impact:i}){let[o,a]=(0,$.useState)(10),[s,m]=(0,$.useState)(20),h=Number(t?.tp_a||0)+Number(t?.fp_a||0)+Number(t?.fn_a||0)+Number(t?.tn_a||0)>0&&["fp_a","fn_a","fp_b","fn_b"].every(c=>b(t?.[c])),l=h?Number(t.fp_a)*o+Number(t.fn_a)*s:null,r=h?Number(t.fp_b)*o+Number(t.fn_b)*s:null,n=h?l===r?"Either model":r<l?"Model B":"Model A":"No eligible flights",N=h?Math.abs(l-r):null,u=Math.max(l||0,r||0,1);return(0,e.jsxs)(d,{title:"Interactive Operational Cost Simulator",subtitle:"Adjust the estimated cost of unnecessary alerts and missed late arrivals to identify the more economical model for the selected flights.",children:[(0,e.jsxs)("label",{children:["Cost per false alert: ",(0,e.jsxs)("strong",{children:["$",o]})]}),(0,e.jsx)("input",{className:"pred-slider",type:"range",min:"1",max:"100",value:o,onChange:c=>a(Number(c.target.value))}),(0,e.jsxs)("label",{children:["Cost per missed late arrival: ",(0,e.jsxs)("strong",{children:["$",s]})]}),(0,e.jsx)("input",{className:"pred-slider",type:"range",min:"1",max:"200",value:s,onChange:c=>m(Number(c.target.value))}),(0,e.jsx)("div",{className:"pred-grid",children:[["Model A",l,Q],["Model B",r,T]].map(([c,x,F])=>(0,e.jsxs)("div",{className:"pred-cost",children:[c," estimated error cost",(0,e.jsx)("strong",{children:j(x)}),(0,e.jsx)("div",{style:{height:10,background:"#e2e8f0",borderRadius:5,marginTop:12},children:(0,e.jsx)("div",{style:{width:`${h?x/u*100:0}%`,height:"100%",background:F,borderRadius:5}})})]},c))}),(0,e.jsxs)("div",{style:{background:"#f1f5f9",padding:20,borderRadius:8,marginTop:18},children:[(0,e.jsx)("div",{className:"pred-subtitle",children:"Preferred model under these assumptions"}),(0,e.jsx)("h2",{style:{fontSize:25,marginTop:8},children:n}),(0,e.jsxs)("p",{className:"pred-positive",children:["Estimated savings: ",j(N)]}),(0,e.jsxs)("p",{className:"pred-note",children:["Current cost ratio: ",(s/o).toFixed(3),"x"," | ","Break-even ratio: ",b(i?.break_even_cost_ratio)?`${Number(i.break_even_cost_ratio).toFixed(3)}x`:"Not applicable"]})]}),(0,e.jsx)("p",{className:"pred-note",children:"Cost = false positives x false-alert cost + false negatives x missed-arrival cost. All monetary inputs are hypothetical. This simplified calculation excludes implementation costs and the cost of processing correct alerts."}),(0,e.jsx)("button",{className:"pred-button",onClick:()=>{a(10),m(20)},children:"Reset assumptions"})]})}function I({givens:t}){let i=k("PRED_AIRLINE"),o=k("PRED_ORIGIN"),a=k("PRED_DISTANCE"),{rows:s,loading:m,error:h}=H({query:"predictive_model_evaluation",givens:t}),l=s?.[0],r=Array.isArray(l?.overall_performance)?l.overall_performance[0]:l?.overall_performance,n=Array.isArray(l?.confusion_comparison)?l.confusion_comparison[0]:l?.confusion_comparison,N=Array.isArray(l?.business_impact)?l.business_impact[0]:l?.business_impact,u=(()=>{if(!["tp_a","fp_a","fn_a","tn_a","tp_b","fp_b","fn_b","tn_b"].every(ae=>b(n?.[ae])))return N;let g=Number(n.tp_a),_=Number(n.fp_a),E=Number(n.fn_a),Y=Number(n.tn_a),Z=Number(n.tp_b),L=Number(n.fp_b),ee=Number(n.fn_b),te=g+_+E+Y,A=g+_,O=Z+L,U=A-O,P=_-L,R=ee-E;return{...N,sample_size:te,alert_count_a:A,alert_count_b:O,alerts_avoided:U,false_alerts_avoided:P,additional_missed_flights:R,workload_reduction:A>0?U/A:null,false_alert_reduction:_>0?P/_:null,break_even_cost_ratio:R>0?P/R:null}})(),c=l?.performance_by_distance||[],x=l?.performance_by_airline||[],F=l?.performance_by_origin||[],X=r?[["Precision","precision"],["Recall","recall"],["F1-score","f1"],["Accuracy","accuracy"]].flatMap(([f,g])=>[{category:f,model:"Model A",value:w(r[`${g}_a`])},{category:f,model:"Model B",value:w(r[`${g}_b`])}]).filter(f=>f.value!==null):[];return(0,e.jsxs)("div",{className:"pred-page",children:[(0,e.jsx)("style",{children:ie}),(0,e.jsxs)("div",{className:"pred-container",children:[(0,e.jsxs)("header",{className:"pred-header",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h1",{children:"Flight Arrival Delay Prediction"}),(0,e.jsx)("p",{className:"pred-subtitle",children:"Compare two operational alert rules for identifying flights likely to arrive at least 15 minutes late. Use the filters to explore specific airlines, airports and distance segments."})]}),(0,e.jsx)("div",{className:"pred-badge",children:"June 2024 | Holdout Testing"})]}),(0,e.jsxs)(G,{style:{background:"#fff",border:"1px solid #cbd5e1",padding:14,marginBottom:20},children:[(0,e.jsx)(C,{name:"PRED_AIRLINE"}),(0,e.jsx)(C,{name:"PRED_ORIGIN"}),(0,e.jsx)(C,{name:"PRED_DISTANCE"}),(0,e.jsx)("button",{className:"pred-button",onClick:()=>{i.set(""),o.set(""),a.set("")},children:"Clear all filters"})]}),h&&(0,e.jsx)("div",{className:"pred-error",children:String(h)}),m&&(0,e.jsx)("p",{className:"pred-subtitle",children:"Loading evaluation..."}),!m&&r&&Number(r.sample_size)===0&&(0,e.jsx)("div",{className:"pred-empty",children:"No eligible flights match the selected filters."}),(0,e.jsxs)(d,{title:"Understanding the Performance Metrics",subtitle:"A practical guide for operational decision-makers.",children:[(0,e.jsxs)("div",{className:"pred-grid",children:[(0,e.jsxs)("div",{className:"pred-note",children:[(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Precision | Alert reliability"}),(0,e.jsx)("br",{}),"Of all flights flagged as late, how many actually arrive late?"]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Recall | Delay detection"}),(0,e.jsx)("br",{}),"Of all flights that actually arrive late, how many are successfully identified?"]})]}),(0,e.jsxs)("div",{className:"pred-note",children:[(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"F1-score | Balanced performance"}),(0,e.jsx)("br",{}),"Combines precision and recall into one measure. Higher is generally better."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Accuracy | Overall correctness"}),(0,e.jsx)("br",{}),"The percentage of all flights classified correctly."]})]})]}),(0,e.jsxs)("p",{className:"pred-note",children:[(0,e.jsx)("strong",{children:"Business implication:"})," More reliable alerts can reduce unnecessary work, but missed delays may increase operational risks. Use the cost simulator to evaluate this trade-off."]})]}),(0,e.jsxs)("section",{className:"pred-kpi-grid",children:[(0,e.jsx)(v,{label:"Eligible Test Flights",value:y(r?.sample_size),caption:`Actual late rate: ${p(r?.actual_late_rate)}`}),(0,e.jsx)(v,{label:"Model B Precision",value:p(r?.precision_b),caption:`${z(r?.precision_delta)} versus Model A`}),(0,e.jsx)(v,{label:"Model B F1-score",value:p(r?.f1_b),caption:`${z(r?.f1_delta)} versus Model A`}),(0,e.jsx)(v,{label:"False Alert Reduction",value:p(u?.false_alert_reduction),caption:`${y(u?.false_alerts_avoided)} fewer false alerts`,color:"#0f766e"})]}),(0,e.jsx)("h2",{className:"pred-section-title",children:"01 | Overall Model Performance"}),(0,e.jsxs)("div",{className:"pred-grid",children:[(0,e.jsx)(d,{title:"Classification Metrics",subtitle:"Precision, recall, F1-score and accuracy.",children:(0,e.jsx)(M,{data:X,order:["Precision","Recall","F1-score","Accuracy"]})}),(0,e.jsxs)(d,{title:"Performance Trade-offs",subtitle:"Model B compared with the fixed-threshold baseline.",children:[(0,e.jsx)("div",{className:"pred-table-wrap",children:(0,e.jsxs)("table",{className:"pred-table",children:[(0,e.jsx)("thead",{children:(0,e.jsxs)("tr",{children:[(0,e.jsx)("th",{children:"Metric"}),(0,e.jsx)("th",{children:"Model A"}),(0,e.jsx)("th",{children:"Model B"}),(0,e.jsx)("th",{children:"Change"})]})}),(0,e.jsx)("tbody",{children:[["Precision","precision"],["Recall","recall"],["F1-score","f1"],["Accuracy","accuracy"]].map(([f,g])=>(0,e.jsxs)("tr",{children:[(0,e.jsx)("td",{children:f}),(0,e.jsx)("td",{children:p(r?.[`${g}_a`])}),(0,e.jsx)("td",{children:p(r?.[`${g}_b`])}),(0,e.jsx)("td",{children:(0,e.jsx)(W,{value:r?.[`${g}_delta`]})})]},g))})]})}),(0,e.jsx)("p",{className:"pred-note",children:"Higher precision means more reliable alerts. Higher recall means fewer missed late arrivals. F1 balances both metrics."})]})]}),(0,e.jsxs)("div",{className:"pred-grid",children:[(0,e.jsx)(d,{title:"Model A | Confusion Matrix",subtitle:"Fixed departure-delay threshold of 15 minutes.",children:(0,e.jsx)(K,{data:n,model:"a"})}),(0,e.jsx)(d,{title:"Model B | Confusion Matrix",subtitle:"Distance-calibrated departure-delay thresholds.",children:(0,e.jsx)(K,{data:n,model:"b"})})]}),(0,e.jsx)("h2",{className:"pred-section-title",children:"02 | Segment Performance"}),(0,e.jsxs)("div",{className:"pred-grid",children:[(0,e.jsx)(d,{title:"F1-score by Distance",subtitle:"Comparison across short, medium and long flights.",children:(0,e.jsx)(M,{data:D(c,"prediction_segment","f1"),order:["Short","Medium","Long"]})}),(0,e.jsx)(d,{title:"Recall by Distance",subtitle:"Late-arrival detection across distance segments.",children:(0,e.jsx)(M,{data:D(c,"prediction_segment","recall"),order:["Short","Medium","Long"]})})]}),(0,e.jsx)(d,{title:"Distance Segment Details",children:(0,e.jsx)(S,{rows:c,label:"Distance",labelField:"prediction_segment"})}),(0,e.jsx)(d,{title:"Top 10 Airlines by Model B F1-score",subtitle:"Ranked within the selected test population.",children:(0,e.jsx)(M,{horizontal:!0,data:D(x.slice(0,10),"airline_name","f1"),order:x.slice(0,10).map(f=>f.airline_name)})}),(0,e.jsx)(d,{title:"Airline Performance Details",children:(0,e.jsx)(S,{rows:x,label:"Airline",labelField:"airline_name"})}),(0,e.jsx)(d,{title:"Origin Airport Performance",subtitle:"Airports with at least 1,000 eligible flights.",children:(0,e.jsx)(S,{rows:F,label:"Airport",labelField:"Origin"})}),(0,e.jsx)("h2",{className:"pred-section-title",children:"03 | Operational Decision Support"}),(0,e.jsxs)("section",{className:"pred-kpi-grid",children:[(0,e.jsx)(v,{label:"Alerts Avoided",value:y(u?.alerts_avoided),caption:"Model A alerts minus Model B alerts",color:"#0f766e"}),(0,e.jsx)(v,{label:"Alert Workload Reduction",value:p(u?.workload_reduction),caption:"Assuming equal handling effort per alert",color:"#0f766e"}),(0,e.jsx)(v,{label:"Additional Missed Flights",value:y(u?.additional_missed_flights),caption:"Additional false negatives under Model B",color:"#ea580c"}),(0,e.jsx)(v,{label:"Break-even Cost Ratio",value:b(u?.break_even_cost_ratio)?`${Number(u.break_even_cost_ratio).toFixed(3)}x`:"\u2014",caption:"Missed-arrival cost / false-alert cost"})]}),(0,e.jsx)(oe,{confusion:n,impact:u}),(0,e.jsx)("h2",{className:"pred-section-title",children:"04 | Methodology and Limitations"}),(0,e.jsxs)("div",{className:"pred-grid",children:[(0,e.jsx)(d,{title:"Model Development",children:(0,e.jsxs)("div",{className:"pred-note",children:[(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Training:"})," January-April 2024."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Validation:"})," May 2024."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Holdout testing:"})," June 2024."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Target:"})," Arrival delay of at least 15 minutes."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Model A:"})," Fixed 15-minute departure-delay threshold."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Model B:"})," Distance-calibrated thresholds."]}),(0,e.jsxs)("table",{className:"pred-table",children:[(0,e.jsx)("thead",{children:(0,e.jsxs)("tr",{children:[(0,e.jsx)("th",{children:"Segment"}),(0,e.jsx)("th",{children:"Distance"}),(0,e.jsx)("th",{children:"Threshold"})]})}),(0,e.jsxs)("tbody",{children:[(0,e.jsxs)("tr",{children:[(0,e.jsx)("td",{children:"Short"}),(0,e.jsx)("td",{children:"Under 500 mi"}),(0,e.jsx)("td",{children:"18 min"})]}),(0,e.jsxs)("tr",{children:[(0,e.jsx)("td",{children:"Medium"}),(0,e.jsx)("td",{children:"500-1,499 mi"}),(0,e.jsx)("td",{children:"19 min"})]}),(0,e.jsxs)("tr",{children:[(0,e.jsx)("td",{children:"Long"}),(0,e.jsx)("td",{children:"1,500+ mi"}),(0,e.jsx)("td",{children:"21 min"})]})]})]})]})}),(0,e.jsx)(d,{title:"Interpretation and Limitations",children:(0,e.jsxs)("div",{className:"pred-note",children:[(0,e.jsx)("p",{children:"Both models are evaluated on the same completed flights with valid departure delay, arrival delay and distance."}),(0,e.jsx)("p",{children:"These are rule-based classifiers, not trained machine-learning algorithms. Departure delay must already be available when an alert is generated."}),(0,e.jsx)("p",{children:"Cancelled and diverted flights are excluded. Findings may not generalise beyond the June holdout period or to future operating conditions."}),(0,e.jsx)("p",{children:"Model B should not be preferred solely because its precision or F1-score is higher. Missed late arrivals and operational error costs must also be considered."}),(0,e.jsx)("p",{children:"Financial scenarios use hypothetical unit costs, not observed airline expenditure."})]})})]}),(0,e.jsx)("footer",{className:"pred-subtitle",style:{padding:"12px 0 24px"},children:"US Domestic Flight Analytics | Predictive Evaluation | January-June 2024"})]})]})}V(I);
