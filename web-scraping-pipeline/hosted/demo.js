"use strict";
const details = {"title":"Requests and Scrapy source collections","description":"Run two fixed fixtures through the executable browser example.","stages":["HTTP request","parser","selected records"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. A hosted demo can use a fixed local fixture. Live scraping needs target permission and rate limits."};
const workflow = function scrape(variant) {
    const rows=variant?["Notebook","Notebook","Pencil"]:["Notebook","Pencil","Ruler"];
    const html="<ul>"+rows.map(name=>"<li class='product'>"+name+"</li>").join("")+"</ul>";
    const doc=new DOMParser().parseFromString(html,"text/html");
    const names=[...doc.querySelectorAll(".product")].map(node=>node.textContent);
    return {selector:".product",parsed:names.length,distinct:[...new Set(names)],source:"Local HTML fixture"};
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
