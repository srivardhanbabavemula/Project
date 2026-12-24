"use strict";
const details = {"title":"Forecasting and data-analysis source collections","description":"Run two fixed fixtures through the executable browser example.","stages":["Time series","preprocessing and model fit","forecast"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Select a concrete forecast example and a licensed or synthetic dataset for hosting."};
const workflow = function forecasting(variant) {
    const observations=variant?[70,72,75,81,91,112]:[70,72,74,76,75,78];
    const recent=observations.slice(-3);
    const prediction=+(recent.reduce((sum,n)=>sum+n,0)/recent.length).toFixed(2);
    return {observations,window:3,method:"Moving average",nextEstimate:prediction};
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
