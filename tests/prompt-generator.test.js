const assert = require("node:assert/strict");
const { buildPlan, formatPlan} = require("../assets/app.js");

const plan = buildPlan({
category: "product",
idea: "一杯冰美式放在办公桌上，水珠滑落，上班族喝一口后精神起来",
audience: "需要提神的上班族",
style: "commercial",
duration: "10",
aspect: "9:16",
camera: "push",
mood: "exciting",
cta: "评论区打咖啡"
});

assert.match(plan.title, /产品带货/);
assert.match(plan.titles, /上班族/);
assert.match(plan.storyboard, /0–3 秒/);
assert.match(plan.storyboard, /评论区打咖啡/);
assert.match(plan.prompt, /9:16 aspect ratio/);
assert.match(plan.prompt, /10 seconds/);
assert.match(plan.negative, /watermark/);
assert.match(plan.caption, /#AI带货/);
assert.ok(formatPlan(plan).includes("英文视频提示词"));

const fallback = buildPlan({});
assert.ok(fallback.prompt.length > 80);
assert.ok(fallback.caption.includes("提示词"));

console.log("prompt-generator tests passed");
