(function () {
"use strict";

var CATEGORY_DATA = {
travel: {
label: "旅行风景",
hook: "别划走，下一秒的风景会让你想立刻出发",
shots: ["先用遮挡或黑暗制造悬念", "突然 reveal 完整风景，形成强反差", "缓慢移动镜头展示空间层次", "停在最治愈的一帧收尾"],
visual: "breathtaking travel scenery, layered mountains, mist, natural light, immersive point of view",
hashtags: "#AI视频 #旅行风景 #治愈系 #一句话成片"
},
product: {
label: "产品带货",
hook: "先别买，看看它解决的是不是你的麻烦",
shots: ["特写展示用户最烦的问题", "产品进入画面并立刻解决问题", "近距离展示材质、细节和使用结果", "给出明确购买理由和行动号召"],
visual: "premium product commercial, macro details, satisfying transformation, clean background, persuasive visual storytelling",
hashtags: "#AI带货 #产品视频 #电商素材 #一句话成片"
},
food: {
label: "探店美食",
hook: "这家店最值得点的，居然不是招牌菜",
shots: ["用热气、拉丝或切开的瞬间抓眼球", "展示店内氛围和制作过程", "特写口感与食材细节", "用一口满足的反应收尾"],
visual: "mouth-watering food commercial, steam rising, glossy texture, close-up bites, warm restaurant atmosphere",
hashtags: "#探店 #美食视频 #AI探店 #一句话成片"
},
talking: {
label: "口播知识",
hook: "大多数人都做错了，正确方法只有三步",
shots: ["人物直视镜头抛出反常识结论", "用画面或道具演示第一步", "快速切换展示关键细节", "总结一句可收藏的方法"],
visual: "confident presenter speaking to camera, clean studio background, expressive gestures, clear visual examples",
hashtags: "#知识分享 #口播视频 #AI创作 #一句话成片"
},
pet: {
label: "宠物萌宠",
hook: "它接下来这个动作，我看了十遍",
shots: ["宠物好奇地看向镜头", "出现一个小意外或反差动作", "放慢关键表情和动作", "用可爱特写和字幕收尾"],
visual: "adorable pet, expressive eyes, playful movement, soft natural light, heartwarming close-up",
hashtags: "#萌宠 #AI宠物 #治愈视频 #一句话成片"
},
brand: {
label: "品牌广告",
hook: "真正高级的品牌，都在讲这一种感觉",
shots: ["用标志性场景建立品牌气质", "产品与人物生活方式自然结合", "展示细节、质感和情绪价值", "品牌名与一句主张干净收尾"],
visual: "luxury brand film, elegant composition, refined color grading, lifestyle storytelling, premium product hero shot",
hashtags: "#品牌广告 #AI广告 #商业视频 #一句话成片"
}
};

var STYLE_DATA = {
realistic: "ultra-photorealistic amateur smartphone footage, natural skin and material texture, realistic motion blur",
cinematic: "cinematic film look, shallow depth of field, dramatic composition, rich color grading, anamorphic lens feeling",
commercial: "high-end commercial cinematography, crisp product lighting, polished color, clean composition",
cute: "soft pastel colors, gentle light, cute and healing atmosphere, smooth rounded visual feeling",
documentary: "authentic documentary style, observational camera, natural available light, honest real-life texture"
};

var CAMERA_DATA = {
handheld: "first-person handheld camera with subtle natural shake",
push: "slow cinematic push-in toward the subject",
orbit: "smooth orbit shot around the subject",
tracking: "smooth tracking shot following the movement",
static: "locked-off static camera with action moving through the frame"
};

var MOOD_DATA = {
healing: "calm, healing and emotionally comforting",
exciting: "exciting, energetic and visually striking",
premium: "premium, elegant and refined",
warm: "warm, sincere and human",
funny: "light, playful and humorous"
};

var EXAMPLES = [
{
category: "product",
idea: "一杯冰美式放在夏日办公桌上，冰块融化、水珠滑落，疲惫的上班族喝一口后瞬间精神起来",
audience: "经常熬夜和需要提神的上班族",
style: "commercial",
duration: "10",
aspect: "9:16",
camera: "push",
mood: "exciting",
cta: "想要同款产品视频模板，评论区打“咖啡”"
},
{
category: "food",
idea: "深夜小面馆里，热气腾腾的牛肉面被端上桌，筷子夹起面条，红油和葱花在灯光下发亮",
audience: "喜欢探店和夜宵的人",
style: "realistic",
duration: "10",
aspect: "9:16",
camera: "handheld",
mood: "warm",
cta: "收藏这条，下次夜宵照着找"
},
{
category: "pet",
idea: "一只圆滚滚的小猫第一次看见雪，小心翼翼伸出爪子，突然被雪花落在鼻尖，露出惊讶表情",
audience: "喜欢萌宠和治愈视频的人",
style: "cute",
duration: "10",
aspect: "9:16",
camera: "push",
mood: "healing",
cta: "关注我，每天一条治愈小动物"
},
{
category: "brand",
idea: "清晨阳光照进极简卧室，年轻女生拉开窗帘，使用一款香氛后微笑开始新的一天",
audience: "重视生活品质的年轻女性",
style: "commercial",
duration: "15",
aspect: "9:16",
camera: "tracking",
mood: "premium",
cta: "点击主页，了解这款香氛"
}
];

function clean(value, fallback) {
var text = String(value || "").trim().replace(/\s+/g, " ");
return text || fallback;
}

function splitDuration(duration) {
var total = Number(duration) || 10;
var points = [0, Math.round(total * 0.25), Math.round(total * 0.55), Math.round(total * 0.82), total];
return points;
}

function buildPlan(input) {
var category = CATEGORY_DATA[input.category] || CATEGORY_DATA.travel;
var idea = clean(input.idea, "一个让人忍不住看完的短视频画面");
var audience = clean(input.audience, "对这个主题感兴趣的人");
var cta = clean(input.cta, "关注我，下一条继续分享");
var duration = String(input.duration || "10");
var aspect = input.aspect || "9:16";
var style = STYLE_DATA[input.style] || STYLE_DATA.realistic;
var camera = CAMERA_DATA[input.camera] || CAMERA_DATA.handheld;
var mood = MOOD_DATA[input.mood] || MOOD_DATA.healing;
var points = splitDuration(duration);

var titles = [
"1. " + category.hook,
"2. 一句话生成的 AI 视频，效果居然这么真实",
"3. 给" + audience + "看的" + category.label + "视频，这样拍更抓人"
].join("\n");

var storyboard = [
points[0] + "–" + points[1] + " 秒｜钩子：" + category.shots[0] + "。画面核心：" + idea + "。",
points[1] + "–" + points[2] + " 秒｜展开：" + category.shots[1] + "，让观众立刻明白看点。",
points[2] + "–" + points[3] + " 秒｜高潮：" + category.shots[2] + "，把情绪推到最高点。",
points[3] + "–" + points[4] + " 秒｜收尾：" + category.shots[3] + "。结尾字幕/口播：" + cta + "。"
].join("\n");

var prompt = [
idea + ".",
category.visual + ".",
style + ".",
camera + ", continuous single shot, smooth natural motion, clear subject, rich detail, realistic lighting and shadows.",
"The mood is " + mood + ". Designed for " + audience + ".",
aspect + " aspect ratio, " + duration + " seconds, high detail, no watermark, no distorted hands, no unreadable text."
].join(" ");

var negative = "blurry, low quality, distorted face, deformed hands, extra fingers, warped objects, flickering, jitter, sudden scene change, unreadable text, watermark, logo, oversaturated colors, plastic skin, cartoonish unless requested";

var caption = [
category.hook + "。",
"这条视频的想法只有一句话：" + idea + "。",
"我用免费工具把它拆成了标题、分镜和 AI 视频提示词。想自己试的，评论区打“提示词”；想让我代做成片的，私信打“代做”。",
cta + "。",
category.hashtags
].join("\n");

return {
title: category.label + " · " + duration + " 秒 · " + aspect,
titles: titles,
storyboard: storyboard,
prompt: prompt,
negative: negative,
caption: caption
};
}

function formatPlan(plan) {
return [
"[爆款标题]\n" + plan.titles,
"[分镜脚本]\n" + plan.storyboard,
"[英文视频提示词]\n" + plan.prompt,
"[负面提示词]\n" + plan.negative,
"[发布文案]\n" + plan.caption
].join("\n\n");
}

if (typeof module!== "undefined" && module.exports) {
module.exports = { buildPlan: buildPlan, formatPlan: formatPlan};
}

if (typeof document === "undefined") return;

var form = document.getElementById("promptForm");
var statusMessage = document.getElementById("statusMessage");
var currentPlan = null;
var exampleIndex = 0;

function readForm() {
return {
category: document.getElementById("category").value,
idea: document.getElementById("idea").value,
audience: document.getElementById("audience").value,
style: document.getElementById("style").value,
duration: document.getElementById("duration").value,
aspect: document.getElementById("aspect").value,
camera: document.getElementById("camera").value,
mood: document.getElementById("mood").value,
cta: document.getElementById("cta").value
};
}

function render(plan) {
currentPlan = plan;
document.getElementById("resultTitle").textContent = plan.title;
document.getElementById("titlesOutput").textContent = plan.titles;
document.getElementById("storyboardOutput").textContent = plan.storyboard;
document.getElementById("promptOutput").textContent = plan.prompt;
document.getElementById("negativeOutput").textContent = plan.negative;
document.getElementById("captionOutput").textContent = plan.caption;
}

function setStatus(text) {
statusMessage.textContent = text;
window.setTimeout(function () {
if (statusMessage.textContent === text) statusMessage.textContent = "";
}, 3200);
}

function copyText(text, successText) {
function done() { setStatus(successText || "已复制，可以直接粘贴使用。");}
function fallback() {
var textarea = document.createElement("textarea");
textarea.value = text;
textarea.setAttribute("readonly", "");
textarea.style.position = "fixed";
textarea.style.opacity = "0";
document.body.appendChild(textarea);
textarea.select();
try {
document.execCommand("copy");
done();
} catch (error) {
setStatus("复制失败，请长按选中文字手动复制。");
}
document.body.removeChild(textarea);
}

if (navigator.clipboard && window.isSecureContext) {
navigator.clipboard.writeText(text).then(done).catch(fallback);
} else {
fallback();
}
}

form.addEventListener("submit", function (event) {
event.preventDefault();
render(buildPlan(readForm()));
setStatus("生成好了。先复制英文提示词去 AI 视频工具试一条。");
document.querySelector(".output-panel").scrollIntoView({ behavior: "smooth", block: "start"});
});

document.getElementById("exampleButton").addEventListener("click", function () {
var example = EXAMPLES[exampleIndex % EXAMPLES.length];
exampleIndex += 1;
Object.keys(example).forEach(function (key) {
var field = document.getElementById(key);
if (field) field.value = example[key];
});
render(buildPlan(readForm()));
setStatus("已换成一个可直接测试的案例。");
});

document.querySelectorAll("[data-copy-target]").forEach(function (button) {
button.addEventListener("click", function () {
var target = document.getElementById(button.getAttribute("data-copy-target"));
copyText(target.textContent);
});
});

document.getElementById("copyAllButton").addEventListener("click", function () {
if (!currentPlan) render(buildPlan(readForm()));
copyText(formatPlan(currentPlan), "完整方案已复制。");
});

document.getElementById("downloadButton").addEventListener("click", function () {
if (!currentPlan) render(buildPlan(readForm()));
var blob = new Blob([formatPlan(currentPlan)], { type: "text/plain;charset=utf-8"});
var url = URL.createObjectURL(blob);
var link = document.createElement("a");
link.href = url;
link.download = "一句话成片-短视频方案.txt";
document.body.appendChild(link);
link.click();
document.body.removeChild(link);
URL.revokeObjectURL(url);
setStatus("TXT 已下载。");
});

document.querySelectorAll(".consult-button").forEach(function (button) {
button.addEventListener("click", function () {
var service = button.getAttribute("data-service");
var text = "你好，我想咨询" + service + "。我的产品/账号是：____；想做的视频类型是：____；希望交付时间是：____。请告诉我下一步需要提供什么。";
copyText(text, "咨询话术已复制，粘贴到抖音私信即可。");
document.getElementById("pricing").scrollIntoView({ behavior: "smooth", block: "start"});
});
});

render(buildPlan(readForm()));
})();
