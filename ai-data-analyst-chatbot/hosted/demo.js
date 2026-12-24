"use strict";
const details = {"title":"Vendored PandasAI framework","description":"Run two fixed fixtures through the executable browser example.","stages":["User question and table","PandasAI planning and execution","analysis result"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. A public demo needs a sandbox and restricted data/model access."};
const workflow = function dataAssistant(variant) {
    const rows=[{team:"Sales",count:5},{team:"Ops",count:3},{team:"Sales",count:8}];
    const question=variant?"How many Sales records?":"How many records total?";
    const chosen=variant?rows.filter(row=>row.team==="Sales"):rows;
    return {question,matchedRows:chosen.length,count:chosen.reduce((sum,row)=>sum+row.count,0)};
  };
document.title = details.title;
const element = id => document.getElementById(id);
for (const id of ["title","description","scope"]) element(id).textContent = details[id];
for (const stage of details.stages) {
  const item = document.createElement("li");
  item.textContent = stage;
  element("flow").append(item);
}
element("code").textContent = workflow.toString();
const buttons = Array.from(document.querySelectorAll("[data-variant]"));
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const choice of buttons) choice.setAttribute("aria-pressed", String(choice === button));
    element("result").textContent = JSON.stringify(workflow(Number(button.dataset.variant)), null, 2);
  });
}
