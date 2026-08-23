import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(dirname(new URL(import.meta.url).pathname), "..");
const clientDir = join(root, "dist", "client");
const outputDir = join(root, process.env.STATIC_OUT_DIR ?? "dist/pages");
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const routes = [
  "/",
  "/about",
  "/resume",
  "/projects/agent-harness",
  "/projects/session-eval",
  "/projects/multimodal-creation",
  "/projects/ai-native-delivery",
  "/more-work/deepseek-harness-session-eval",
  "/research/deepseek-harness-session-eval",
  "/research/dsh-plugin-hub",
];

const require = createRequire(import.meta.url);
const workerPath = require.resolve("../dist/server/index.js");
const { default: worker } = await import(`${pathToFileURL(workerPath).href}?static-export=${Date.now()}`);

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });
await cp(clientDir, outputDir, { recursive: true });

function prefixRootPaths(html) {
  if (!basePath) return html;
  const escapedBasePath = basePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rootPath = new RegExp(`(\\b(?:href|src|content)=['"])\\/(?!\\/|${escapedBasePath.slice(1)}(?:\\/|['"]))`, "g");
  return html.replace(rootPath, `$1${basePath}/`);
}

for (const route of routes) {
  const response = await worker.fetch(
    new Request(`http://localhost${basePath}${route}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  if (!response.ok) throw new Error(`Failed to render ${route}: ${response.status}`);

  const html = prefixRootPaths(await response.text());
  const target = route === "/" ? join(outputDir, "index.html") : join(outputDir, route.slice(1), "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html, "utf8");
}

const notFound = await worker.fetch(
  new Request(`http://localhost${basePath}/not-found`, { headers: { accept: "text/html" } }),
  { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
  { waitUntil() {}, passThroughOnException() {} },
);
await writeFile(join(outputDir, "404.html"), prefixRootPaths(await notFound.text()), "utf8");
await writeFile(join(outputDir, ".nojekyll"), "", "utf8");

console.log(`Exported ${routes.length} routes to ${relative(root, outputDir)}`);
