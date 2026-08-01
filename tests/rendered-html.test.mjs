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
  assert.match(html, /让复杂 Agent/);
  assert.match(html, /Agent Harness 产品设计/);
  assert.match(html, /Agent 质量评测/);
  assert.match(html, /多模态内容创作/);
  assert.match(html, /AI-Native 产品交付/);
  assert.doesNotMatch(html, /gitlab|merge request|xaminim|user_id/i);
});

test("renders every project narrative and the public resume", async () => {
  const routes = [
    [
      "/projects/agent-harness",
      /执行状态体验契约/,
      /从技术日志到任务进度/,
      /联合推动体验定义与跨团队落地/,
      /V1 · EVENT-ORIENTED/,
    ],
    [
      "/projects/session-eval",
      /5 维 19 条故障式 Check/,
      /Trace → Decision/,
      /初筛只负责召回，不负责最终定罪/,
    ],
    [
      "/projects/multimodal-creation",
      /可控、可编辑、可恢复的创作路径/,
      /匿名多模态能力矩阵/,
    ],
    [
      "/projects/ai-native-delivery",
      /六段式交付链/,
      /共享上下文而不是孤立工具/,
      /AI-Native 六步交付流程/,
      /不可自动化的三个决策闸门/,
    ],
    [
      "/resume",
      /打印版显示联系方式/,
      /返回作品集/,
      /NeurIPS 2024｜Creative AI Track/,
      /RECITYGEN 是一个集成 Diffusion 与 Segment Anything Model 的 AIGC 设计工具/,
      /「创造性人工智能」分会场 session 5&amp;6 连续两天进行演讲/,
      /论文入选 NeurIPS/,
      /MiniMax Hub｜Agent Harness/,
      /海螺 AI/,
      /AI 产品经理｜Agent Harness · AI Evals · AI‑Native Product/,
      /class="resume-tags"><span>Agent Loop &amp; Tool Use<\/span><span>Context Engineering<\/span><span>Vibe Coding<\/span><span>多模态 Agent<\/span><span>Agent 产品体验设计<\/span>/,
      /class="resume-paragraph-marker">·<\/span>/,
      /class="resume-paragraph-marker">问题：<\/span>/,
      /class="resume-paragraph-marker">落地：<\/span>/,
      /Context Engineering/,
      /Agent 产品体验设计/,
      /多模态 Agent 创作主链路/,
      /agent-first 创作闭环/,
      /子任务层级/,
      /Agent 信息降噪与可控性/,
      /长任务与子任务协作过程/,
      /过程信息的展示、隐藏与打断规则/,
      /仅展示需用户理解或介入的信息/,
      /真实用户数据回流与 Agent 迭代/,
      /最终产物（outcome）/,
      /任务过程（trace）/,
      /评测标准（rubric）/,
      /11 个信号筛选待评 case/,
      /19 条可验证 check/,
      /LLM-as-a-Judge 初判与人工复核／校准/,
      /问题：/,
      /落地：/,
      /replicate-ui-prototype/,
      /项目级 AI 协作体系/,
      /将仓库规则、可执行 Skill、Agent 角色与 MCP 能力纳入需求、实现与验证流程/,
      /主修课程：/,
    ],
  ];

  for (const [path, ...expectedPatterns] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    for (const expected of expectedPatterns) {
      assert.match(html, expected, path);
    }
    assert.doesNotMatch(html, /15201025762|1452549837@qq\.com/, path);
    if (path === "/resume") {
      assert.doesNotMatch(
        html,
        /Human-in-the-Loop|Planning &amp; Reasoning|LLM-as-a-Judge &amp; Human Calibration|多 Agent 协作过程|MCP Tool 为需求、代码和验证提供共享上下文/,
        path,
      );
      assert.doesNotMatch(
        html,
        /Neural Information Processing Systems 2024 Creative AI Track|NeurIPS｜RECITYGEN|真实 Session Agent Evals/,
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
        "01｜业务场景与任务",
        "02｜诊断证据与核心矛盾",
        "03｜产品判断与方案取舍",
        "04｜验证方法",
        "05｜产品化",
        "06｜评测与迭代",
        "07｜结果与责任边界",
      ]) {
        assert.equal(
          (html.match(new RegExp(`<h2>${chapter}</h2>`, "g")) ?? []).length,
          1,
          chapter,
        );
      }
    }
    if (path === "/projects/session-eval") {
      assert.match(html, /评分方法对比/, path);
      assert.match(html, /评测维度/, path);
      assert.match(html, /同意命中/, path);
      assert.match(html, /初筛规则版本/, path);
      assert.doesNotMatch(html, /EVIDENCE MAP|KEY DECISION/, path);
      for (const chapter of [
        "01｜业务场景与任务",
        "02｜诊断证据与核心矛盾",
        "03｜产品判断与方案取舍",
        "04｜验证方法",
        "05｜产品化",
        "06｜评测与迭代",
        "07｜结果与责任边界",
      ]) {
        assert.equal(
          (html.match(new RegExp(`<h2>${chapter}</h2>`, "g")) ?? []).length,
          1,
          chapter,
        );
      }
    }
    if (path === "/projects/ai-native-delivery") {
      assert.match(html, /AI-Native 六步交付流程/, path);
      assert.match(html, /工具箱/, path);
      assert.match(html, /AI-Native 四层架构/, path);
      assert.doesNotMatch(html, /EVIDENCE MAP|KEY DECISION/, path);
      for (const chapter of [
        "01｜业务场景与任务",
        "02｜诊断证据与核心矛盾",
        "03｜产品判断与方案取舍",
        "04｜验证方法",
        "05｜产品化",
        "06｜评测与迭代",
        "07｜结果与责任边界",
      ]) {
        assert.equal(
          (html.match(new RegExp(`<h2>${chapter}</h2>`, "g")) ?? []).length,
          1,
          chapter,
        );
      }
    }
    if (path === "/projects/multimodal-creation") {
      assert.doesNotMatch(html, /RECITYGEN|NeurIPS|SAM/, path);
      assert.doesNotMatch(html, /EVIDENCE MAP|KEY DECISION/, path);
      for (const chapter of [
        "01｜业务场景与任务",
        "02｜诊断证据与核心矛盾",
        "03｜产品判断与方案取舍",
        "04｜验证方法",
        "05｜产品化",
        "06｜评测与迭代",
        "07｜结果与责任边界",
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
    "--resume-item-gap: 12px",
    "grid-template-columns: 24px 1fr",
    "column-gap: 6px",
    "white-space: nowrap",
  ]) {
    assert.match(css, new RegExp(token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")), token);
  }

  assert.match(css, /\.resume-header \{[\s\S]*border-bottom: 1px solid var\(--ink\);/);
  assert.match(css, /\.resume-sheet > \.resume-section:last-child \{[\s\S]*border-bottom: 0;/);
  assert.match(css, /\.resume-item--representative-project h3 \{[\s\S]*font-size: var\(--resume-module-title-size\);[\s\S]*font-weight: 700;[\s\S]*line-height: 1\.35;/);
  assert.match(page, /className="resume-item--representative-project"/);
});

test("keeps the interactive evidence catalogs complete", async () => {
  const source = await readFile(
    new URL("../app/project-evidence.tsx", import.meta.url),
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

  assert.match(source, /const deliverySteps = \[/);
  assert.match(source, /const architectureLayers = \[/);
  assert.match(source, /const toolStages = \[/);
  assert.match(source, /setScreeningRule/);
  assert.match(source, /三个无法回答的问题/);
});

test("uses the custom not-found page", async () => {
  const response = await render("/projects/not-a-project");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /这条路径还没有项目/);
});
