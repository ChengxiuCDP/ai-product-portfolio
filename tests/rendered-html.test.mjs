import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the capability-map homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Agent 产品体验/);
  assert.match(html, /与真实任务闭环/);
  assert.match(html, /AGENT × PRODUCT × DESIGN/);
  assert.match(html, /具备商业判断、用户体验与 AI 技术理解的 AI 产品经理/);
  assert.match(html, /数据分析、实验和行为信号持续验证判断/);
  assert.match(html, /理解模型能力、Harness 与大部分编程语言/);
  assert.match(html, /真实 Agent Trace、线上数据与用户反馈/);
  assert.match(html, /通过 vibe coding 快速构建原型、验证需求并打磨交互/);
  assert.match(html, /浏览过往作品 ↗/);
  assert.match(html, /target="_blank"[^>]*>浏览过往作品 ↗/);
  assert.match(html, /能力地图/);
  assert.match(html, /Agent Harness 产品设计/);
  assert.match(html, /Agent 质量评测/);
  assert.match(html, /多模态内容创作/);
  assert.match(html, /AI-Native 产品迭代/);
  assert.match(html, /从 0 到 1 主导真实 Session 评测的产品方案、信息架构和关键交互/);
  assert.match(html, /20\+ 生成式模型 API 产品化/);
  assert.match(html, /改版全量上线首日增长超 50%、月收入 3 倍/);
  assert.match(html, /Cursor Agent 重构 RPM 艺术节官网，覆盖 200\+ 页面，开发效率提升 60%/);
  assert.match(html, /用户查找时间由 3\.2 分钟降至 1\.1 分钟，跳出率从 58% 降至 35%/);
  assert.match(html, /Digital Temple 学习平台设计迭代/);
  assert.match(html, /两个月完成 Instagram 从 0 到 2000 粉丝冷启动，互动率达 6\.2%/);
  assert.match(html, /代表项目/);
  assert.match(html, /NeurIPS 2024｜Creative AI Track/);
  assert.match(html, /RECITYGEN 集成 Diffusion 与 Segment Anything Model/);
  assert.doesNotMatch(html, /具备产品、设计与技术协作的复合能力|从问题发现到质量闭环|每个项目都以产品判断和证据链展开|贯穿项目的方法/);
  assert.doesNotMatch(html, /gitlab|merge request|xaminim|user_id/i);
});

