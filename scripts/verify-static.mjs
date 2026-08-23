import { createHash } from "node:crypto";
import { access, readFile, readdir } from "node:fs/promises";
import { join, resolve } from "node:path";

const root = resolve(new URL("..", import.meta.url).pathname);
const outputDir = join(root, process.env.STATIC_OUT_DIR ?? "dist/pages");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const required = [
  "index.html",
  "resume/index.html",
  "projects/agent-harness/index.html",
  "projects/session-eval/index.html",
  "projects/multimodal-creation/index.html",
  "projects/ai-native-delivery/index.html",
  "more-work/deepseek-harness-session-eval/index.html",
  "research/deepseek-harness-session-eval/index.html",
  "research/dsh-plugin-hub/index.html",
  "404.html",
  "assets",
  "evidence/session-eval-batch-overview.webp",
  "evidence/session-eval-session-detail.webp",
  "evidence/ai-native/cases/chat-message-redesign.html",
  "more-work/deepseek-harness-session-eval/viewer/static-viewer.html",
  "more-work/deepseek-harness-session-eval/viewer/data/manifest.json",
  "more-work/deepseek-harness-session-eval/viewer/data/sessions.json",
  "more-work/deepseek-harness-session-eval/viewer/data/validation-report.json",
];

for (const item of required) await access(join(outputDir, item));

const htmlFiles = [
  "index.html",
  "resume/index.html",
  "projects/agent-harness/index.html",
  "projects/session-eval/index.html",
  "projects/multimodal-creation/index.html",
  "projects/ai-native-delivery/index.html",
  "more-work/deepseek-harness-session-eval/index.html",
  "research/deepseek-harness-session-eval/index.html",
  "research/dsh-plugin-hub/index.html",
];
const pathPattern = /\b(?:href|src)=['"]([^'"]+)['"]/g;

