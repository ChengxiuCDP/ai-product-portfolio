import assert from "node:assert/strict";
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
    ["/projects/agent-harness", /自主性、透明度和用户控制/],
    ["/projects/session-eval", /19 条故障式 Check/],
    ["/projects/multimodal-creation", /可控、可编辑/],
    ["/projects/ai-native-delivery", /从产品判断到可运行验证/],
    ["/resume", /联系方式见投递版简历/],
  ];

  for (const [path, expected] of routes) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, expected, path);
    assert.doesNotMatch(html, /15201025762|1452549837@qq\.com/, path);
  }
});

test("uses the custom not-found page", async () => {
  const response = await render("/projects/not-a-project");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /这条路径还没有项目/);
});
