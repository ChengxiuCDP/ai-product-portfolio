export type HubFact = {
  value: string;
  label: string;
};

export type HubEvidenceItem = {
  label: string;
  quote: string;
  description: string;
};

export type HubReasonItem = {
  index: string;
  title: string;
  description: string;
};

export type HubTimelineItem = {
  index: string;
  title: string;
  description: string;
};

export type HubLink = {
  label: string;
  href: string;
};

export type HubScoreRow = {
  dimension: string;
  score: string;
  result: string;
};

export type HubGrowthPoint = {
  label: string;
  value: number;
};

export type HubGapItem = {
  label: string;
  value: number;
  display: string;
};

export type HubLayer = {
  label: string;
  items: string[];
  note: string;
  highlight?: boolean;
};

export type HubScoreSegment = {
  label: string;
  value: string;
  width: number;
};

export type HubScopeStep = {
  index: string;
  label: string;
  value: number;
  note: string;
};

export type HubCaseContent = {
  route: string;
  title: string;
  eyebrow: string;
  heroSummary: string;
  heroMeta: string;
  /** 线上产品跳转卡：唯一外部入口，新窗口打开 */
  product: {
    href: string;
    label: string;
    title: string;
    description: string;
  };
  facts: HubFact[];
  problem: {
    title: string;
    paragraphs: string[];
    evidence: HubEvidenceItem[];
    growth: {
      title: string;
      caption: string;
      points: HubGrowthPoint[];
    };
    gaps: {
      title: string;
      caption: string;
      crowded: HubGapItem[];
      empty: HubGapItem[];
    };
  };
  judgment: {
    title: string;
    paragraphs: string[];
    layers: {
      title: string;
      caption: string;
      stages: HubLayer[];
    };
    conclusion: string;
  };
  decisions: {
    title: string;
    description: string;
    items: HubReasonItem[];
    scoreSegments: {
      title: string;
      caption: string;
      segments: HubScoreSegment[];
    };
  };
  evidence: {
    title: string;
    description: string;
    scope: {
      title: string;
      caption: string;
      steps: HubScopeStep[];
    };
    links: HubLink[];
  };
  validation: {
    title: string;
    description: string;
    score: {
      label: string;
      equation: string;
      total: string;
      rows: HubScoreRow[];
    };
    milestones: HubTimelineItem[];
    roadmap: {
      title: string;
      caption: string;
      items: HubReasonItem[];
    };
  };
};

