import assert from "node:assert/strict";
import {access, readFile} from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("portfolio preserves the complete evidence set", async()=>{
  const source=await readFile(new URL("app/Portfolio.tsx",root),"utf8");
  const experience=source.match(/const roles = \[([\s\S]*?)\n\];/)?.[1]??"";
  assert.equal((experience.match(/^\s+\s+\s+\s+\s+\s+"/gm)||[]).length,15);
  assert.equal((source.match(/source:"https:\/\/github\.com\/devthedevil\//g)||[]).length,18);
  assert.equal((source.match(/demo:"https:\/\//g)||[]).length,4);
  assert.doesNotMatch(source,/linkedin/i);
  assert.doesNotMatch(source,/<footer/i);
});

test("portfolio includes required downloadable and visual assets",async()=>{
  await Promise.all([access(new URL("public/og.png",root)),access(new URL("public/Dev-Kumar-Resume.docx",root))]);
});

test("static export contains portfolio content and the right demo count",async()=>{
  const html=await readFile(new URL("pages-dist/index.html",root),"utf8");
  assert.match(html,/Set the direction/);
  assert.match(html,/Senior Principal Applied Scientist/i);
  assert.match(html,/99%\+/);
  assert.equal((html.match(/Technical Demo/g)||[]).length,4);
  assert.doesNotMatch(html,/react-loading-skeleton|Your site is taking shape/);
});
