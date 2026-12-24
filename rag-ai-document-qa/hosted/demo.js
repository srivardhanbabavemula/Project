"use strict";
const details = {"title":"Document QA sample and upstream framework collections","description":"Run two fixed fixtures through the executable browser example.","stages":["Documents","parsing and index","retrieval","generated answer"],"scope":"This sample-data demo runs entirely in the browser. The upstream project is documented separately. A hosted demo needs authorized model access and a sanitized document collection."};
const workflow = function documentQA(variant) {
    const query=variant?"How long is backup retention?":"How can I reset my password?";
    const docs=[["account.md","To reset a password, open Account Settings and request a password reset."],
      ["backup.md","Backups have a retention period of 30 days."]];
    const tokens=query.toLowerCase().match(/[a-z]+/g);
    const ranked=docs.map(([file,passage])=>({file,passage,score:tokens.filter(token=>
      token.length>3&&passage.toLowerCase().includes(token)).length})).sort((a,b)=>b.score-a.score);
    return {query,answerExcerpt:ranked[0].passage,citation:ranked[0].file};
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