export const hubCase: HubCaseContent = {
  route: "/research/dsh-plugin-hub",
  title: "DeepSeek Harness 插件发现站（dsh-plugin hub）",
  eyebrow: "MORE WORK / DSH-PLUGIN HUB · 个人开源探索",
  heroSummary:
    "DeepSeek Harness 开源数日，GitHub topic「dsh-plugin」的仓库数量快速上涨到 7,948（8.19 快照）。发现通道却停在列表与 star 排序：只回答「有什么」，不回答「哪个才是合适的」。这个项目补上了缺失的一层——质量分层与可解释推荐。",
  heroMeta: "个人主导 · AI 协作开发 · 数据来自公开 GitHub",
  product: {
    href: "https://dsh-plugin-hub-3t7.pages.dev",
    label: "线上产品 / DSH-PLUGIN HUB",
    title: "DeepSeek Harness 插件发现站",
    description:
      "输入一句话需求，即可获得可解释的插件推荐；数据来自每日更新的全量普查，站点与插件仓库均为公开。",
  },
  facts: [
    { value: "7,948", label: "8.19 快照 · topic 仓库数" },
    { value: "92%", label: "仓库不足 10 星" },
    { value: "15.5%", label: "仓库没有许可证" },
  ],
  problem: {
    title: "生态爆发了，发现通道没跟上",
    paragraphs: [
      "DeepSeek Harness 开源数日，GitHub topic「dsh-plugin」的仓库数量快速上涨：8.15 晨 3,351，8.15 晚 3,804，8.16 达到 4,770，8.19 全量普查快照为 7,948，三天净增 3,178，单日新增还在加快。",
      "但发现通道还是三样老东西：静态精选列表（约 580 条、靠人工 PR 更新）、站内市场（目录式浏览）、按 star 排序的搜索。它们全部只回答「有什么」，没有一个回答「哪个才是合适的」。",
    ],
    evidence: [
      {
        label: "裂缝 01 · 入口分裂",
        quote:
          "两个 awesome 列表并存（8.4 与 8.13 各一个），topic 还自发裂出 dsh-plugins 变体（427 个仓库）。",
        description: "发现入口本身是分散的，新用户不知道该看哪一份。",
      },
      {
        label: "裂缝 02 · 榜单纯度",
        quote:
          "星标榜里混着 2021 年创建的 yao、GPT 生图导航站等只迁移了 tag 标签的项目，合计带入约 2.3 万星，对生态没有贡献。",
        description: "按 star 排序会奖励只是贴了 topic 标签的老项目，而不是生态贡献。",
      },
      {
        label: "裂缝 03 · 注意力错配",
        quote:
          "92% 仓库不足 10 星，而真空区里认真做工程的项目（轨迹治理、审批门控记忆、插件评测）只有 2–18 星。",
        description: "认真做基建的项目被淹没在长尾里。",
      },
    ],
    growth: {
      title: "topic「dsh-plugin」仓库数增长",
      caption: "四次快照：3,351 → 3,804 → 4,770 → 7,948。",
      points: [
        { label: "8.15 晨", value: 3351 },
        { label: "8.15 晚", value: 3804 },
        { label: "8.16", value: 4770 },
        { label: "8.19 快照", value: 7948 },
      ],
    },
    gaps: {
      title: "功能位拥挤与真空",
      caption: "拥挤功能位重复造轮子，关键功能位没有人做。",
      crowded: [
        { label: "余额卡", value: 12, display: "12+" },
        { label: "宠物", value: 12, display: "12" },
        { label: "视觉桥", value: 5, display: "5+" },
      ],
      empty: [
        { label: "新手引导", value: 0, display: "0" },
        { label: "插件冲突体检", value: 0, display: "0" },
        { label: "审批人侧 UX", value: 0, display: "0" },
      ],
    },
  },
  judgment: {
    title: "缺的不是更多列表，是「质量分层 + 可解释推荐」",
    paragraphs: [
      "用户的真实问题不是「找不到插件」，而是「不敢装」：安装插件等于在本机以自己的权限运行第三方代码，而生态里 15.5% 仓库没有许可证、4% 是 NOASSERTION。",
      "推荐系统必须自带信任信号，同时说明「为什么推荐它」。纯 star 排序方案（包括已有的 dsh-find-plugin）没有这一层。",
    ],
    layers: {
      title: "发现通道上缺的一层",
      caption: "中间一层是这个项目补上的：把信任信号变成推荐前的质量分层。",
      stages: [
        {
          label: "现在的发现通道",
          items: ["精选列表", "站内市场", "star 排序"],
          note: "只回答「有什么」",
        },
        {
          label: "质量分层 · 本项目补上的层级",
          items: ["可安装吗", "被精选收录过吗", "许可证干净吗", "还在活跃吗"],
          note: "把信任信号变成质量分层",
          highlight: true,
        },
        {
          label: "可解释推荐",
          items: ["为什么推荐它"],
          note: "每次推荐都说明理由",
        },
      ],
    },
    conclusion: "所以最终选择做「质量分层 + 可解释推荐」，而不是第 N 个列表或市场。",
  },
  decisions: {
    title: "五个关键决策",
    description:
      "下面五个决策决定了产品形态、检索方式、数据新鲜度、质量口径和排序公式。",
    items: [
      {
        index: "01",
        title: "插件形态 vs 独立网站",
        description:
          "网站每次推荐都要调用模型接口、消耗个人额度，用户还要离开 DSH；插件形态下，推荐就是 Agent 自己那一轮思考，不额外消耗额度，还能直接给出 dsh plugin add 命令。所以插件作为主形态，网站保留为可访问的产品演示。",
      },
      {
        index: "02",
        title: "规则引擎 vs embedding",
        description:
          "插件语料是开发者的功能描述，字面直白，关键词聚类 1 秒内就能完成可解释的分组；向量检索需要 1GB 以上的模型或接口费用，结果也不可解释。所以先用规则引擎，把 embedding 留作升级路径。",
      },
      {
        index: "03",
        title: "每日索引 + 实时合并 vs 纯实时",
        description:
          "GitHub Search 限流 10–30 次/分，单查询上限 1000 条，纯实时必然撞上限。所以每天离线构建全量索引（包含开销最大的 dsh.bundle 探测与评分），查询时再叠加一次 gh 实时搜索兜底；没有 gh CLI 时自动降级到纯索引。",
      },
      {
        index: "04",
        title: "质量分（0–100）",
        description:
          "精选收录 +30；声明 dsh.bundle +25；宽松许可证 +15（NOASSERTION 记 0 并标红、没有许可证扣 10）；星标按对数折算最高 +20；7 天内活跃 +10。每个低质量信号转成风险徽章，而不是默默扣分。",
      },
      {
        index: "05",
        title: "排名公式与中文查询的坑",
        description:
          "第一版把中文查询当成整串 token，整句匹配必然落空，推荐退化成全站高分榜。实测发现后改为 CJK 二元组切分 + 20 条同义别名映射（手机→移动、图片→视觉）。第一版的问题与修复对照完整保留在仓库里。",
      },
    ],
    scoreSegments: {
      title: "质量分构成（0–100）",
      caption: "对应决策 04：每一项都写进推荐结果，低质量信号以徽章显示。",
      segments: [
        { label: "精选收录", value: "+30", width: 30 },
        { label: "dsh.bundle", value: "+25", width: 25 },
        { label: "宽松许可证", value: "+15", width: 15 },
        { label: "星标（对数折算）", value: "≤+20", width: 20 },
        { label: "7 天内活跃", value: "+10", width: 10 },
      ],
    },
  },
  evidence: {
    title: "全量数据，不是抽样印象",
    description:
      "三次递进的数据工作：top20 深析回答「头部是谁」，595 条精选列表去重地图回答「拥挤与真空」，3,804 仓库全量普查回答「真实结构与错配」。普查用「日期桶 + 星标区间」两个维度切片，绕过 API 单查询 1000 条的上限。",
    scope: {
      title: "三次数据工作的范围递进",
      caption: "从头部深析扩大到全量普查，每一步回答不同的问题。",
      steps: [
        { index: "01", label: "top20 深析", value: 20, note: "头部是谁" },
        { index: "02", label: "595 条精选列表去重地图", value: 595, note: "拥挤与真空" },
        { index: "03", label: "3,804 仓库全量普查", value: 3804, note: "真实结构与错配" },
      ],
    },
    links: [
      { label: "top20 深析 · 飞书文档", href: "https://my.feishu.cn/docx/HOhFdq9H7oxzS1xzDa3czrHcnDb" },
      { label: "去重地图 · 飞书文档", href: "https://my.feishu.cn/docx/XIF2dQWiQotfBlxSTFXctHSxnfb" },
      { label: "全量普查 · 飞书文档", href: "https://my.feishu.cn/docx/IQMEdbg45oa8BWxBzs1cqAImnKh" },
      { label: "插件仓库 · GitHub", href: "https://github.com/ChengxiuCDP/dsh-plugin-advisor" },
      { label: "站点仓库 · GitHub", href: "https://github.com/ChengxiuCDP/dsh-plugin-hub" },
      { label: "生产站点", href: "https://dsh-plugin-hub-3t7.pages.dev" },
    ],
  },
  validation: {
    title: "功能位命中实测与工程验证",
    description:
      "功能位命中实测（2026-08-16，索引 4,770 仓库）：六组自然语言查询，Top3 全部命中正确功能簇。",
    score: {
      label: "六组自然语言查询",
      equation: "6 / 6",
      total: "Top3 全中",
      rows: [
        { dimension: "读图", score: "modlens", result: "视觉 / 读图" },
        { dimension: "终端界面", score: "dsh-TUI", result: "终端 / TUI / PTY" },
        { dimension: "手机看进度", score: "dsh-mobile-gate", result: "移动 / 远程 / 局域网" },
        { dimension: "余额用量", score: "dsh-usage-stats", result: "余额 / 用量 / 计费" },
        { dimension: "桌面宠物", score: "whale-girl", result: "宠物 / 陪伴" },
        { dimension: "审批批处理", score: "dsh-auto-approve", result: "安全 / 审批" },
      ],
    },
    milestones: [
      {
        index: "01",
        title: "每日索引 CI 上线",
        description:
          "每天自动重新抓取、评分、生成索引，并提交回插件仓库（首日自动提交 chore: refresh plugin index (2026-08-16)）。",
      },
      {
        index: "02",
        title: "精选列表 PR 已合并",
        description:
          "向 awesome-dsh-plugin 提交 PR #1051，已经合并（维护者按列表新的 data/plugins yml 格式收录）。这个列表由社区维护，不是官方发布渠道；官方至今没有 registry，发现入口只有 topic 约定。",
      },
      {
        index: "03",
        title: "站点每日自动部署",
        description:
          "GitHub Actions 每天抓取、评分、构建并部署到 Cloudflare Pages，线上数据从 8.16 更新到 8.19（7,948 个仓库）。配置过程排错三次 API token 权限：Cloudflare 权限列表里的 Pages 权限就叫「Pages」，不叫「Cloudflare Pages」，而且必须选择 Edit 级别。",
      },
      {
        index: "04",
        title: "质量问题的发现与修复",
        description:
          "并行 AI 会话实测时通过会话轨迹定位「工具执行成功但返回 INVALID_TOOL_OUTPUT」：根因是输出 schema 把可空字段声明成普通 string，代码对缺失值返回 null，DSH 落库校验拒绝。修复为 DSH 官方的可空写法 oneOf: [string, null]，同时修复质量分等于 0 时被误判为缺失的边界问题。",
      },
    ],
    roadmap: {
      title: "下一步路线图",
      caption: "每一项都先想清楚现在不做的原因，再决定什么时候启动。",
      items: [
        {
          index: "01",
          title: "embedding 语义检索",
          description:
            "插件语料目前以开发者的功能描述为主，字面直白，规则匹配足够覆盖；等语料的口语化程度上升后，再启用向量检索。",
        },
        {
          index: "02",
          title: "推荐反馈回路",
          description:
            "把用户「有用/没用」的信号回流进质量分，需要足够的真实查询量才有统计意义；目前先基于公开信号迭代。",
        },
        {
          index: "03",
          title: "与社区项目协作",
          description:
            "等工具和站点稳定运行一段时间，再与 dsh-find-plugin 等社区项目协作，把质量分层做成生态公共能力。",
        },
      ],
    },
  },
};
