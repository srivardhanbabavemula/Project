"use strict";
const details = {"title":"Confluent examples, Kafka Streams and Kafka tutorials","description":"Run two fixed fixtures through the executable browser example.","stages":["Source events","Kafka","selected stream topology","sink"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. Choose a concrete topology and host its broker and worker."};
const workflow = function eventTime(variant) {
    const events=[{t:0,n:2},{t:12,n:7},{t:36,n:5},{t:variant?1:42,n:3}];
    const totals={}, late=[];
    let watermark=-Infinity;
    for(const event of events) {
      if(event.t<watermark){late.push(event);continue;}
      watermark=Math.max(watermark,event.t-15);
      const bucket=Math.floor(event.t/30)*30;
      totals[bucket]=(totals[bucket]??0)+event.n;
    }
    return {windowSeconds:30,watermark,totals,lateEvents:late.length};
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
