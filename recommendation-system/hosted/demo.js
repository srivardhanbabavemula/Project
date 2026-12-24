"use strict";
const details = {"title":"Implicit and Surprise recommender source collections","description":"Run two fixed fixtures through the executable browser example.","stages":["Interactions","recommender fit","candidate ranking"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Use a bounded example and a reviewed fixture for portfolio hosting."};
const workflow = function recommend(variant) {
    const history=variant?["analytics","finance"]:["python","data"];
    const items={warehouse:["analytics","data"],notebooks:["python","data"],
      budgeting:["finance","analytics"]};
    const rank=Object.entries(items).map(([item,tags])=>({item,score:tags.filter(tag=>history.includes(tag)).length}))
      .sort((a,b)=>b.score-a.score||a.item.localeCompare(b.item));
    return {history,method:"Tag overlap",rank};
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