test("renders every project narrative and the public resume", async () => {
  const routes = [
    [
      "/projects/agent-harness",
      /执行状态体验契约/,
      /从技术日志到任务进度/,
      /关键节点如何把决定权交还用户/,
      /主导 Agent-first 创作闭环、任务状态、过程反馈与失败恢复的产品方案/,
      /V1 \/ SINGLE MEDIA-AGENT/,
      /一个角色集中组织执行/,
      /把 thinking、工具事件和子代理输出完整堆进对话/,
      /按用户任务语义组织计划与阶段/,
      /harness-human-in-the-loop\.webp/,
      /红箭头为公开讲解标注/,
      /Stage Execution Plan/,
    ],
    [
      "/projects/session-eval",
      /真实 Session 如何进入评测闭环/,
      /日均 1 万\+ 完整用户 Session/,
      /评测意图兑现的全过程/,
      /19 条 Check 各自只判断一个故障信号/,
      /结构化标注回流 Benchmark/,
      /逐 Check \+ Evidence/,
    ],
    [
      "/projects/multimodal-creation",
      /模型能力如何成为 Agent 可调用的创作路径/,
      /MCP 工具面供 Agent 调用/,
      /多宫格分镜、全视角工坊、光影工作室、海螺 Agent/,
    ],
    [
      "/projects/ai-native-delivery",
      /两条并行提效路径/,
      /HTML 原型 \/ 项目级 Harness/,
      /四类可执行视觉约束/,
      /一键部署内网/,
    ],
    [
      "/resume",
      /返回作品集/,
      /src="\/resume-avatar.webp"/,
      /alt="尹承修职业头像"/,
      /电话／微信：<\/strong>\+86 15201025762/,
      /邮箱：<\/strong>1452549837@qq\.com/,
      /作品集：<\/strong><a href="https:\/\/ai-product-portfolio\.pages\.dev">ai-product-portfolio\.pages\.dev<\/a>/,
      /NeurIPS 2024｜Creative AI Track/,
      /RECITYGEN 是一个集成 Diffusion 与 Segment Anything Model 的 AIGC 设计工具/,
      /于 2024 年 12 月温哥华现场「创造性人工智能」session5&amp;6 进行论文演讲/,
      /MiniMax Hub｜Agent Harness/,
      /海螺 AI/,
      /AI 产品经理｜Agent Harness · AI Evals · AI‑Native Product/,
      /class="resume-tags"><span>Agent Loop &amp; Tool Use<\/span><span>Context Engineering<\/span><span>Vibe Coding<\/span><span>多模态 Agent<\/span><span>Agent 产品体验设计<\/span>/,
      /class="resume-paragraph-marker resume-paragraph-marker--bullet">·<\/span>/,
      /class="resume-paragraph-marker resume-paragraph-marker--label">问题：<\/span>/,
      /class="resume-paragraph-marker resume-paragraph-marker--label">落地：<\/span>/,
      /Context Engineering/,
      /Agent 产品体验设计/,
      /聚焦 Agent 产品体验、真实用户数据闭环与多模态产品化/,
      /以用户研究、UI\/UX、AI 技术与数据分析，将模型、工具等复杂能力转化为可控、可介入的任务体验/,
      /哥伦比亚大学｜计算机设计硕士（交叉学科）/,
      /多模态 Agent 创作主链路/,
      /<strong>agent-first 创作闭环<\/strong>/,
      /子任务层级/,
      /Agent 信息降噪与可控性/,
      /长任务与子任务协作过程/,
      /过程信息的<strong>展示、隐藏与打断规则<\/strong>/,
      /仅展示需用户理解或介入的信息/,
      /Agent Eval 基建/,
      /原 Benchmark 仅模拟重点任务、由人工比较最终产物/,
      /品类负责人复盘线上记录依赖离线表/,
      /传统日志将对话、任务、素材与多媒体产物割裂/,
      /从 0 到 1 主导产品方案：包括评测、信息架构及关键交互/,
      /用户对话session整合为可查看、可筛选、可回放的评测资产/,
      /<strong>11 个信号<\/strong>初筛 500 条待评 Session／天/,
      /<strong>5 个评测维度、细化为 19 条可追溯 check 的 Rubric<\/strong>/,
      /<strong>LLM-as-a-Judge<\/strong> 初判，并结合人工复核与证据定位校准评分/,
      /问题：/,
      /落地：/,
      /replicate-ui-prototype/,
      /自动适配开发仓库组件、Design-spec 等规范，一键内网部署高保真 HTML 交互原型/,
      /项目级 AI 协作体系/,
      /将仓库规则、可执行 Skill、Agent 角色与 MCP 能力纳入需求、实现与验证流程/,
      /AIGC 基础体验与多模态模型落地/,
      /<strong>20\+前沿生成式模型 API<\/strong>/,
      /App 商业化体系重构/,
      /动态 A\/B 测试/,
      /<strong>全量上线首日增长超过 50%<\/strong>/,
    ],
  ];

  for (const [path, ...expectedPatterns] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    for (const expected of expectedPatterns) {
      assert.match(html, expected, path);
    }
    if (path.startsWith("/projects/")) {
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
      assert.equal(new Set(ids).size, ids.length, `${path} must not repeat HTML ids`);
    }
    if (path !== "/resume") {
      assert.doesNotMatch(html, /15201025762|1452549837@qq\.com/, path);
    }
    if (path === "/resume") {
      assert.doesNotMatch(
        html,
        /Human-in-the-Loop|Planning &amp; Reasoning|LLM-as-a-Judge &amp; Human Calibration|多 Agent 协作过程|MCP Tool 为需求、代码和验证提供共享上下文/,
        path,
      );
      assert.doesNotMatch(
        html,
        /网站公开版|打印版显示联系方式|Neural Information Processing Systems 2024 Creative AI Track|NeurIPS｜RECITYGEN|线上真实 Session 的 Agent Eval 基建|真实 Session Agent Evals|真实用户数据回流与 Agent 迭代|主修课程：|计算设计 硕士|分会场 session 5&amp;6 连续两天进行演讲|论文入选 NeurIPS|待评 case|高质量用户query|Agent／Knowledge/,
        path,
      );
      assert.doesNotMatch(
        html,
        /class="resume-paragraph-marker">\d+\.<\/span>/,
        path,
      );
    }
    assert.doesNotMatch(
      html,
      /gitlab|merge request|hilo-|mavis|139b4af|xaminim|user_id|ticket_id|\/Users\//i,
      path,
    );
    if (path === "/projects/agent-harness") {
      assert.match(html, /用户任务语义/, path);
      assert.match(html, /折叠与打断状态矩阵/, path);
      assert.match(html, /Confirm|Question|Error/, path);
      assert.doesNotMatch(html, /主导体验定义/, path);
      assert.doesNotMatch(html, /EVIDENCE MAP|KEY DECISION/, path);
      for (const chapter of [
        "01｜用户为什么会迷失",
        "02｜关键节点如何把决定权交还用户",
        "03｜Agent 如何从单一执行走向职责链",
        "04｜控制规则如何落到不同状态",
        "05｜画布上下文如何回流",
        "06｜真实行为如何进入质量闭环",
        "07｜结果与责任边界",
      ]) {
        assert.equal(
          (html.match(new RegExp(`<h2>${chapter}</h2>`, "g")) ?? []).length,
          1,
          chapter,
        );
      }
      for (const marker of ["计划与阶段", "待确认状态", "资产锚点与画布", "自动／询问模式与继续动作"]) {
        assert.match(html, new RegExp(marker), path);
      }
    }
    if (path === "/projects/session-eval") {
      assert.match(html, /完整 Session/, path);
      assert.match(html, /MiniMax Hub 产研团队/, path);
      assert.match(html, /评测维度/, path);
      assert.match(html, /组合筛选/, path);
      assert.match(html, /按规则汇总已确认结果/, path);
      assert.match(html, /session-eval-batch-overview\.webp/, path);
      assert.match(html, /eval工作台筛选filter\.webp/, path);
      assert.match(html, /生成产物查看\.webp/, path);
      const evidenceSource = await readFile(new URL("../app/project-evidence.tsx", import.meta.url), "utf8");
      assert.match(evidenceSource, /session-eval-session-detail\.webp/, path);
      assert.match(evidenceSource, /对话产物筛选\.webp/, path);
      assert.match(html, /批次总览/, path);
      assert.match(html, /Session 详情/, path);
      assert.match(html, /人工复核与校准/, path);
      assert.doesNotMatch(html, /工作台筛选／回放截图位置|Check／Evidence 真实截图位置/, path);
      assert.doesNotMatch(html, /EVIDENCE MAP|KEY DECISION/, path);
      assert.doesNotMatch(html, /PRODUCT NARRATIVE|WHAT ARE WE EVALUATING|机械派生|Knowledge/, path);
      assert.doesNotMatch(html, /CASE STUDY ·/, path);
      assert.doesNotMatch(html, /业务负责人可以|业务负责人先/, path);
    }
    if (path === "/projects/ai-native-delivery") {
      assert.match(html, /先判断不确定性，再选择协作路径/, path);
      assert.match(html, /ROUTE A · PROTOTYPE/, path);
      assert.match(html, /ROUTE B · PROJECT HARNESS/, path);
      assert.match(html, /SHARED PRODUCT &amp; VISUAL CONTRACT/, path);
      assert.match(html, /Semantic Token 与 Light \/ Dark/, path);
      assert.match(html, /视觉修改不越过功能逻辑/, path);
      assert.match(html, /项目级 AI 协作体系/, path);
      assert.match(html, /项目规则/, path);
      assert.match(html, /MCP Tool/, path);
      assert.match(html, /把复杂消息流重组为用户可理解的执行过程/, path);
      assert.match(html, /Review、MR Gate 与回滚属于该团队体系的工程背景/, path);
      for (const prototype of [
        "/evidence/ai-native/cases/chat-message-redesign.html",
        "/evidence/ai-native/cases/mode-selector-v2.html",
        "/evidence/ai-native/cases/mention-popover-redesign.html",
      ]) {
        assert.match(html, new RegExp(`src="${prototype.replaceAll("/", "\\/")}"`), prototype);
        const source = await readFile(new URL(`../public${prototype}`, import.meta.url), "utf8");
        assert.match(source, /<title>/, prototype);
      }
      assert.doesNotMatch(html, /可运行原型与边界状态截图位置|REAL SCREENSHOT/, path);
      assert.doesNotMatch(html, /EVIDENCE MAP|KEY DECISION/, path);
      assert.doesNotMatch(html, /无人参与的全自动发布|六段式交付链|AI-Native 六步交付流程|不可自动化的三个决策闸门/, path);
      for (const chapter of [
        "01｜为什么直接 Vibe Coding 成本高",
        "02｜先判断不确定性，再选择协作路径",
        "03｜路线 A：HTML 原型降低决策成本",
        "04｜路线 B：视觉约束如何进入项目级 Harness",
        "05｜结果与责任边界",
      ]) {
        assert.equal(
          (html.match(new RegExp(`<h2>${chapter}</h2>`, "g")) ?? []).length,
          1,
          chapter,
        );
      }
      const chapterPositions = [
        "为什么直接 Vibe Coding 成本高",
        "先判断不确定性，再选择协作路径",
        "路线 A：HTML 原型降低决策成本",
        "路线 B：视觉约束如何进入项目级 Harness",
        "结果与责任边界",
      ].map((chapter) => html.indexOf(chapter));
      assert.ok(chapterPositions.every((position) => position >= 0), path);
      assert.deepEqual(chapterPositions, [...chapterPositions].sort((a, b) => a - b), path);
    }
    if (path === "/projects/multimodal-creation") {
      assert.doesNotMatch(html, /RECITYGEN|NeurIPS|SAM/, path);
      assert.doesNotMatch(html, /EVIDENCE MAP|KEY DECISION/, path);
      assert.match(html, /多模态内容创作/, path);
      assert.match(html, /multimodal-hailuo-tools\.webp/, path);
      assert.match(html, /multimodal-hub-canvas\.webp/, path);
      assert.match(html, /多宫格分镜/, path);
      assert.match(html, /海螺 Agent/, path);
      assert.match(html, /创作音乐/, path);
      assert.doesNotMatch(html, /这不是把两个产品混成一个项目|海螺 AI × MiniMax Hub|Agent、Canvas、资产引用与持续创作上下文|20\+ 款生成式模型 API 在产品层/, path);
      assert.doesNotMatch(html, /INPUT 输入素材|EDIT 局部编辑|COMPOSE 资产编排/, path);
      for (const chapter of [
        "01｜为什么模型能力需要 Agent 化产品表达",
        "02｜模型能力如何成为 Agent 可调用的创作路径",
        "03｜按创作动作组织能力",
        "04｜连续创作如何验证",
        "05｜能力矩阵与工具证据",
        "06｜验收标准与项目边界",
      ]) {
        assert.equal(
          (html.match(new RegExp(`<h2>${chapter}</h2>`, "g")) ?? []).length,
          1,
          chapter,
        );
      }
    }
    if (path === "/resume") {
      assert.match(html, /RECITYGEN/, path);
      assert.ok(
        html.indexOf("Agent Eval 基建") < html.indexOf("多模态 Agent 创作主链路"),
        "the real-session eval module must lead the MiniMax Hub modules",
      );
    }
  }
});

