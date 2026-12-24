"use strict";
const details = {"title":"FastAPI software engineering assistant","description":"Run two fixed fixtures through the executable browser example.","stages":["API and authentication","agent workflow","data store and configured model provider"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. A public demo requires scoped model credentials and restricted agent tools."};
const workflow = function engineeringAssistant(variant) {
    const task=variant?"Investigate a failed unit test":"Add pagination to the listing";
    const steps=variant?["Read failure output","Reproduce with the targeted test","Propose a minimal fix","Rerun the tests"]:
      ["Inspect endpoint contract","Add bounded cursor input","Implement stable ordering","Verify backward compatibility"];
    return {task,steps,phase:"Review required",toolsExecuted:0};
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
