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
  const narrativeSpec = await readFile(join(root, "content/PORTFOLIO-NARRATIVE-SPEC.md"), "utf8");
  const plan = await readFile(join(root, "plan.md"), "utf8");
  const interviewNarrative = await readFile(join(root, "content/INTERVIEW-STAR-NARRATIVE.md"), "utf8");

  assert.match(agents, /PROJECT-SITE-BRIEF\.md/);
  assert.match(agents, /PORTFOLIO-NARRATIVE-SPEC\.md/);
  assert.match(agents, /EVIDENCE-INTERACTION-CONTRACT\.md/);
  for (const protocolMarker of ["负责人负责确认事实", "先检查整体框架与数据职责", "立即停下并向负责人确认", "可执行的漂移检查"]) {
    assert.match(agents, new RegExp(protocolMarker));
  }
  assert.match(brief, /四个项目的当前主线/);
  assert.match(contract, /Session-Eval 最低覆盖/);
  assert.match(contract, /Harness Human-in-the-Loop 讲解图/);
  assert.match(narrativeSpec, /项目集总叙事/);
  assert.match(narrativeSpec, /判断.*证据.*验证/);
  assert.match(narrativeSpec, /Owner 与 Agent 的责任边界/);
  assert.match(plan, /content\/PORTFOLIO-NARRATIVE-SPEC\.md/);
  assert.doesNotMatch(plan, /历史记录：项目网站优化：从碎片信息到 STAR 证据化叙事/);
  assert.match(interviewNarrative, /通用六段回答框架/);
  assert.match(interviewNarrative, /项目一：MiniMax Hub Agent Harness/);
});

test("keeps project slugs, evidence assets, and route generation aligned", async () => {
  const slugs = [...contentSource.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(slugs, ["agent-harness", "session-eval", "multimodal-creation", "ai-native-delivery"]);
  assert.match(routeSource, /return projects\.map\(\(project\) => \(\{ slug: project\.slug \}\)\)/);

  const evidenceDir = join(root, "public/evidence");
  const refs = [...new Set([
    ...contentSource.matchAll(/src: "\/evidence\/([^"\n]+)"/g),
    ...evidenceSource.matchAll(/src: "\/evidence\/([^"\n]+)"/g),
  ].map((match) => match[1]))];
  for (const ref of refs) {
    await assert.doesNotReject(
      access(join(evidenceDir, ref)),
      `missing evidence asset: ${ref}`,
    );
  }
});

test("keeps the project content model connected to the page renderer", () => {
  for (const field of ["role", "facts", "statusSummary", "ownership", "coreDecision", "outcome"]) {
    assert.match(routeSource, new RegExp(`project\\.${field}\\b`), `route does not render project.${field}`);
  }
  assert.match(routeSource, /project\.facts\.map/);
  assert.match(routeSource, /project\.statusSummary\.map/);
  assert.match(routeSource, /StatusChip/);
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
  const factItemRule = stylesSource.match(/\.fact-grid__item\s*\{([^}]*)}/s)?.[1] ?? "";

  assert.match(stylesSource, /\.fact-grid strong\s*\{[^}]*font-size:\s*16px/s);
  assert.match(routeSource, /className="fact-grid__item"/);
  assert.match(factItemRule, /gap:\s*12px/);
  assert.doesNotMatch(stylesSource, /\.fact-grid div\s*\{/);
  assert.doesNotMatch(factItemRule, /min-height|justify-content:\s*space-between/);
});

test("keeps the shared page shell valid at narrow widths", () => {
  assert.match(stylesSource, /width:\s*min\(calc\(100% - 30px\), 800px\)/);
  assert.doesNotMatch(stylesSource, /min\(100% - 30px, 800px\)/);
});