test("keeps the approved resume presentation tokens", async () => {
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
  const page = await readFile(new URL("../app/resume/page.tsx", import.meta.url), "utf8");

  for (const token of [
    "--resume-name-size: 38px",
    "--resume-summary-size: 11.5px",
    "--resume-body-size: 11.5px",
    "--resume-section-label-width: 66px",
    "--resume-section-gap: 12px",
    "--resume-section-padding-y: 10px",
    "--resume-item-gap: 16px",
    "--resume-group-gap: 6px",
    "--resume-paragraph-gap: 3px",
    "grid-template-columns: 24px 1fr",
    "column-gap: 6px",
    "white-space: nowrap",
  ]) {
    assert.match(css, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), token);
  }

  assert.match(css, /\.resume-header \{[\s\S]*border-bottom: 1px solid var\(--ink\);/);
  assert.match(css, /\.resume-sheet > \.resume-section:last-child \{[\s\S]*border-bottom: 0;/);
  assert.match(css, /\.resume-item--representative-project h3 \{[\s\S]*font-size: var\(--resume-module-title-size\);[\s\S]*font-weight: 700;[\s\S]*line-height: 1\.35;/);
  assert.match(css, /\.resume-paragraph-marker \{[\s\S]*font: 700 12px/);
  assert.match(css, /\.resume-paragraph-marker--label \{[\s\S]*font-size: 11\.5px;/);
  assert.match(css, /\.education-list \{[\s\S]*gap: 3px;/);
  assert.match(css, /--resume-header-padding-top: 18px/);
  assert.match(css, /--resume-contact-height: 44px/);
  assert.match(css, /--resume-avatar-size: 68px/);
  assert.match(css, /\.resume-contact \{[\s\S]*display: flex;[\s\S]*justify-content: flex-start;[\s\S]*height: var\(--resume-contact-height\);/);
  assert.match(css, /\.resume-avatar \{[\s\S]*width: var\(--resume-avatar-size\);[\s\S]*height: var\(--resume-avatar-size\);[\s\S]*border: 0;/);
  assert.match(css, /@media print \{[\s\S]*\.resume-sheet \{[\s\S]*background: white;/);
  assert.doesNotMatch(css, /\.resume-contact::after/);
  assert.match(css, /@media print \{[\s\S]*\.resume-page \{[\s\S]*--resume-section-padding-y: 6px;[\s\S]*--resume-item-gap: 12px;[\s\S]*--resume-group-gap: 4px;[\s\S]*--resume-paragraph-gap: 2px;/);
  assert.match(page, /className="resume-item--representative-project"/);
});

test("keeps the interactive evidence catalogs complete", async () => {
  const source = await readFile(
    new URL("../app/project-evidence.tsx", import.meta.url),
    "utf8",
  );
  const content = await readFile(
    new URL("../app/content.ts", import.meta.url),
    "utf8",
  );

  const catalogStart = source.indexOf("const checkCatalog");
  const catalogEnd = source.indexOf("function toCheck", catalogStart);
  const checkCatalog = source.slice(catalogStart, catalogEnd);
  assert.equal(
    (checkCatalog.match(/\["(?:严重|次要)"/g) ?? []).length,
    19,
    "Session-Eval must keep exactly 19 checks",
  );

  assert.match(content, /export const aiNativeDeliveryModel/);
  assert.equal((content.match(/label: "ROUTE [AB] · (?:PROTOTYPE|PROJECT HARNESS)"/g) ?? []).length, 2);
  assert.equal((content.match(/title: "(?:Semantic Token 与 Light \/ Dark|复用 shadcn 与统一图标体系|灰阶、热区与嵌套圆角|视觉修改不越过功能逻辑)"/g) ?? []).length, 4);
  assert.match(source, /aiNativeDeliveryModel\.tracks/);
  assert.match(source, /aiNativeDeliveryModel\.constraints/);
  assert.match(source, /aiNativeDeliveryModel\.prototypeCases/);
  assert.match(source, /复核与校准/);
  assert.match(source, /按规则汇总已确认结果/);
});

test("uses the custom not-found page", async () => {
  const response = await render("/projects/not-a-project");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /这条路径还没有项目/);
});
