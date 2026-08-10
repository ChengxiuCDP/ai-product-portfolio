import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const resumeSource = await readFile(join(root, "content/尹承修_新版简历.md"), "utf8");
const contentSource = await readFile(join(root, "app/content.ts"), "utf8");
const evidenceSource = await readFile(join(root, "app/project-evidence.tsx"), "utf8");
const stylesSource = await readFile(join(root, "app/globals.css"), "utf8");
const projectSource = `${contentSource}\n${evidenceSource}`;
const routeSource = await readFile(join(root, "app/projects/[slug]/page.tsx"), "utf8");

test("keeps the project-page instruction chain active", async () => {
  const agents = await readFile(join(root, "AGENTS.md"), "utf8");
  const brief = await readFile(join(root, "content/PROJECT-SITE-BRIEF.md"), "utf8");
  const contract = await readFile(join(root, "content/EVIDENCE-INTERACTION-CONTRACT.md"), "utf8");

  assert.match(agents, /PROJECT-SITE-BRIEF\.md/);
  assert.match(agents, /EVIDENCE-INTERACTION-CONTRACT\.md/);
  assert.match(brief, /四个项目的当前主线/);
  assert.match(contract, /Session-Eval 最低覆盖/);
  assert.match(contract, /Harness Human-in-the-Loop 讲解图/);
});

test("keeps project slugs, evidence assets, and route generation aligned", async () => {
  const slugs = [...contentSource.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(slugs, ["agent-harness", "session-eval", "multimodal-creation", "ai-native-delivery"]);
  assert.match(routeSource, /return projects\.map\(\(project\) => \(\{ slug: project\.slug \}\)\)/);

  const evidenceDir = join(root, "public/evidence");
  const evidenceFiles = new Set(await readdir(evidenceDir));
  const refs = [...new Set([
    ...contentSource.matchAll(/src: "\/evidence\/([^"\n]+)"/g),
    ...evidenceSource.matchAll(/src: "\/evidence\/([^"\n]+)"/g),
  ].map((match) => match[1]))];
  for (const ref of refs) assert.ok(evidenceFiles.has(ref), `missing evidence asset: ${ref}`);
});

test("keeps the Session-Eval evidence contract intact", () => {
  const catalogStart = evidenceSource.indexOf("const checkCatalog");
  const catalogEnd = evidenceSource.indexOf("function toCheck", catalogStart);
  const checkCatalog = evidenceSource.slice(catalogStart, catalogEnd);

  assert.equal((checkCatalog.match(/\["(?:严重|次要)"/g) ?? []).length, 19);
  for (const marker of ["组合筛选", "完整过程回放", "Rubric Check", "Evidence 定位", "人工复核与校准", "结构化标注回流 Benchmark"]) {
    assert.match(evidenceSource, new RegExp(marker));
  }
});

test("keeps public-page privacy and state boundaries explicit", () => {
  assert.match(contentSource, /status: "已上线"/);
  assert.match(contentSource, /status: "已验证"/);
  assert.match(contentSource, /status: "探索"/);
  assert.match(contentSource, /source: "真实脱敏截图"/);
  assert.match(contentSource, /source: "脱敏示例素材截图"/);
  assert.match(evidenceSource, /来源：\{asset\.source\}/);
  assert.match(contentSource, /与评测、算法、研发联合建设/);
  assert.match(contentSource, /并完成大部分前端与交互实现/);
  assert.match(evidenceSource, /红箭头为公开讲解标注/);
  assert.match(evidenceSource, /机器结果不是最终结论/);
});

test("keeps project pages anchored to the resume work experience", () => {
  const anchors = [
    ["Agent Eval", [/Agent Eval 基建/i, /11 个信号/, /500[^\n]{0,12}待评|待评[^\n]{0,12}500/, /19 条[^\n]{0,12}(可追溯|可核验)?[^\n]{0,8}check/i, /LLM-as-a-Judge/i]],
    ["Agent Harness", [/agent-first 创作闭环/i, /任务状态/, /失败恢复/, /画布上下文回流/]],
    ["Multimodal", [/20\+[^\n]{0,8}(前沿)?生成式模型 API/, /视频超分|超分/, /补帧/, /智能分镜/]],
    ["AI-Native", [/工程可读 PRD/, /项目级 AI 协作体系/, /replicate-ui-prototype/, /MR Gate/, /回滚/]],
  ];

  for (const [label, terms] of anchors) {
    for (const term of terms) {
      assert.match(resumeSource, term, `${label} missing resume anchor: ${term}`);
      assert.match(projectSource, term, `${label} missing project-page anchor: ${term}`);
    }
  }

  assert.match(resumeSource, /海螺 AI/);
  assert.match(projectSource, /海螺 AI/);
  assert.match(projectSource, /不能.*归入 MiniMax Hub|不在本项目中重复归因|责任边界/);
});

test("keeps project fact cards readable at the shared 16px baseline", () => {
  assert.match(stylesSource, /\.fact-grid strong\s*\{[^}]*font-size:\s*16px/s);
});

test("does not make archived documents part of runtime sources", async () => {
  const files = await readdir(join(root, "content/archive"));
  assert.ok(files.length >= 6);
  assert.doesNotMatch(contentSource, /content\/archive/);
  assert.doesNotMatch(evidenceSource, /content\/archive/);
  await access(join(root, "content/archive/PORTFOLIO-DEVELOPMENT-SPEC.md"));
});
