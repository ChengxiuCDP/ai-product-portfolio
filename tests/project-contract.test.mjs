import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const resumeSource = await readFile(join(root, "content/尹承修_新版简历.md"), "utf8");
const contentSource = await readFile(join(root, "app/content.ts"), "utf8");
const evidenceFileSource = await readFile(join(root, "app/project-evidence.tsx"), "utf8");
const diagramSource = await readFile(join(root, "app/project-diagrams.tsx"), "utf8");
// 结构示意图从 CSS 卡片改为内联 SVG 后搬进 project-diagrams.tsx；
// 两个文件共同构成项目页的叙事表面，事实断言对二者一起成立。
const evidenceSource = `${evidenceFileSource}\n${diagramSource}`;
const stylesSource = await readFile(join(root, "app/globals.css"), "utf8");
const projectSource = `${contentSource}\n${evidenceSource}`;
const routeSource = await readFile(join(root, "app/projects/[slug]/page.tsx"), "utf8");
const homeSource = await readFile(join(root, "app/page.tsx"), "utf8");
const homeCapabilitySceneSource = await readFile(join(root, "app/home-capability-scene.tsx"), "utf8");
const homeCapabilityFieldSource = await readFile(join(root, "app/home-capability-field.data.ts"), "utf8");
const researchContentSource = await readFile(
  join(root, "app/research/deepseek-harness-session-eval/content.ts"),
  "utf8",
);
const researchPageSource = await readFile(
  join(root, "app/research/deepseek-harness-session-eval/page.tsx"),
  "utf8",
);
const researchSectionSource = await readFile(
  join(root, "app/research/deepseek-harness-session-eval/research-section.tsx"),
  "utf8",
);
const researchStylesSource = await readFile(
  join(root, "app/research/deepseek-harness-session-eval/research.module.css"),
  "utf8",
);
const moreWorkContentSource = await readFile(join(root, "app/more-work/content.ts"), "utf8");
const moreWorkSectionSource = await readFile(
  join(root, "app/more-work/more-work-section.tsx"),
  "utf8",
);
const moreWorkPageSource = await readFile(
  join(root, "app/more-work/deepseek-harness-session-eval/page.tsx"),
  "utf8",
);
const moreWorkStylesSource = await readFile(
  join(root, "app/more-work/more-work.module.css"),
  "utf8",
);
const hubPageSource = await readFile(
  join(root, "app/research/dsh-plugin-hub/page.tsx"),
  "utf8",
);
const hubContentSource = await readFile(
  join(root, "app/research/dsh-plugin-hub/content.ts"),
  "utf8",
);
const hubChartsSource = await readFile(
  join(root, "app/research/dsh-plugin-hub/charts.tsx"),
  "utf8",
);
const hubChartsStylesSource = await readFile(
  join(root, "app/research/dsh-plugin-hub/charts.module.css"),
  "utf8",
);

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
  assert.match(narrativeSpec, /图表是证据的另一种呈现/);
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

