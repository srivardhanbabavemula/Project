"use strict";
const details = {"title":"Airflow examples and pipeline definitions","description":"Run two fixed fixtures through the executable browser example.","stages":["DAG definitions","Airflow scheduler","pipeline tasks"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Scheduled hosting needs an Airflow environment and scoped connection settings."};
const workflow = function airflow(variant) {
    const tasks=[["extract",[]],["transform",["extract"]],["validate",["transform"]],["load",["validate"]]];
    const state={};
    for(const [task,depends] of tasks) {
      state[task]=depends.some(name=>state[name]!=="success")?"upstream_failed":
        task==="validate"&&variant?"failed":"success";
    }
    return {tasks:state,loaded:state.load==="success"};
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