test("keeps shared short-content components content-first across project pages", () => {
  const flowRule = stylesSource.match(/\.evidence-flow__step article\s*\{([^}]*)}/s)?.[1] ?? "";
  const compactFlowRule = stylesSource.match(/\.evidence-flow--compact \.evidence-flow__step article\s*\{([^}]*)}/s)?.[1] ?? "";

  assert.match(evidenceSource, /function Flow\(/);
  assert.equal((evidenceSource.match(/<Flow/g) ?? []).length, 4);
  assert.match(flowRule, /gap:\s*12px/);
  assert.doesNotMatch(flowRule, /min-height|justify-content:\s*space-between/);
  assert.doesNotMatch(compactFlowRule, /min-height/);
  for (const selector of [
    "\\.annotation-strip > div",
    "\\.collaboration-layers__grid article",
    "\\.capability-matrix article",
    "\\.ai-cost-chain article",
    "\\.ai-outcomes article",
  ]) {
    const rule = stylesSource.match(new RegExp(`${selector}\\s*\\{([^}]*)}`, "s"))?.[1] ?? "";
    assert.doesNotMatch(rule, /min-height|justify-content:\s*space-between/, selector);
  }
});

test("keeps the AI-Native double-track narrative in one runtime model", () => {
  assert.match(contentSource, /export const aiNativeDeliveryModel/);
  assert.match(contentSource, /id: "prototype"/);
  assert.match(contentSource, /id: "project-harness"/);
  assert.match(contentSource, /satisfies AiNativeTrack\[\]/);
  assert.match(contentSource, /satisfies AiNativeConstraint\[\]/);
  assert.match(evidenceSource, /aiNativeDeliveryModel\.tracks/);
  assert.match(evidenceSource, /aiNativeDeliveryModel\.constraints/);
  assert.match(evidenceSource, /aiNativeDeliveryModel\.prototypeCases/);
  assert.doesNotMatch(contentSource, /无人参与的全自动发布|六段式交付链/);
  assert.doesNotMatch(evidenceSource, /AI-Native 六步交付流程|不可自动化的三个决策闸门/);
  for (const removedSelector of [
    "delivery-browser",
    "toolbox-browser",
    "architecture-browser",
    "context-bus",
    "task-router",
    "decision-gates",
    "external-proof",
  ]) {
    assert.doesNotMatch(stylesSource, new RegExp(`\\.${removedSelector}`), removedSelector);
  }
});

test("keeps evidence galleries ratio-led rather than viewport-height-led", () => {
  const galleryRule = stylesSource.match(/\.evidence-gallery figure > button\s*\{([^}]*)}/s)?.[1] ?? "";

  assert.match(galleryRule, /padding:\s*0/);
  assert.doesNotMatch(galleryRule, /height|min-height/);
  assert.doesNotMatch(stylesSource, /height:\s*65vh/);
  assert.doesNotMatch(stylesSource, /height:\s*min\(720px,\s*58vw\)/);
});

test("keeps design execution rules and shared-component review active", async () => {
  const agents = await readFile(join(root, "AGENTS.md"), "utf8");
  const visualSpec = await readFile(join(root, "content/VISUAL-SPEC.md"), "utf8");

  assert.match(agents, /复用组件、共享 CSS selector/);
  assert.match(visualSpec, /设计执行契约/);
  assert.match(visualSpec, /唯一主画布/);
  assert.match(visualSpec, /共享影响面/);
});

test("keeps the Session-Eval Rubric explanation inside one interactive canvas", () => {
  const sessionStart = evidenceSource.indexOf("export function SessionEvalNarrative");
  const sessionEnd = evidenceSource.indexOf("function NarrativeLead", sessionStart);
  const sessionNarrative = evidenceSource.slice(sessionStart, sessionEnd);

  assert.match(sessionNarrative, /className="check-explorer"/);
  assert.match(sessionNarrative, /为什么不只看最终产物或总分？/);
  assert.match(sessionNarrative, /逐 Check \+ Evidence/);
  assert.match(sessionNarrative, /行业参照：多步工具型 Agent/);
  assert.doesNotMatch(sessionNarrative, /className="decision-compare"/);
  assert.doesNotMatch(sessionNarrative, /agent-eval-core/);
});

test("does not make archived documents part of runtime sources", async () => {
  const files = await readdir(join(root, "content/archive"));
  assert.ok(files.length >= 6);
  assert.doesNotMatch(contentSource, /content\/archive/);
  assert.doesNotMatch(evidenceSource, /content\/archive/);
  await access(join(root, "content/archive/PORTFOLIO-DEVELOPMENT-SPEC.md"));
});
