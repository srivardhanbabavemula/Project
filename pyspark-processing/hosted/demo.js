"use strict";
const details = {"title":"Spark examples and processing source collections","description":"Run two fixed fixtures through the executable browser example.","stages":["Input fixture","Spark transformations","materialized output"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Deploy a selected bounded example or use a dedicated Spark runtime for larger jobs."};
const workflow = function spark(variant) {
    const logs=[["north",120],["south",null],["north",85],["south",variant ? 98 : 44]];
    const filtered=logs.filter(([,ms])=>Number.isFinite(ms));
    const groups={};
    for(const [region,ms] of filtered)(groups[region]??=[]).push(ms);
    const means=Object.fromEntries(Object.entries(groups).map(([region,ms])=>
      [region,ms.reduce((sum,value)=>sum+value,0)/ms.length]));
    return {rowsIn:logs.length,rowsOut:filtered.length,meanLatencyMs:means};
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
