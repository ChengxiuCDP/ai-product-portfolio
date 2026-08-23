import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Part A 冻结构建产物：不在作品集内手工编辑，也不参与本仓 lint。
    "public/more-work/deepseek-harness-session-eval/viewer/**",
  ]),
]);

export default eslintConfig;
