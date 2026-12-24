"use strict";
const details = {"title":"Containerized fraud scoring and dashboard","description":"Run two fixed fixtures through the executable browser example.","stages":["Event/API input","feature store","scoring API","dashboard"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. The complete stack needs its database and supporting services. Use only synthetic transaction data for a public demo."};
const workflow = function fraudStream(variant) {
    const events=[{id:"evt-a",cents:variant?180000:2400,distance:variant?970:12},
      {id:"evt-b",cents:-8,distance:10}];
    const scored=events.filter(event=>event.cents>0).map(event=>({...event,
      riskScore:+Math.min(1,event.cents/250000+event.distance/3000).toFixed(3)}));
    return {scored,rejected:events.length-scored.length,alertCount:scored.filter(row=>row.riskScore>.7).length};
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
