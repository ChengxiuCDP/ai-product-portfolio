export type MoreWorkViewerArtifact = {
  kind: "embeddedViewer";
  id: string;
  title: string;
  /** 同源静态工作台路径，不含 hash 路由 */
  path: string;
  /** 验收 schema，与 Part A 数据包 manifest 一致 */
  schema: string;
  /** 验收 content hash，与 Part A 数据包 manifest 一致 */
  hash: string;
};

export type MoreWorkResearchArtifact = {
  kind: "research";
  id: string;
  label: string;
  title: string;
  description: string;
  /** 内部 Research 路由 */
  href: string;
};

export type MoreWorkArtifact = MoreWorkViewerArtifact | MoreWorkResearchArtifact;

export type MoreWorkProjectBase = {
  index: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
};

export type MoreWorkContainerProject = MoreWorkProjectBase & {
  /** 站内项目容器页 */
  kind: "container";
  route: string;
  artifacts: MoreWorkArtifact[];
};

export type MoreWorkNarrativeProject = MoreWorkProjectBase & {
  /** 站内叙事页（复用 Research 页面架构） */
  kind: "narrative";
  route: string;
};

export type MoreWorkProject = MoreWorkContainerProject | MoreWorkNarrativeProject;

export const deepSeekHarnessProject: MoreWorkContainerProject = {
  index: "01",
  slug: "deepseek-harness-session-eval",
  kind: "container",
  title: "DeepSeek Harness 真实 Session 评测",
  category: "Agent Evaluation · Personal Research",
  summary:
    "通过 50 条合成 Session 与一条真实长程 Trace，检查评测工作台和现有 Rubric 对 coding-agent 的适用边界。",
  route: "/more-work/deepseek-harness-session-eval",
  artifacts: [
    {
      kind: "embeddedViewer",
      id: "c8-viewer",
      title: "C8 静态 Session Viewer",
      path: "/more-work/deepseek-harness-session-eval/viewer/static-viewer.html",
      schema: "dsh-session-eval-public-v1",
      hash: "aa0d1cff497f2693b1764da643aeb1d59950fddc32ee392b8f8dbdc06a9b1316",
    },
    {
      kind: "research",
      id: "real-session-review",
      label: "真实 Session · 评分复盘",
      title: "真实 Session 评分复盘",
      description:
        "Judge 命中 C4.4 偷换目标，但固定的 minor 严重度与聚合规则仍然得到 9 分。",
      href: "/research/deepseek-harness-session-eval",
    },
  ],
};

export const dshPluginHubProject: MoreWorkNarrativeProject = {
  index: "02",
  slug: "dsh-plugin-hub",
  kind: "narrative",
  title: "DeepSeek Harness 插件发现站（dsh-plugin hub）",
  category: "Agent Tooling · Open Source",
  summary:
    "对 dsh-plugin 生态做全量普查、质量评分与功能聚类，用一句话描述需求即可获得可解释的插件推荐。",
  route: "/research/dsh-plugin-hub",
};

export const moreWorkProjects: MoreWorkProject[] = [
  deepSeekHarnessProject,
  dshPluginHubProject,
];
