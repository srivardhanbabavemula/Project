"use strict";
const details = {"title":"Kafka Streams examples and Docker dependencies","description":"Run two fixed fixtures through the executable browser example.","stages":["Producer","Kafka input topic","stream processor","output topic"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Continuous operation requires a broker and worker host."};
const workflow = function kafka(variant) {
    const events=[{id:1,key:"east",n:5},{id:2,key:"west",n:4},{id:3,key:"east",n:3}];
    if(variant)events.push({...events[0]},{id:4,key:"east",n:8});
    const seen=new Set(), totals={};
    for(const event of events) {
      if(seen.has(event.id))continue;
      seen.add(event.id);
      totals[event.key]=(totals[event.key]??0)+event.n;
    }
    return {delivered:events.length,duplicates:events.length-seen.size,totals};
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
