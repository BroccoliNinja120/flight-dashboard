globalThis.process||={env:{},platform:'browser',versions:{},argv:[],cwd:()=>'/'};
import{b as I,c as ae,e as P,g as O,k as G,l as H}from"./chunk-QK36LCDQ.js";var Q=I(ae());var e=I(P()),z="#94a3b8",R="#2563eb",y=a=>a!=null&&Number.isFinite(Number(a)),i=(a,o=0)=>y(a)?Number(a).toFixed(o):"\u2014",C=a=>y(a)?`${(Number(a)*100).toFixed(2)}%`:"\u2014",ie=`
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
`,k=[["Numerical accuracy","avg_numerical_accuracy","numerical_accuracy"],["Metric selection","avg_metric_selection","metric_selection"],["Query validity","avg_query_validity","query_validity"],["Business interpretation","avg_business_interpretation","business_interpretation"],["Clarity and transparency","avg_clarity_transparency","clarity_transparency"]];function s({title:a,subtitle:o,children:n}){return(0,e.jsxs)("section",{className:"ai-card",children:[(0,e.jsx)("h2",{children:a}),o&&(0,e.jsx)("div",{className:"ai-subtitle",children:o}),(0,e.jsx)("div",{style:{marginTop:16},children:n})]})}function M({label:a,value:o,caption:n,color:l=R}){return(0,e.jsxs)("div",{className:"ai-kpi",style:{borderTopColor:l},children:[(0,e.jsx)("div",{className:"ai-kpi-label",children:a}),(0,e.jsx)("div",{className:"ai-kpi-value",children:o}),(0,e.jsx)("div",{className:"ai-kpi-caption",children:n})]})}function h({data:a,max:o,title:n="Score",horizontal:l=!1,order:g,height:x=260}){let w={field:"category",type:"nominal",title:null,sort:g||null,axis:{labelAngle:0,labelLimit:200}},_={field:"value",type:"quantitative",title:n,scale:o?{domain:[0,o]}:{zero:!0}},f={height:x,mark:{type:"bar",cornerRadiusEnd:3},encoding:{...l?{y:w,yOffset:{field:"model"},x:_}:{x:w,xOffset:{field:"model"},y:_},color:{field:"model",type:"nominal",scale:{domain:["Model A","Model B"],range:[z,R]},legend:{orient:"top",title:null}},tooltip:[{field:"category",title:"Category"},{field:"model",title:"Model"},{field:"value",title:n,format:".2f"}]},config:{view:{stroke:null},axis:{gridColor:"#e2e8f0",labelColor:"#475569"}}};return a.length?(0,e.jsx)(G,{spec:f,data:a}):(0,e.jsx)("div",{className:"ai-empty",children:"No evaluation records."})}function A({columns:a,rows:o}){return(0,e.jsxs)("div",{className:"ai-table-wrap",children:[(0,e.jsxs)("table",{className:"ai-table",children:[(0,e.jsx)("thead",{children:(0,e.jsx)("tr",{children:a.map(([n,l])=>(0,e.jsx)("th",{children:l},n))})}),(0,e.jsx)("tbody",{children:o.map((n,l)=>(0,e.jsx)("tr",{children:a.map(([g])=>(0,e.jsx)("td",{children:n[g]??"\u2014"},g))},l))})]}),!o.length&&(0,e.jsx)("div",{className:"ai-empty",children:"No matching records."})]})}function U({row:a,model:o}){return(0,e.jsxs)("div",{className:"ai-evidence",style:{borderTopColor:o==="Model A"?z:R},children:[(0,e.jsx)("h3",{children:o}),(0,e.jsxs)("div",{className:"ai-evidence-score",children:[i(a?.score_sum),"/10"]}),(0,e.jsxs)("p",{className:"ai-subtitle",children:["Attempts: ",i(a?.total_attempts)," | ","Failed: ",i(a?.total_failures)," | ","Status: ",a?.execution_status||"\u2014"]}),(0,e.jsx)(A,{columns:[["criterion","Criterion"],["score","Score / 2"]],rows:k.map(([l,g,x])=>({criterion:l,score:i(a?.[x])}))}),(0,e.jsx)("h4",{children:"Evaluation evidence"}),(0,e.jsx)("p",{className:"ai-note",children:a?.evaluation_notes||"No evidence available."})]})}function T({givens:a}){let[o,n]=(0,Q.useState)(""),[l,g]=(0,Q.useState)("All"),{rows:x,loading:w,error:_}=O({query:"ai_model_evaluation",givens:a}),f=x?.[0],b=f?.model_summary||[],S=f?.criteria_comparison||[],J=f?.score_by_part||[],q=f?.question_comparison||[],N=f?.question_evidence||[],c=b.find(t=>t.model_name==="Model A"),m=b.find(t=>t.model_name==="Model B"),F=c&&m?(Number(m.score_rate)-Number(c.score_rate))*100:null,$=c&&m&&Number(c.total_attempts)>0?(1-Number(m.total_attempts)/Number(c.total_attempts))*100:null,K=b.map(t=>({category:"Total score",model:t.model_name,value:Number(t.score_sum)})),V=J.map(t=>({category:t.question_part,model:t.model_name,value:Number(t.score_sum)})),W=S.flatMap(t=>k.map(([r,d])=>({category:r,model:t.model_name,value:Number(t[d])}))),j=b.flatMap(t=>[{category:"Query attempts",model:t.model_name,value:Number(t.total_attempts)},{category:"Failed attempts",model:t.model_name,value:Number(t.total_failures)}]),X=[...new Set(N.map(t=>t.question_part))].sort(),Y=N.filter(t=>l==="All"||t.question_part===l),u=[...new Set(Y.map(t=>t.question_id))].sort(),B=u.includes(o)?o:u[0],D=N.find(t=>t.question_id===B&&t.model_name==="Model A"),L=N.find(t=>t.question_id===B&&t.model_name==="Model B"),Z=q.filter(t=>u.includes(t.question_id)).map(t=>({category:t.question_id,model:t.model_name,value:Number(t.score_sum)})),ee=q.filter(t=>u.includes(t.question_id)).map(t=>({category:t.question_id,model:t.model_name,value:Number(t.total_attempts)})),te=u.map(t=>{let r=q.find(p=>p.question_id===t&&p.model_name==="Model A"),d=q.find(p=>p.question_id===t&&p.model_name==="Model B"),v=r&&d?Number(d.score_sum)-Number(r.score_sum):null;return{id:t,scoreA:i(r?.score_sum),scoreB:i(d?.score_sum),gain:y(v)?(0,e.jsxs)("span",{className:v>=0?"ai-positive":"ai-negative",children:[v>0?"+":"",v]}):"\u2014",attemptsA:i(r?.total_attempts),attemptsB:i(d?.total_attempts),failuresA:i(r?.total_failures),failuresB:i(d?.total_failures)}});return(0,e.jsxs)("div",{className:"ai-page",children:[(0,e.jsx)("style",{children:ie}),(0,e.jsxs)("div",{className:"ai-container",children:[(0,e.jsxs)("header",{className:"ai-header",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h1",{children:"AI Semantic Model Evaluation"}),(0,e.jsx)("div",{className:"ai-subtitle",children:"Baseline versus improved semantic model | US Domestic Flight Analytics"})]}),(0,e.jsxs)("div",{className:"ai-badge",children:[i(c?.question_count)," Questions | A/B Evaluation"]})]}),w&&(0,e.jsx)("p",{className:"ai-subtitle",children:"Loading evaluation..."}),_&&(0,e.jsx)("div",{className:"ai-error",children:String(_)}),(0,e.jsxs)("section",{className:"ai-kpi-grid",children:[(0,e.jsx)(M,{label:"Baseline Score",value:c?`${c.score_sum}/${c.maximum_score}`:"\u2014",caption:`Model A | ${C(c?.score_rate)}`,color:z}),(0,e.jsx)(M,{label:"Improved Score",value:m?`${m.score_sum}/${m.maximum_score}`:"\u2014",caption:`Model B | ${C(m?.score_rate)}`}),(0,e.jsx)(M,{label:"Score Improvement",value:y(F)?`${i(F,2)} pp`:"\u2014",caption:"Change in evaluation score rate",color:"#0f766e"}),(0,e.jsx)(M,{label:"Query Attempt Reduction",value:y($)?`${i($,2)}%`:"\u2014",caption:c&&m?`${c.total_attempts-m.total_attempts} fewer attempts`:"\u2014",color:"#0f766e"})]}),(0,e.jsx)("h2",{className:"ai-section",children:"01 | Overall Evaluation"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Total Evaluation Score",subtitle:"Five scoring criteria per question.",children:(0,e.jsx)(h,{data:K,max:Math.max(1,...b.map(t=>Number(t.maximum_score))),title:"Total points"})}),(0,e.jsx)(s,{title:"Score by Evaluation Part",subtitle:"Core analytics versus semantic reasoning.",children:(0,e.jsx)(h,{data:V,title:"Total points",order:["Part 1","Part 2"]})})]}),(0,e.jsx)(s,{title:"Model Summary",children:(0,e.jsx)(A,{columns:[["model","Model"],["questions","Questions"],["score","Score"],["rate","Score Rate"],["avg","Avg. Score"],["success","Completion"],["attempts","Attempts"],["failed","Failed"],["avgAttempts","Attempts / Question"]],rows:b.map(t=>({model:t.model_name,questions:i(t.question_count),score:`${t.score_sum}/${t.maximum_score}`,rate:C(t.score_rate),avg:i(t.average_score,2),success:C(t.success_rate),attempts:i(t.total_attempts),failed:i(t.total_failures),avgAttempts:i(t.average_attempts,2)}))})}),(0,e.jsx)("h2",{className:"ai-section",children:"02 | Quality and Query Efficiency"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Evaluation Criteria",subtitle:"Average score per criterion, from 0 to 2.",children:(0,e.jsx)(h,{data:W,max:2,horizontal:!0,height:300,title:"Average score",order:k.map(t=>t[0])})}),(0,e.jsx)(s,{title:"Query Execution Efficiency",subtitle:"Total attempts and unsuccessful query attempts.",children:(0,e.jsx)(h,{data:j,title:"Attempts",order:["Query attempts","Failed attempts"],height:300})})]}),(0,e.jsx)(s,{title:"Criteria-Level Comparison",children:(0,e.jsx)(A,{columns:[["criterion","Criterion"],["a","Model A"],["b","Model B"],["change","Improvement"]],rows:k.map(([t,r])=>{let d=S.find(E=>E.model_name==="Model A"),v=S.find(E=>E.model_name==="Model B"),p=d&&v?Number(v[r])-Number(d[r]):null;return{criterion:t,a:i(d?.[r],2),b:i(v?.[r],2),change:(0,e.jsxs)("span",{className:p>=0?"ai-positive":"ai-negative",children:[y(p)&&p>0?"+":"",i(p,2)]})}})})}),(0,e.jsx)("h2",{className:"ai-section",children:"03 | Question-Level Analysis"}),(0,e.jsx)(s,{title:"Evaluation Part",subtitle:"This selection applies to the question-level section.",children:(0,e.jsxs)("select",{className:"ai-select",value:l,onChange:t=>g(t.target.value),children:[(0,e.jsx)("option",{value:"All",children:"All evaluation questions"}),X.map(t=>(0,e.jsx)("option",{value:t,children:t},t))]})}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Score by Question",subtitle:"Maximum of 10 points per question.",children:(0,e.jsx)(h,{data:Z,max:10,horizontal:!0,height:420,order:u,title:"Score"})}),(0,e.jsx)(s,{title:"Query Attempts by Question",subtitle:"Number of query attempts required to answer.",children:(0,e.jsx)(h,{data:ee,horizontal:!0,height:420,order:u,title:"Attempts"})})]}),(0,e.jsx)(s,{title:"Question-Level Comparison",children:(0,e.jsx)(A,{columns:[["id","Question"],["scoreA","Score A"],["scoreB","Score B"],["gain","Score Gain"],["attemptsA","Attempts A"],["attemptsB","Attempts B"],["failuresA","Failures A"],["failuresB","Failures B"]],rows:te})}),(0,e.jsxs)(s,{title:"Interactive Evaluation Evidence",subtitle:"Inspect the scoring rationale for each question.",children:[(0,e.jsx)("select",{className:"ai-select",value:B||"",onChange:t=>n(t.target.value),children:u.map(t=>{let r=N.find(d=>d.question_id===t);return(0,e.jsxs)("option",{value:t,children:[t," | ",r?.question]},t)})}),(0,e.jsx)("h3",{style:{fontSize:16,lineHeight:1.6},children:D?.question||L?.question||"No question selected"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(U,{row:D,model:"Model A"}),(0,e.jsx)(U,{row:L,model:"Model B"})]})]}),(0,e.jsx)("h2",{className:"ai-section",children:"04 | Semantic Model Improvements"}),(0,e.jsx)(s,{title:"What Changed in Model B",subtitle:"Changes designed to improve AI discoverability and analytical reliability.",children:(0,e.jsx)(A,{columns:[["area","Improvement Area"],["before","Baseline Model"],["after","Improved Model"],["impact","Expected Benefit"]],rows:[{area:"Metric definitions",before:"Legacy delay measures",after:"Explicit >15 and >=15 minute measures",impact:"Consistent interpretation"},{area:"Denominator governance",before:"Ambiguous flight populations",after:"Scheduled, operated and recorded populations",impact:"Transparent rate calculations"},{area:"Data types",before:"Delay causes stored as text",after:"Safely converted numeric fields",impact:"Fewer query failures"},{area:"Business dimensions",before:"Raw airline and cancellation codes",after:"Human-readable business labels",impact:"Clearer business interpretation"},{area:"Reusable views",before:"More ad-hoc calculations",after:"Governed analytical views",impact:"Reduced query effort"},{area:"AI discoverability",before:"Limited semantic guidance",after:"Descriptions, agent guidance and exports",impact:"Improved model navigation"}]})}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Business Implications",children:(0,e.jsxs)("div",{className:"ai-note",children:[(0,e.jsx)("p",{children:"Governed metrics reduce the risk of inconsistent answers when analysts or AI agents interpret flight performance."}),(0,e.jsx)("p",{children:"Reusable views and safe data conversions can reduce repeated query attempts and simplify analytical workflows."}),(0,e.jsx)("p",{children:"Human-readable dimensions make analytical findings easier for operational stakeholders to interpret."})]})}),(0,e.jsx)(s,{title:"Recommendation",children:(0,e.jsxs)("div",{className:"ai-note",children:[(0,e.jsx)("p",{children:"Use the improved semantic model as the preferred analytical interface for the evaluated flight dataset."}),(0,e.jsx)("p",{children:"Retain legacy metric definitions where required for backwards compatibility, while documenting their differences from governed metrics."}),(0,e.jsx)("p",{children:"Continue testing with unseen questions and independent human review before relying on AI-generated answers for production decisions."})]})})]}),(0,e.jsx)("h2",{className:"ai-section",children:"05 | Methodology and Limitations"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Evaluation Methodology",children:(0,e.jsxs)("div",{className:"ai-note",children:[(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Model A:"})," Original baseline semantic model."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Model B:"})," Improved semantic model."]}),(0,e.jsx)("p",{children:"Both models were evaluated against the same flight dataset and question set."}),(0,e.jsx)("p",{children:"Each answer was scored using five criteria, with up to two points per criterion and ten points per question."}),(0,e.jsx)("p",{children:"Query attempts and failed attempts were recorded separately from answer quality."})]})}),(0,e.jsx)(s,{title:"Evaluation Limitations",children:(0,e.jsxs)("div",{className:"ai-note",children:[(0,e.jsx)("p",{children:"Results are based on a limited question set and recorded AI-evaluator scores, not independent human-validated ground truth."}),(0,e.jsx)("p",{children:"A perfect score on this benchmark does not guarantee accuracy on unseen analytical questions."}),(0,e.jsx)("p",{children:"Query attempts measure execution effort, not actual labour costs or production latency."}),(0,e.jsx)("p",{children:"This semantic model evaluation is distinct from the arrival-delay predictive model comparison."})]})})]}),(0,e.jsx)("footer",{className:"ai-subtitle",style:{padding:"12px 0 24px"},children:"US Domestic Flight Analytics | AI Semantic Evaluation | January-June 2024"})]})]})}H(T);
