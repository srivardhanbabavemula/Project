"use strict";
const details = {"title":"Dash and Power BI source collections","description":"Run two fixed fixtures through the executable browser example.","stages":["Dataset","selected dashboard runtime","charts and filters"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Select a single permission-cleared example for a hosted demo."};
const workflow = function dashboard(variant) {
    const entries=[{team:"North",orders:43,revenue:870},{team:"South",orders:64,revenue:1260},
      {team:"North",orders:22,revenue:410}];
    const filter=variant?"South":"North";
    const rows=entries.filter(row=>row.team===filter);
    return {filter,orders:rows.reduce((n,row)=>n+row.orders,0),revenue:rows.reduce((n,row)=>n+row.revenue,0)};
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
