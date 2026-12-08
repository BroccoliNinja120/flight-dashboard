globalThis.process||={env:{},platform:'browser',versions:{},argv:[],cwd:()=>'/'};
import{b as Q,c as te,e as P,g as O,k as U,l as G}from"./chunk-QK36LCDQ.js";var R=Q(te());var e=Q(P()),T="#2563eb",F="#eab308",y=t=>t!=null&&Number.isFinite(Number(t)),i=(t,o=0)=>y(t)?Number(t).toFixed(o):"\u2014",C=t=>y(t)?`${(Number(t)*100).toFixed(2)}%`:"\u2014",ie=`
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
`,k=[["Numerical accuracy","avg_numerical_accuracy","numerical_accuracy"],["Metric selection","avg_metric_selection","metric_selection"],["Query validity","avg_query_validity","query_validity"],["Business interpretation","avg_business_interpretation","business_interpretation"],["Clarity and transparency","avg_clarity_transparency","clarity_transparency"]];function s({title:t,subtitle:o,children:r}){return(0,e.jsxs)("section",{className:"ai-card",children:[(0,e.jsx)("h2",{children:t}),o&&(0,e.jsx)("div",{className:"ai-subtitle",children:o}),(0,e.jsx)("div",{style:{marginTop:16},children:r})]})}function M({label:t,value:o,caption:r,color:l=F}){return(0,e.jsxs)("div",{className:"ai-kpi",style:{borderTopColor:l},children:[(0,e.jsx)("div",{className:"ai-kpi-label",children:t}),(0,e.jsx)("div",{className:"ai-kpi-value",children:o}),(0,e.jsx)("div",{className:"ai-kpi-caption",children:r})]})}function b({data:t,max:o,title:r="Score",horizontal:l=!1,order:g,height:x=260}){let A={field:"category",type:"nominal",title:null,sort:g||null,axis:{labelAngle:0,labelLimit:200}},_={field:"value",type:"quantitative",title:r,scale:o?{domain:[0,o]}:{zero:!0}},f={height:x,mark:{type:"bar",cornerRadiusEnd:3},encoding:{...l?{y:A,yOffset:{field:"model"},x:_}:{x:A,xOffset:{field:"model"},y:_},color:{field:"model",type:"nominal",scale:{domain:["Model A","Model B"],range:[T,F]},legend:{orient:"top",title:null}},tooltip:[{field:"category",title:"Category"},{field:"model",title:"Model"},{field:"value",title:r,format:".2f"}]},config:{view:{stroke:null},axis:{gridColor:"#e2e8f0",labelColor:"#475569"}}};return t.length?(0,e.jsx)(U,{spec:f,data:t}):(0,e.jsx)("div",{className:"ai-empty",children:"No evaluation records."})}function w({columns:t,rows:o}){return(0,e.jsxs)("div",{className:"ai-table-wrap",children:[(0,e.jsxs)("table",{className:"ai-table",children:[(0,e.jsx)("thead",{children:(0,e.jsx)("tr",{children:t.map(([r,l])=>(0,e.jsx)("th",{children:l},r))})}),(0,e.jsx)("tbody",{children:o.map((r,l)=>(0,e.jsx)("tr",{children:t.map(([g])=>(0,e.jsx)("td",{children:r[g]??"\u2014"},g))},l))})]}),!o.length&&(0,e.jsx)("div",{className:"ai-empty",children:"No matching records."})]})}function H({row:t,model:o}){let r=o==="Model A"?T:F;return(0,e.jsxs)("div",{className:"ai-evidence",style:{borderTopColor:r},children:[(0,e.jsx)("h3",{children:o}),(0,e.jsxs)("div",{className:"ai-evidence-score",children:[i(t?.score_sum),"/10"]}),(0,e.jsxs)("p",{className:"ai-subtitle",children:["Attempts: ",i(t?.total_attempts)," | ","Failed: ",i(t?.total_failures)," | ","Status: ",t?.execution_status||"\u2014"]}),(0,e.jsxs)("div",{className:"ai-answer",style:{borderLeftColor:r},children:[(0,e.jsx)("h4",{children:"Direct Answer"}),(0,e.jsx)("p",{children:t?.direct_answer||"No reconstructed answer available."})]}),(0,e.jsx)(w,{columns:[["criterion","Criterion"],["score","Score / 2"]],rows:k.map(([l,g,x])=>({criterion:l,score:i(t?.[x])}))}),(0,e.jsx)("h4",{children:"Evaluation evidence"}),(0,e.jsx)("p",{className:"ai-note",children:t?.evaluation_notes||"No evidence available."})]})}function D({givens:t}){let[o,r]=(0,R.useState)(""),[l,g]=(0,R.useState)("All"),{rows:x,loading:A,error:_}=O({query:"ai_model_evaluation",givens:t}),f=x?.[0],h=f?.model_summary||[],S=f?.criteria_comparison||[],W=f?.score_by_part||[],q=f?.question_comparison||[],N=f?.question_evidence||[],c=h.find(a=>a.model_name==="Model A"),m=h.find(a=>a.model_name==="Model B"),$=c&&m?(Number(m.score_rate)-Number(c.score_rate))*100:null,L=c&&m&&Number(c.total_attempts)>0?(1-Number(m.total_attempts)/Number(c.total_attempts))*100:null,J=h.map(a=>({category:"Total score",model:a.model_name,value:Number(a.score_sum)})),K=W.map(a=>({category:a.question_part,model:a.model_name,value:Number(a.score_sum)})),V=S.flatMap(a=>k.map(([n,d])=>({category:n,model:a.model_name,value:Number(a[d])}))),j=h.flatMap(a=>[{category:"Query attempts",model:a.model_name,value:Number(a.total_attempts)},{category:"Failed attempts",model:a.model_name,value:Number(a.total_failures)}]),X=[...new Set(N.map(a=>a.question_part))].sort(),Y=N.filter(a=>l==="All"||a.question_part===l),u=[...new Set(Y.map(a=>a.question_id))].sort(),B=u.includes(o)?o:u[0],I=N.find(a=>a.question_id===B&&a.model_name==="Model A"),E=N.find(a=>a.question_id===B&&a.model_name==="Model B"),Z=q.filter(a=>u.includes(a.question_id)).map(a=>({category:a.question_id,model:a.model_name,value:Number(a.score_sum)})),ee=q.filter(a=>u.includes(a.question_id)).map(a=>({category:a.question_id,model:a.model_name,value:Number(a.total_attempts)})),ae=u.map(a=>{let n=q.find(p=>p.question_id===a&&p.model_name==="Model A"),d=q.find(p=>p.question_id===a&&p.model_name==="Model B"),v=n&&d?Number(d.score_sum)-Number(n.score_sum):null;return{id:a,scoreA:i(n?.score_sum),scoreB:i(d?.score_sum),gain:y(v)?(0,e.jsxs)("span",{className:v>=0?"ai-positive":"ai-negative",children:[v>0?"+":"",v]}):"\u2014",attemptsA:i(n?.total_attempts),attemptsB:i(d?.total_attempts),failuresA:i(n?.total_failures),failuresB:i(d?.total_failures)}});return(0,e.jsxs)("div",{className:"ai-page",children:[(0,e.jsx)("style",{children:ie}),(0,e.jsxs)("div",{className:"ai-container",children:[(0,e.jsxs)("header",{className:"ai-header",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("h1",{children:"AI Semantic Model Evaluation"}),(0,e.jsx)("div",{className:"ai-subtitle",children:"Baseline versus improved semantic model | US Domestic Flight Analytics"})]}),(0,e.jsxs)("div",{className:"ai-badge",children:[i(c?.question_count)," Questions | A/B Evaluation"]})]}),A&&(0,e.jsx)("p",{className:"ai-subtitle",children:"Loading evaluation..."}),_&&(0,e.jsx)("div",{className:"ai-error",children:String(_)}),(0,e.jsxs)("div",{className:"ai-card",children:[(0,e.jsx)("h2",{children:"Understanding the AI Evaluation"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsxs)("div",{children:[(0,e.jsx)("p",{children:(0,e.jsx)("strong",{children:"What is Malloy?"})}),(0,e.jsx)("p",{className:"ai-subtitle",children:"Malloy defines business metrics, data relationships and analytical rules in a consistent way. It helps the AI interpret data without repeatedly guessing how each metric should be calculated."})]}),(0,e.jsxs)("div",{children:[(0,e.jsx)("p",{children:(0,e.jsx)("strong",{children:"What does the evaluation score mean?"})}),(0,e.jsx)("p",{className:"ai-subtitle",children:"Each semantic model was evaluated using 12 questions. Each question has five criteria worth two points each, giving a maximum total score of 120."})]})]}),(0,e.jsxs)("p",{className:"ai-note",children:[(0,e.jsx)("strong",{children:"Key finding:"})," The improved semantic model increased the recorded score from 109/120 to 120/120 and reduced query attempts from 28 to 15. Both models achieved full numerical accuracy scores. The improvement reflects clearer metric selection, query construction and business interpretation, rather than improved calculation accuracy."]}),(0,e.jsx)("p",{className:"ai-subtitle",children:"Select a question below to compare the answers, evaluation criteria and query attempts for both models."})]}),(0,e.jsxs)("section",{className:"ai-kpi-grid",children:[(0,e.jsx)(M,{label:"Baseline Score",value:c?`${c.score_sum}/${c.maximum_score}`:"\u2014",caption:`Model A | ${C(c?.score_rate)}`,color:T}),(0,e.jsx)(M,{label:"Improved Score",value:m?`${m.score_sum}/${m.maximum_score}`:"\u2014",caption:`Model B | ${C(m?.score_rate)}`}),(0,e.jsx)(M,{label:"Score Improvement",value:y($)?`${i($,2)} pp`:"\u2014",caption:"Change in evaluation score rate",color:"#0f766e"}),(0,e.jsx)(M,{label:"Query Attempt Reduction",value:y(L)?`${i(L,2)}%`:"\u2014",caption:c&&m?`${c.total_attempts-m.total_attempts} fewer attempts`:"\u2014",color:"#0f766e"})]}),(0,e.jsx)("h2",{className:"ai-section",children:"01 | Overall Evaluation"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Total Evaluation Score",subtitle:"Five scoring criteria per question.",children:(0,e.jsx)(b,{data:J,max:Math.max(1,...h.map(a=>Number(a.maximum_score))),title:"Total points"})}),(0,e.jsx)(s,{title:"Score by Evaluation Part",subtitle:"Core analytics versus semantic reasoning.",children:(0,e.jsx)(b,{data:K,title:"Total points",order:["Part 1","Part 2"]})})]}),(0,e.jsx)(s,{title:"Model Summary",children:(0,e.jsx)(w,{columns:[["model","Model"],["questions","Questions"],["score","Score"],["rate","Score Rate"],["avg","Avg. Score"],["success","Completion"],["attempts","Attempts"],["failed","Failed"],["avgAttempts","Attempts / Question"]],rows:h.map(a=>({model:a.model_name,questions:i(a.question_count),score:`${a.score_sum}/${a.maximum_score}`,rate:C(a.score_rate),avg:i(a.average_score,2),success:C(a.success_rate),attempts:i(a.total_attempts),failed:i(a.total_failures),avgAttempts:i(a.average_attempts,2)}))})}),(0,e.jsx)("h2",{className:"ai-section",children:"02 | Quality and Query Efficiency"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Evaluation Criteria",subtitle:"Average score per criterion, from 0 to 2.",children:(0,e.jsx)(b,{data:V,max:2,horizontal:!0,height:300,title:"Average score",order:k.map(a=>a[0])})}),(0,e.jsx)(s,{title:"Query Execution Efficiency",subtitle:"Total attempts and unsuccessful query attempts.",children:(0,e.jsx)(b,{data:j,title:"Attempts",order:["Query attempts","Failed attempts"],height:300})})]}),(0,e.jsx)(s,{title:"Criteria-Level Comparison",children:(0,e.jsx)(w,{columns:[["criterion","Criterion"],["a","Model A"],["b","Model B"],["change","Improvement"]],rows:k.map(([a,n])=>{let d=S.find(z=>z.model_name==="Model A"),v=S.find(z=>z.model_name==="Model B"),p=d&&v?Number(v[n])-Number(d[n]):null;return{criterion:a,a:i(d?.[n],2),b:i(v?.[n],2),change:(0,e.jsxs)("span",{className:p>=0?"ai-positive":"ai-negative",children:[y(p)&&p>0?"+":"",i(p,2)]})}})})}),(0,e.jsx)("h2",{className:"ai-section",children:"03 | Question-Level Analysis"}),(0,e.jsx)(s,{title:"Evaluation Part",subtitle:"This selection applies to the question-level section.",children:(0,e.jsxs)("select",{className:"ai-select",value:l,onChange:a=>g(a.target.value),children:[(0,e.jsx)("option",{value:"All",children:"All evaluation questions"}),X.map(a=>(0,e.jsx)("option",{value:a,children:a},a))]})}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Score by Question",subtitle:"Maximum of 10 points per question.",children:(0,e.jsx)(b,{data:Z,max:10,horizontal:!0,height:420,order:u,title:"Score"})}),(0,e.jsx)(s,{title:"Query Attempts by Question",subtitle:"Number of query attempts required to answer.",children:(0,e.jsx)(b,{data:ee,horizontal:!0,height:420,order:u,title:"Attempts"})})]}),(0,e.jsx)(s,{title:"Question-Level Comparison",children:(0,e.jsx)(w,{columns:[["id","Question"],["scoreA","Score A"],["scoreB","Score B"],["gain","Score Gain"],["attemptsA","Attempts A"],["attemptsB","Attempts B"],["failuresA","Failures A"],["failuresB","Failures B"]],rows:ae})}),(0,e.jsxs)(s,{title:"Interactive Evaluation Evidence",subtitle:"Compare direct answers, scoring criteria, query evidence and model-specific insights.",children:[(0,e.jsx)("select",{className:"ai-select",value:B||"",onChange:a=>r(a.target.value),children:u.map(a=>{let n=N.find(d=>d.question_id===a);return(0,e.jsxs)("option",{value:a,children:[a," | ",n?.question]},a)})}),(0,e.jsx)("h3",{style:{fontSize:16,lineHeight:1.6},children:I?.question||E?.question||"No question selected"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(H,{row:I,model:"Model A"}),(0,e.jsx)(H,{row:E,model:"Model B"})]}),(0,e.jsxs)("div",{className:"ai-insight",children:[(0,e.jsx)("h4",{children:"Comparative Insight"}),(0,e.jsx)("p",{className:"ai-note",children:E?.comparative_insight||I?.comparative_insight||"No comparative insight available."})]}),(0,e.jsx)("p",{className:"ai-subtitle",style:{marginTop:12},children:"Direct answers are reconstructed from recorded evaluation evidence and are not verbatim AI response transcripts."})]}),(0,e.jsx)("h2",{className:"ai-section",children:"04 | Semantic Model Improvements"}),(0,e.jsx)(s,{title:"What Changed in Model B",subtitle:"Changes designed to improve AI discoverability and analytical reliability.",children:(0,e.jsx)(w,{columns:[["area","Improvement Area"],["before","Baseline Model"],["after","Improved Model"],["impact","Expected Benefit"]],rows:[{area:"Metric definitions",before:"Legacy delay measures",after:"Explicit >15 and >=15 minute measures",impact:"Consistent interpretation"},{area:"Denominator governance",before:"Ambiguous flight populations",after:"Scheduled, operated and recorded populations",impact:"Transparent rate calculations"},{area:"Data types",before:"Delay causes stored as text",after:"Safely converted numeric fields",impact:"Fewer query failures"},{area:"Business dimensions",before:"Raw airline and cancellation codes",after:"Human-readable business labels",impact:"Clearer business interpretation"},{area:"Reusable views",before:"More ad-hoc calculations",after:"Governed analytical views",impact:"Reduced query effort"},{area:"AI discoverability",before:"Limited semantic guidance",after:"Descriptions, agent guidance and exports",impact:"Improved model navigation"}]})}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Business Implications",children:(0,e.jsxs)("div",{className:"ai-note",children:[(0,e.jsx)("p",{children:"Governed metrics reduce the risk of inconsistent answers when analysts or AI agents interpret flight performance."}),(0,e.jsx)("p",{children:"Reusable views and safe data conversions can reduce repeated query attempts and simplify analytical workflows."}),(0,e.jsx)("p",{children:"Human-readable dimensions make analytical findings easier for operational stakeholders to interpret."})]})}),(0,e.jsx)(s,{title:"Recommendation",children:(0,e.jsxs)("div",{className:"ai-note",children:[(0,e.jsx)("p",{children:"Use the improved semantic model as the preferred analytical interface for the evaluated flight dataset."}),(0,e.jsx)("p",{children:"Retain legacy metric definitions where required for backwards compatibility, while documenting their differences from governed metrics."}),(0,e.jsx)("p",{children:"Continue testing with unseen questions and independent human review before relying on AI-generated answers for production decisions."})]})})]}),(0,e.jsx)("h2",{className:"ai-section",children:"05 | Methodology and Limitations"}),(0,e.jsxs)("div",{className:"ai-grid",children:[(0,e.jsx)(s,{title:"Evaluation Methodology",children:(0,e.jsxs)("div",{className:"ai-note",children:[(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Model A:"})," Original baseline semantic model."]}),(0,e.jsxs)("p",{children:[(0,e.jsx)("strong",{children:"Model B:"})," Improved semantic model."]}),(0,e.jsx)("p",{children:"Both models were evaluated against the same flight dataset and question set."}),(0,e.jsx)("p",{children:"Each answer was scored using five criteria, with up to two points per criterion and ten points per question."}),(0,e.jsx)("p",{children:"Query attempts and failed attempts were recorded separately from answer quality."})]})}),(0,e.jsx)(s,{title:"Evaluation Limitations",children:(0,e.jsxs)("div",{className:"ai-note",children:[(0,e.jsx)("p",{children:"Results are based on a limited question set and recorded AI-evaluator scores, not independent human-validated ground truth."}),(0,e.jsx)("p",{children:"Direct answers are reconstructed from recorded evidence rather than original response transcripts. Scores remain unchanged from the initial AI evaluation. A perfect score on this benchmark does not guarantee accuracy on unseen analytical questions."}),(0,e.jsx)("p",{children:"Query attempts measure execution effort, not actual labour costs or production latency."}),(0,e.jsx)("p",{children:"This semantic model evaluation is distinct from the arrival-delay predictive model comparison."})]})})]}),(0,e.jsx)("footer",{className:"ai-subtitle",style:{padding:"12px 0 24px"},children:"US Domestic Flight Analytics | AI Semantic Evaluation | January-June 2024"})]})]})}G(D);
