import {readFileSync as read} from "node:fs";
import assert from "node:assert/strict";
import {createHash} from "node:crypto";
const root = "skills/ai-chan/";
const skill = read(root+"SKILL.md","utf8");
for (const term of ["name: ai-chan","默认直接画少女感","Q 版","assets/cast.png","GPT 娘","DeepSeek 娘","Gemini 娘","Claude 娘"]) assert.ok(skill.includes(term),term);
assert.ok(read(root+"agents/openai.yaml","utf8").includes("$ai-chan"));
const sheet = read(root+"assets/cast.png");
assert.equal(createHash("sha256").update(sheet).digest("hex"),"2d84e27d68d0ee95786a962ec6ee956fc132bf8291c0dbde5173fe251bac0082");
for (const img of [sheet,read("examples/bakery.png")]) assert.equal(img.toString("ascii",1,4),"PNG");
console.log("Skill, invocation, reference digest and example signatures OK");
const hashes = new Set();
for (const id of ["gpt","deepseek","gemini","claude","llama","qwen","kimi","grok"]) {
  const modes = ["shod","adult","chibi"];
  for (const doc of [skill,read("README.md","utf8")]) {
    const row = doc.split(/\r?\n/).find(line => line.startsWith("|") && line.includes("assets/"+id+"-adult.png"));
    assert.ok(row, id);
    assert.deepEqual(row.match(/assets[/][a-z-]+[.]png/g), modes.map(mode => "assets/"+id+"-"+mode+".png"));
  }
  for (const mode of modes) {
    const file = "assets/"+id+"-"+mode+".png";
    assert.ok(skill.includes(file) && read("README.md","utf8").includes(root+file), file);
    const data = read(root+file);
    assert.equal(data.subarray(0,8).toString("hex"), "89504e470d0a1a0a");
    assert.deepEqual([data.readUInt32BE(16),data.readUInt32BE(20)],[1536,1024]);
    hashes.add(createHash("sha256").update(data).digest("hex"));
  }
}
assert.equal(hashes.size,24);
console.log("Twenty-four distinct linked sheets verified");
const second = read(root+"assets/cast2.png");
assert.equal(createHash("sha256").update(second).digest("hex"),"0bb45679c62a5732d43b989eddfe644594ca8be249cfd52345e1e947e546580a");
for (const label of ["assets/cast2.png","羊驼娘","千问大小姐","月之暗面娘","xAI 娘","跨组"]) assert.ok(skill.includes(label), label);
for (const image of ["cover","lakeside","bakery"]) {
  const path = "examples/"+image+".png";
  assert.ok(read("README.md","utf8").includes(path));
  assert.equal(read(path).subarray(0,8).toString("hex"), "89504e470d0a1a0a");
}
