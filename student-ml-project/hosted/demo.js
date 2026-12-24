"use strict";
const details = {"title":"Scikit-learn source collection","description":"Run two fixed fixtures through the executable browser example.","stages":["Dataset","train/test split","estimator","evaluation"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Choose one concrete estimator workflow to demonstrate as a browser app."};
const workflow = function student(variant) {
    const columns=["practiceHours","assignmentsCompleted"];
    const examples=[{x:[1,2],label:"Build foundation"},{x:[2,3],label:"Build foundation"},
      {x:[7,8],label:"Practice next topic"},{x:[8,9],label:"Practice next topic"}];
    const input=variant?[7,9]:[1,3];
    const nearest=examples.map(row=>({...row,distance:row.x.reduce((n,v,i)=>n+(v-input[i])**2,0)}))
      .sort((a,b)=>a.distance-b.distance)[0];
    return {columns,input,method:"Nearest synthetic example",suggestion:nearest.label,distanceSquared:nearest.distance};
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
