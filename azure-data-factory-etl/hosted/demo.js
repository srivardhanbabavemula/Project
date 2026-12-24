"use strict";
const details = {"title":"Azure Data Factory core samples","description":"Run two fixed fixtures through the executable browser example.","stages":["Linked source","Data Factory pipeline","destination"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Live execution needs an authorized Azure account and scoped linked services."};
const workflow = function azureEtl(variant) {
    const csv=variant?["A,9","B,oops","C,11"]:["A,9","B,13","C,11"];
    const rows=csv.map(line=>line.split(",")).map(([id,value])=>({id,value:Number(value)}));
    const valid=rows.filter(row=>Number.isFinite(row.value));
    return {extracted:rows.length,rejected:rows.length-valid.length,loaded:valid};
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