test("keeps the midnight theme on the homepage and preserves paper project routes", () => {
  assert.match(homeSource, /<main className="home-theme--midnight">/);
  assert.match(stylesSource, /\.home-theme--midnight \{[\s\S]*--paper: var\(--home-void\);[\s\S]*--blue: var\(--home-blue\);/);
  assert.match(stylesSource, /--field-signal: #ffd166;/);
  assert.match(stylesSource, /\.capability-skill\.is-active \{[\s\S]*color: var\(--blue\);/);
  assert.doesNotMatch(routeSource, /project-theme--midnight|isMidnightThemeValidation/);
});

test("keeps More Work and Research separate from the four-project runtime model", () => {
  const slugs = [...contentSource.matchAll(/slug: "([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(slugs, ["agent-harness", "session-eval", "multimodal-creation", "ai-native-delivery"]);
  assert.match(homeSource, /<MoreWorkHomeSection \/>/);
  assert.match(moreWorkContentSource, /route: "\/more-work\/deepseek-harness-session-eval"/);
  assert.match(researchContentSource, /route: "\/research\/deepseek-harness-session-eval"/);
  assert.doesNotMatch(moreWorkContentSource, /sourceProject/);
  assert.doesNotMatch(moreWorkPageSource, /sourceProject|project-content-title|viewerHeading/);
  assert.match(researchPageSource, /href=\{researchCase\.sourceProject\.href\}/);
  assert.match(evidenceSource, /<SessionEvalResearchCard \/>/);
  assert.match(researchSectionSource, /export function SessionEvalResearchCard/);
  assert.doesNotMatch(contentSource, /deepseek-harness-session-eval/);
});

test("keeps homepage skill relations normalized and project-bound", () => {
  const field = homeCapabilityFieldSource.match(/export const homeCapabilityField = \{[\s\S]*?\n\} as const;/)?.[0] ?? "";
  assert.ok(field, "homepage skills must have one exported runtime source");
  assert.doesNotMatch(contentSource, /homeCapabilityField|homepageSkills|HomepageSkill/);

  const validSlugs = new Set(["agent-harness", "session-eval", "multimodal-creation", "ai-native-delivery"]);
  const skills = field.match(/skills: \[[\s\S]*?\] satisfies readonly HomepageSkill\[\],/)?.[0] ?? "";
  const ids = [...skills.matchAll(/id: "([^"]+)"/g)].map((match) => match[1]);
  assert.equal(new Set(ids).size, ids.length, "homepage skill ids must be unique");
  assert.ok(ids.length > 0);
  assert.equal((skills.match(/evidence: \[/g) ?? []).length, ids.length, "each visible skill needs public-text evidence");

  const mappedSlugs = [...skills.matchAll(/projects: \[([^\]]+)\]/g)]
    .flatMap((match) => [...match[1].matchAll(/"([^"]+)"/g)].map((slug) => slug[1]));
  assert.ok(mappedSlugs.every((slug) => validSlugs.has(slug)), "skills may only map to the four selected projects");
  assert.match(homeCapabilitySceneSource, /isRelated = activeSkill\?\.projects\.includes\(projectSlug\) \?\? false/);
  assert.match(stylesSource, /\.capability-project\.is-related,[\s\S]*background: var\(--tint-blue\);/);
  for (const slug of validSlugs) assert.ok(mappedSlugs.includes(slug), `${slug} needs skill coverage`);

  const crossProjectTerms = [...skills.matchAll(/projects: \[([^\]]+)\]/g)]
    .filter((match) => (match[1].match(/"/g) ?? []).length >= 4);
  assert.ok(crossProjectTerms.length / ids.length >= 0.5, "at least half of Field terms must connect two or more projects");
  assert.equal(ids.length, 39, "approved Field mapping must stay at 39 display terms");

  assert.match(homeCapabilitySceneSource, /aria-pressed/);
  assert.match(homeCapabilitySceneSource, /current === skill\.id \? null : skill\.id/);
  assert.match(homeCapabilitySceneSource, /onPointerEnter/);
  assert.match(homeCapabilitySceneSource, /href=\{`\/projects\/\$\{project\.slug\}`\}/);
  assert.doesNotMatch(homeCapabilitySceneSource, /href=.*skill/);
  assert.doesNotMatch(homeCapabilitySceneSource, /project\.period|关联 skill/);
  assert.match(homeCapabilitySceneSource, /if \(!lockedSkillId\) setPreviewFocus/);
  assert.match(homeCapabilitySceneSource, /CapabilityFieldCanvas/);
});

test("keeps the Research title at the approved content-page scale", () => {
  const titleRule = researchStylesSource.match(/\.heroGrid h1\s*\{([^}]*)}/s)?.[1] ?? "";
  assert.match(titleRule, /font-size:\s*clamp\(40px, 5vw, 68px\)/);
  assert.match(titleRule, /line-height:\s*1\.1/);
  assert.match(titleRule, /letter-spacing:\s*-0\.04em/);
  assert.doesNotMatch(researchPageSource, /← Session-Eval｜Agent 质量判断体系/);
  assert.doesNotMatch(researchStylesSource, /\.backLink/);
});

test("embeds the frozen C8 viewer in the More Work container and keeps Research as a linked card", () => {
  assert.match(moreWorkContentSource, /kind: "embeddedViewer"/);
  assert.match(moreWorkContentSource, /kind: "research"/);
  assert.match(
    moreWorkContentSource,
    /aa0d1cff497f2693b1764da643aeb1d59950fddc32ee392b8f8dbdc06a9b1316/,
  );
  assert.match(moreWorkContentSource, /static-viewer\.html/);
  assert.match(moreWorkPageSource, /<iframe/);
  assert.match(moreWorkPageSource, /#\/session-eval\/8/);
  assert.match(moreWorkPageSource, /href=\{research\.href\}/);
  assert.doesNotMatch(moreWorkContentSource, /href: string \| null/);
  assert.doesNotMatch(moreWorkContentSource, /#\/collections\/c8/);
  assert.doesNotMatch(moreWorkContentSource, /getViewerCollectionUrl/);
  assert.match(moreWorkSectionSource, /project\.route/);
  assert.doesNotMatch(moreWorkSectionSource, /target="_blank"|artifactStatic|externalHref/);
  assert.doesNotMatch(researchContentSource, /viewer|#\/collections\/c8/i);
  assert.doesNotMatch(researchPageSource, /ResearchViewerEntry|页面目录|navigation/);
  assert.doesNotMatch(researchSectionSource, /ResearchHomeSection|ResearchViewerEntry/);
});

test("keeps the embedded Viewer and Research card on one full-width geometry contract", () => {
  const contentRule = moreWorkStylesSource.match(/\.projectContent\s*\{([^}]*)}/s)?.[1] ?? "";
  const viewerRule = moreWorkStylesSource.match(/\.viewerBlock\s*\{([^}]*)}/s)?.[1] ?? "";
  const frameRule = moreWorkStylesSource.match(/\.viewerFrame\s*\{([^}]*)}/s)?.[1] ?? "";
  const cardRule = moreWorkStylesSource.match(/\.artifactEntry\s*\{([^}]*)}/s)?.[1] ?? "";

  assert.match(contentRule, /display:\s*grid/);
  for (const [label, rule] of [["viewer", viewerRule], ["frame", frameRule], ["card", cardRule]]) {
    assert.match(rule, /width:\s*100%/, label);
    assert.doesNotMatch(rule, /max-width/, label);
  }
  assert.match(frameRule, /box-sizing:\s*border-box/);
  assert.match(cardRule, /box-sizing:\s*border-box/);
});

test("keeps the More Work collection concise and free of development notes", () => {
  assert.match(moreWorkContentSource, /export type MoreWorkProject/);
  for (const field of ["index", "slug", "title", "category", "summary", "route", "artifacts"]) {
    assert.match(moreWorkContentSource, new RegExp(`${field}:`));
  }
  for (const forbidden of ["未来项目", "等待发布", "可持续增加", "这里只", "上方四个", "开发备注"]) {
    assert.doesNotMatch(moreWorkContentSource, new RegExp(forbidden));
    assert.doesNotMatch(moreWorkPageSource, new RegExp(forbidden));
  }
  assert.doesNotMatch(homeSource, /ResearchHomeSection|ResearchViewerEntry/);
});

test("keeps the dsh-plugin-hub directory card a narrative entry below Research", () => {
  assert.match(moreWorkContentSource, /kind: "narrative"/);
  assert.match(moreWorkContentSource, /slug: "dsh-plugin-hub"/);
  assert.match(moreWorkContentSource, /route: "\/research\/dsh-plugin-hub"/);
  assert.match(moreWorkContentSource, /title: "DeepSeek Harness 插件发现站（dsh-plugin hub）"/);
  assert.match(moreWorkContentSource, /category: "Agent Tooling · Open Source"/);

  const hubBlock = moreWorkContentSource.slice(
    moreWorkContentSource.indexOf("export const dshPluginHubProject"),
    moreWorkContentSource.indexOf("export const moreWorkProjects"),
  );
  assert.ok(hubBlock.length > 0, "hub project block must exist");
  for (const field of ["sourceProject", "artifacts", "externalHref"]) {
    assert.doesNotMatch(hubBlock, new RegExp(field), "hub card must not carry " + field);
  }
  assert.ok(
    moreWorkContentSource.indexOf('slug: "dsh-plugin-hub"') >
      moreWorkContentSource.indexOf('slug: "deepseek-harness-session-eval"'),
    "hub card must render below the research card",
  );
  for (const forbidden of ["未来项目", "等待发布", "每日更新", "开发备注"]) {
    assert.doesNotMatch(hubBlock, new RegExp(forbidden));
  }
});

test("keeps the dsh-plugin-hub narrative on the Research architecture and narrative chain", () => {
  assert.match(
    hubPageSource,
    /from "\.\.\/deepseek-harness-session-eval\/research\.module\.css"/,
  );
  assert.match(hubPageSource, /styles\.sourceProject/);
  assert.match(hubPageSource, /target="_blank"/);
  assert.match(hubPageSource, /rel="noopener noreferrer"/);
  assert.match(hubPageSource, /styles\.facts/);
  assert.match(hubPageSource, /styles\.evidenceGrid/);
  assert.match(hubPageSource, /styles\.reasonList/);
  assert.match(hubPageSource, /styles\.scoreCard/);
  assert.doesNotMatch(hubPageSource, /ownership|modelList|角色边界/);
  for (const chart of ["GrowthChart", "GapBars", "LayerStack", "ScoreStack", "ScopeBars"]) {
    assert.match(hubPageSource, new RegExp("<" + chart), "hub page must render " + chart);
  }
  assert.match(hubPageSource, /from "\.\/charts"/);
  assert.match(hubChartsSource, /from "\.\/charts\.module\.css"/);

  const chain = [
    "01 / 问题",
    "02 / 判断",
    "03 / 方案取舍",
    "04 / 证据",
    "05 / 验证与结果",
  ];
  const positions = chain.map((heading) => hubPageSource.indexOf(heading));
  assert.ok(positions.every((position) => position >= 0), "all five chapters must exist");
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b), "narrative chain order");

  assert.match(hubContentSource, /heroMeta: "个人主导 · AI 协作开发 · 数据来自公开 GitHub"/);
  assert.match(hubContentSource, /product: \{/);
  assert.match(hubContentSource, /roadmap: \{/);
  assert.match(hubContentSource, /title: "下一步路线图"/);
  for (const roadmapMarker of ["现在不做", "再启用向量检索", "统计意义", "稳定运行一段时间"]) {
    assert.match(hubContentSource, new RegExp(roadmapMarker));
  }
  assert.doesNotMatch(hubContentSource, /next: "下一步/);
  assert.match(hubContentSource, /href: "https:\/\/dsh-plugin-hub-3t7\.pages\.dev"/);
  for (const forbidden of [
    "官方收录",
    "未来项目",
    "等待发布",
    "/Users/",
    "Reasoning",
    "按叙事链",
    "而不是只列",
    "写在这里",
    "开发说明",
  ]) {
    assert.doesNotMatch(hubContentSource, new RegExp(forbidden));
  }
});

test("keeps hub chart margins and card sizes on the registered ladder", () => {
  const figureRule = hubChartsStylesSource.match(/\.figure\s*\{([^}]*)}/s)?.[1] ?? "";
  const layerRule = hubChartsStylesSource.match(/\.layer,\s*\.layerHighlight\s*\{([^}]*)}/s)?.[1] ?? "";
  const figcaptionRule = hubChartsStylesSource.match(/\.figure figcaption\s*\{([^}]*)}/s)?.[1] ?? "";

  assert.match(figureRule, /margin:\s*40px 0 0/);
  assert.doesNotMatch(hubChartsStylesSource, /\.layerStack\s*\{[^}]*margin/);
  assert.doesNotMatch(hubChartsStylesSource, /\.scopeBars\s*\{[^}]*margin/);
  assert.match(layerRule, /padding:\s*24px 28px/);
  assert.doesNotMatch(figcaptionRule, /text-transform/);
  assert.match(hubChartsStylesSource, /\.barFillEmpty\s*\{[^}]*width:\s*4px/s);
  assert.match(hubChartsStylesSource, /\.growthSvg\s*\{[^}]*min-width:\s*560px/s);
  assert.match(hubChartsStylesSource, /\.roadmapList\s*\{[^}]*margin-top:\s*0/s);
});

test("keeps More Work interactions aligned with their actual state", () => {
  const projectCardRule = moreWorkStylesSource.match(/\.projectCard\s*\{([^}]*)}/s)?.[1] ?? "";
  const artifactLinkRule = moreWorkStylesSource.match(/\.artifactLink\s*\{([^}]*)}/s)?.[1] ?? "";
  assert.match(projectCardRule, /cursor:\s*pointer/);
  assert.match(artifactLinkRule, /cursor:\s*pointer/);
  assert.doesNotMatch(moreWorkStylesSource, /\.artifactStatic/);
  assert.match(moreWorkStylesSource, /\.viewerFrame/);
  assert.match(moreWorkStylesSource, /@media \(max-width: 900px\)/);
  assert.match(moreWorkStylesSource, /@media \(max-width: 620px\)/);
});

test("keeps the Research facts, language, and privacy boundary explicit", () => {
  for (const marker of [
    "C4.4 偷换目标",
    "minor",
    "2 + 2 + 2 + 1 + 2",
    'value: "54"',
    'value: "1120"',
    'value: "716"',
  ]) {
    assert.match(researchContentSource, new RegExp(marker.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
  for (const forbidden of [
    "Judge 没发现问题",
    "Evidence 失效",
    "已完成新 Rubric",
    "自编",
    "管线",
    "机械派生",
    "C7",
    "8442d25c",
    "#1010",
    "#1031",
    "pilot_seed_30",
    "/Users/",
    "Reasoning",
  ]) {
    assert.doesNotMatch(researchContentSource, new RegExp(forbidden));
  }
});

test("keeps repeated Research content blocks free of divider borders", () => {
  for (const selector of ["timelineItem", "reasonItem", "modelItem", "scoreRow"]) {
    const rule = researchStylesSource.match(new RegExp(`\\.${selector}\\s*\\{([^}]*)}`, "s"))?.[1] ?? "";
    assert.ok(rule, `missing .${selector}`);
    assert.doesNotMatch(rule, /border(?:-top|-bottom|-left|-right)?\s*:/, selector);
    assert.doesNotMatch(rule, /box-shadow\s*:\s*inset/, selector);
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
  // multimodal 的 01–06 原本用 <Flow> 画成直线，但那六步首尾闭合；已改为 CreationCycleDiagram。
  assert.equal((evidenceFileSource.match(/<Flow/g) ?? []).length, 4);
  assert.match(evidenceFileSource, /<CreationCycleDiagram \/>/);
  assert.match(flowRule, /gap:\s*12px/);
  assert.doesNotMatch(flowRule, /min-height|justify-content:\s*space-between/);
  assert.doesNotMatch(compactFlowRule, /min-height/);
  for (const selector of [
    "\\.annotation-strip > div",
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
  assert.match(evidenceSource, /aiNativeDeliveryModel\.contractEnforcement/);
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

test("keeps the project-level harness mechanism explicit on the AI-Native page", () => {
  // 规则分层、UI 路由和视觉合同的执行方式是这一页的核心机制，不能退回成名词罗列。
  assert.match(contentSource, /ruleCascade:/);
  assert.match(contentSource, /satisfies AiNativeRuleLayer\[\]/);
  assert.match(contentSource, /featureRun:/);
  assert.match(contentSource, /uiRouting:/);
  assert.match(contentSource, /contractEnforcement:/);
  assert.match(evidenceSource, /ai-track-browser__rail/);
  assert.match(evidenceSource, /track-rail__node--gate/);
  // 规则继承是嵌套作用域，不是缩进列表：必须画成真正的嵌套矩形。
  assert.match(evidenceFileSource, /<RuleCascadeDiagram \/>/);
  assert.match(diagramSource, /REPO ROOT/);
  assert.match(diagramSource, /下层只补充上层，不推翻上层/);
  assert.doesNotMatch(stylesSource, /\.rule-cascade__ladder/);
  // 02 只保留一个一级解释画布：路由与两条路线必须是同一个组件，不得再并列第二张流程图。
  assert.doesNotMatch(evidenceSource, /ui-routing/);
  assert.doesNotMatch(stylesSource, /\.ui-routing/);

  // 开发 Harness 与产品运行时 Harness 不能混：画布属于运行时，不是开发协作层的动作。
  assert.doesNotMatch(contentSource, /在授权边界内执行文件、画布与服务动作/);
  // Harness 是这五层的总和，不是其中第五层。
  assert.doesNotMatch(contentSource, /\{ label: "05", title: "Harness"/);
  // 原型是 UI 路由里的条件分支，不是与项目级 Harness 并列的独立体系。
  assert.match(contentSource, /条件分支/);
  assert.doesNotMatch(evidenceSource, /原型职责/);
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
  assert.match(visualSpec, /叙事页图表组件/);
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