for (const file of htmlFiles) {
  const html = await readFile(join(outputDir, file), "utf8");
  if (/localhost|\.wrangler|\/tmp\//i.test(html)) throw new Error(`Private/runtime reference in ${file}`);
  for (const match of html.matchAll(pathPattern)) {
    const value = match[1];
    if (!value.startsWith(basePath + "/") || value.startsWith("//")) continue;
    const relativePath = value.slice(basePath.length + 1).split(/[?#]/, 1)[0];
    if (!relativePath || relativePath.startsWith("#")) continue;
    await access(join(outputDir, relativePath));
  }
}

const sessionEval = await readFile(join(outputDir, "projects/session-eval/index.html"), "utf8");
for (const phrase of ["批次总览", "Session 详情", "check-explorer", "check-detail"]) {
  if (!sessionEval.includes(phrase)) throw new Error(`Session-Eval marker missing: ${phrase}`);
}

const moreWork = await readFile(
  join(outputDir, "more-work/deepseek-harness-session-eval/index.html"),
  "utf8",
);
for (const phrase of [
  "DeepSeek Harness 真实 Session 评测",
  "C8 静态 Session Viewer",
  "真实 Session 评分复盘",
  `href="${basePath}/research/deepseek-harness-session-eval"`,
  `src="${basePath}/more-work/deepseek-harness-session-eval/viewer/static-viewer.html#/session-eval/8"`,
]) {
  if (!moreWork.includes(phrase)) throw new Error(`More Work marker missing: ${phrase}`);
}
for (const phrase of [
  "PROJECT CONTENT",
  "项目内容",
  "C8 · 静态只读快照",
  "来源项目 / SESSION-EVAL",
  "面向通用 Agent Session 的评测工作台",
]) {
  if (moreWork.includes(phrase)) throw new Error(`Removed More Work marker found: ${phrase}`);
}

const research = await readFile(
  join(outputDir, "research/deepseek-harness-session-eval/index.html"),
  "utf8",
);
for (const phrase of [
  "DeepSeek Harness 真实 Session 评测",
  "C4.4 偷换目标",
  "2 + 2 + 2 + 1 + 2",
  "54",
  "1120",
  "716",
  `href="${basePath}/projects/session-eval"`,
]) {
  if (!research.includes(phrase)) throw new Error(`Research marker missing: ${phrase}`);
}

for (const phrase of [
  "C7",
  "8442d25c",
  "#1010",
  "#1031",
  "pilot_seed_30",
  "/Users/",
  "Reasoning",
]) {
  if (research.includes(phrase)) throw new Error(`Private Research marker found: ${phrase}`);
}

const hub = await readFile(
  join(outputDir, "research/dsh-plugin-hub/index.html"),
  "utf8",
);
for (const phrase of [
  "DeepSeek Harness 插件发现站（dsh-plugin hub）",
  'href="https://dsh-plugin-hub-3t7.pages.dev"',
  "PR #1051",
  "INVALID_TOOL_OUTPUT",
  "7,948",
  "质量分层",
  "质量分构成（0–100）",
  "功能位拥挤与真空",
  "发现通道上缺的一层",
  "下一步路线图",
]) {
  if (!hub.includes(phrase)) throw new Error(`dsh-plugin hub marker missing: ${phrase}`);
}
for (const phrase of ["官方收录", "/Users/", "Reasoning", "等待发布", "按叙事链", "写在这里"]) {
  if (hub.includes(phrase)) throw new Error(`Private hub marker found: ${phrase}`);
}


const viewerDir = join(outputDir, "more-work/deepseek-harness-session-eval/viewer");
const viewerDataDir = join(viewerDir, "data");
const EXPECTED_MANIFEST_SHA256 =
  "bdf8ab8dc66b84f76771f50cd7d00bd4ace03e2027a2d28adf4094efa2526355";
const EXPECTED_CONTENT_HASH =
  "aa0d1cff497f2693b1764da643aeb1d59950fddc32ee392b8f8dbdc06a9b1316";
const VIEWER_PRIVATE_MARKERS = [
  "C7",
  "8442d25c",
  "#1010",
  "#1031",
  "pilot_seed_30",
  "/Users/",
  "Reasoning",
  "Hub pilot",
  "hub_pilot",
  "hub-pilot",
];

const sha256 = async (file) => createHash("sha256").update(await readFile(file)).digest("hex");

const viewerManifest = JSON.parse(await readFile(join(viewerDataDir, "manifest.json"), "utf8"));
if ((await sha256(join(viewerDataDir, "manifest.json"))) !== EXPECTED_MANIFEST_SHA256) {
  throw new Error("Viewer manifest SHA-256 does not match the accepted package");
}
if (viewerManifest.schema_version !== "dsh-session-eval-public-v1") {
  throw new Error(`Viewer schema mismatch: ${viewerManifest.schema_version}`);
}
if (viewerManifest.session_count !== 50) {
  throw new Error(`Viewer session count mismatch: ${viewerManifest.session_count}`);
}
if (viewerManifest.content_hash !== EXPECTED_CONTENT_HASH) {
  throw new Error("Viewer content hash does not match the accepted package");
}
for (const [name, expectedHash] of Object.entries(viewerManifest.files)) {
  if (name.includes("..") || name.startsWith("/")) throw new Error(`Unsafe viewer file entry: ${name}`);
  const actual = await sha256(join(viewerDataDir, name));
  if (actual !== expectedHash) throw new Error(`Viewer file hash mismatch: ${name}`);
}

const viewerIndex = JSON.parse(await readFile(join(viewerDataDir, "sessions.json"), "utf8"));
if (!Array.isArray(viewerIndex.sessions) || viewerIndex.sessions.length !== 50) {
  throw new Error("Viewer index does not contain 50 sessions");
}

const viewerHtml = await readFile(join(viewerDir, "static-viewer.html"), "utf8");
for (const phrase of VIEWER_PRIVATE_MARKERS) {
  if (viewerHtml.includes(phrase) || moreWork.includes(phrase)) {
    throw new Error(`Private marker "${phrase}" found in More Work page or Viewer shell`);
  }
}
for (const file of (await readdir(viewerDataDir)).filter((name) => name.endsWith(".json"))) {
  const text = await readFile(join(viewerDataDir, file), "utf8");
  for (const phrase of VIEWER_PRIVATE_MARKERS) {
    if (text.includes(phrase)) throw new Error(`Private marker "${phrase}" found in viewer data: ${file}`);
  }
}

console.log(`Verified ${htmlFiles.length} static routes and referenced assets.`);
console.log(`Verified frozen viewer package: schema ${viewerManifest.schema_version}, ${viewerManifest.session_count} sessions, content hash ${viewerManifest.content_hash.slice(0, 12)}...`);
