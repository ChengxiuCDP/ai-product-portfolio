import { access, readFile } from "node:fs/promises";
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
  "404.html",
  "assets",
  "evidence/session-eval-batch-overview.webp",
  "evidence/session-eval-session-detail.webp",
  "evidence/ai-native/cases/chat-message-redesign.html",
];

for (const item of required) await access(join(outputDir, item));

const htmlFiles = [
  "index.html",
  "resume/index.html",
  "projects/agent-harness/index.html",
  "projects/session-eval/index.html",
  "projects/multimodal-creation/index.html",
  "projects/ai-native-delivery/index.html",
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

console.log(`Verified ${htmlFiles.length} static routes and referenced assets.`);
