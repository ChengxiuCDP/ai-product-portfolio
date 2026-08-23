export type ProjectSection = {
  title: string;
  body: string[];
};

export type ProjectStatus = "已上线" | "已验证" | "探索";

export type EvidenceGroup = {
  id: string;
  title: string;
  purpose: string;
  status: ProjectStatus;
  assets?: {
    src: string;
    alt: string;
    caption: string;
    source: string;
    redaction: string;
    width: number;
    height: number;
    phase?: "initial" | "intermediate" | "current";
  }[];
};

export type DecisionComparison = {
  rejected: string;
  chosen: string;
  reason: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  period: string;
  role: string;
  summary: string;
  capabilities: string[];
  facts: { value: string; label: string }[];
  statusSummary: { label: string; status: ProjectStatus }[];
  ownership: string;
  coreDecision: string;
  outcome: string;
  evidenceGroups: EvidenceGroup[];
  decisionComparisons: DecisionComparison[];
  sections: ProjectSection[];
};

export type AiNativeTrack = {
  id: "prototype" | "project-harness";
  label: string;
  branch: string;
  title: string;
  summary: string;
  steps: { label: string; title: string }[];
  value: string;
};

export type AiNativeConstraint = {
  id: "tokens" | "components" | "hierarchy" | "safety";
  label: string;
  title: string;
  rule: string;
  risk: string;
  effect: string;
};

export type AiNativeRuleLayer = {
  id: "repo" | "app" | "client" | "package" | "service";
  depth: number;
  scope: string;
  covers: string;
  answers: string;
};

export const aiNativeDeliveryModel = {
  costItems: [
    { label: "01", title: "方向未定", description: "交互范式和信息层级还没有形成共同判断。" },
    { label: "02", title: "直接进仓库", description: "Agent 在真实组件和状态中大范围试错。" },
    { label: "03", title: "反复修改", description: "多轮沟通、Token 消耗和局部补丁持续累积。" },
    { label: "04", title: "回滚重来", description: "严重时需要撤销实现，再重新选择产品方向。" },
  ],
  tracks: [
    {
      id: "prototype",
      label: "ROUTE A · PROTOTYPE",
      branch: "是 · 先做原型",
      title: "低成本比较交互方向",
      summary: "复刻真实界面与设计语言，在不触碰项目逻辑的环境中生成可运行方案，让最终效果在工程化之前被体验和拍板。",
      steps: [
        { label: "01", title: "复刻当前界面" },
        { label: "02", title: "生成 2–3 个方向" },
        { label: "03", title: "一键部署内网" },
        { label: "04", title: "并排体验与拍板" },
      ],
      value: "减少错误方向进入项目代码后的 Token 消耗、多轮修改和回滚成本。",
    },
    {
      id: "project-harness",
      label: "ROUTE B · PROJECT HARNESS",
      branch: "必经 · 无论是否走过原型",
      title: "在真实仓库中受约束执行",
      summary: "当产品方向已经明确，难点从“选哪个方案”变成“不熟悉这块代码的人也不能改坏它”。Harness 的做法是：规则按目录深度自动叠加，任务按类型加载固定流程，产出再交给统一的检查。",
      steps: [
        { label: "01", title: "分层项目规则" },
        { label: "02", title: "Design Contract" },
        { label: "03", title: "任务 Skill / Agent" },
        { label: "04", title: "受约束实现与门禁" },
      ],
      value: "让每个人拿到的都是当前目录该有的上下文和红线，而不是先读完整个仓库才敢动手。",
    },
  ] satisfies AiNativeTrack[],
  prototypeCases: [
    {
      title: "Chat Message redesign",
      description: "把复杂消息流重组为用户可理解的执行过程。",
      src: "/evidence/ai-native/cases/chat-message-redesign.html",
    },
    {
      title: "Mode Selector v2",
      description: "在既有组件和 Design-spec 约束下比较交互范式。",
      src: "/evidence/ai-native/cases/mode-selector-v2.html",
    },
    {
      title: "Mention Popover redesign",
      description: "验证多组件联动与上下文入口是否成立。",
      src: "/evidence/ai-native/cases/mention-popover-redesign.html",
    },
  ],
  collaborationLayers: [
    { label: "01", title: "分层项目规则", description: "CLAUDE.md / AGENTS.md 按目录逐层叠加，定义架构、边界与执行红线。" },
    { label: "02", title: "Design Contract", description: "Token、组件、密度、状态与 UI 安全边界。" },
    { label: "03", title: "任务 Skill / Agent", description: "按任务类型加载固定流程，并由明确角色推进。" },
    { label: "04", title: "MCP Tool", description: "在授权边界内执行文件与服务动作。" },
    { label: "05", title: "门禁与验证", description: "类型、静态检查、测试与人工验收共同决定能否合入。" },
  ],
  ruleCascade: {
    label: "LAYERED RULES",
    title: "规则不是一份要背下来的大文档",
    mechanism: "同一个仓库同时住着桌面端、共享能力包和云服务；没有人能记住全部规范。Harness 的解法是让规则跟着目录走：改到哪一层，就自动带上这一层以上的全部约束。",
    inheritance: "下层只补充上层，不推翻上层；越深的规则越具体。",
    layers: [
      {
        id: "repo",
        depth: 0,
        scope: "仓库根",
        covers: "架构边界、依赖方向、通用命令与发布红线",
        answers: "在这个仓库里什么绝对不能做",
      },
      {
        id: "app",
        depth: 1,
        scope: "应用层",
        covers: "运行时生命周期、跨模块依赖与构建约束",
        answers: "这次改动会不会越过运行时边界",
      },
      {
        id: "client",
        depth: 2,
        scope: "桌面客户端",
        covers: "页面与模块组织、统一请求入口、配置与权限",
        answers: "新代码该放在哪里、数据该从哪个入口取",
      },
      {
        id: "package",
        depth: 2,
        scope: "共享能力包",
        covers: "画布等共享包的内部模型、事件与测试要求",
        answers: "改这里会影响哪些上层功能",
      },
      {
        id: "service",
        depth: 2,
        scope: "云服务",
        covers: "服务注册、接口生成与提交门禁",
        answers: "接口变更要同步生成和验证什么",
      },
    ] satisfies AiNativeRuleLayer[],
    effect: "这是“很多人和 Agent 能在同一个大仓库里并行 vibe coding”的前提：定位到要改的目录，就已经拿到该目录的正确上下文和红线，不依赖谁更熟悉这块历史代码。",
  },
  featureRun: {
    label: "RUN 01 · FEATURE",
    title: "一次功能改动如何穿过这五层",
    steps: [
      ["01", "需求进入"],
      ["02", "加载任务流程"],
      ["03", "叠加分层规则"],
      ["04", "实现与自测"],
      ["05", "质量检查"],
      ["06", "人工验收与合入"],
    ],
    note: "顺序本身就是约束：规则和流程在写代码之前加载，检查在合入之前发生，人只在需要产品判断的节点介入。",
  },
  uiRouting: {
    entry: {
      label: "入口",
      title: "先读 Design Contract",
      note: "所有 UI 需求都先拿到 token、组件与安全边界。",
    },
    gate: {
      label: "判断",
      question: "布局或信息层级是否改变？",
      bypass: "否：跳过原型，直接进入受约束执行。",
    },
    merge: {
      label: "合流",
      title: "回归用例与人工验收",
      note: "走过原型的方向也回到同一套受影响用例，不因此跳过验证。",
    },
    correction: "责任边界：个人主导的是这条路由里“要不要先做原型”的判断标准与原型分支；受约束执行、门禁与回滚属于研发主导的项目级体系。",
  },
  contractEnforcement: [
    {
      label: "存在形式",
      title: "写进项目规则与 UI 任务流程",
      description: "视觉约束不是一份需要人记住的设计文档，而是每次 UI 改动都会被读到的固定输入。",
    },
    {
      label: "加载时机",
      title: "命中 UI 任务时自动带上",
      description: "是否遵守不取决于个人当天有没有想起来，而取决于任务类型是否命中这条流程。",
    },
    {
      label: "检查方式",
      title: "越界改动在 diff 里可见",
      description: "UI 任务默认只允许出现样式与布局层的改动；handler、state 与协议变更一旦出现，就是需要单独说明的越界项。",
    },
  ],
  constraints: [
    {
      id: "tokens",
      label: "DESIGN TRUTH SOURCE",
      title: "Semantic Token 与 Light / Dark",
      rule: "颜色只引用 semantic token；主题通过 CSS 变量自动切换，不在组件里写硬编码色或 dark: 分支。",
      risk: "避免 Agent 在局部组件中创造新灰阶、品牌色和主题例外，导致全站视觉漂移。",
      effect: "把“看起来一致”转成可检索、可执行、可回归的工程约束。",
    },
    {
      id: "components",
      label: "COMPONENT CONTRACT",
      title: "复用 shadcn 与统一图标体系",
      rule: "先检查既有基础组件；Button、Input、Dialog 不重复创建，常规图标使用统一 lucide 尺寸与笔画。",
      risk: "避免同一功能出现多套组件语言、图标重量和交互状态。",
      effect: "让 Agent 优先组合真实产品积木，而不是生成看似合理但无法维护的新组件。",
    },
    {
      id: "hierarchy",
      label: "VISUAL HIERARCHY",
      title: "灰阶、热区与嵌套圆角",
      rule: "信息层级限定为 P0–P3；可点击元素必须有 hover 承托；嵌套圆角按外层半径减 inset 保持相切。",
      risk: "避免信息权重混乱、点击感知不足和局部几何不协调。",
      effect: "把审美判断拆成 Agent 可以逐项实现和检查的视觉关系。",
    },
    {
      id: "safety",
      label: "UI SAFETY BOUNDARY",
      title: "视觉修改不越过功能逻辑",
      rule: "UI 任务默认只改布局和样式；handler、state、props、Gateway 与协议变更属于高风险边界。",
      risk: "避免一次视觉调整静默改变功能、数据流或多个页面的共享行为。",
      effect: "让 AI Coding 的速度建立在明确责任范围和可审查 diff 之上。",
    },
  ] satisfies AiNativeConstraint[],
  outcomes: [
    { label: "EARLIER ALIGNMENT", title: "决策更早发生", description: "用可运行对比替代长时间抽象讨论，在进入项目代码前确认关键交互方向。" },
    { label: "CONTROLLED CODING", title: "减少无效实现", description: "根据任务状态选择原型或项目级执行，降低反复修改、Token 消耗和回滚风险。" },
    { label: "QUALITY", title: "审美成为约束", description: "把视觉判断写成 Agent 能读取的合同，使真实组件、交互状态和产品边界保持一致。" },
  ],
};

export const projects: Project[] = [
  {
    slug: "agent-harness",
    index: "01",
    title: "MiniMax Hub",
    subtitle: "Agent Harness 工作体验",
    period: "2026",
    role: "AI 产品经理｜主导 Agent 体验语义与关键交互",
    summary:
      "把多模态 Agent 的底层执行变成用户可理解、可介入、可恢复的创作过程。",
    capabilities: [
      "Agent Harness",
      "Planning",
      "Tool Use",
      "Subagent",
      "Failure Recovery",
      "用户反馈",
    ],
    facts: [
      { value: "复杂多模态创作", label: "产品场景" },
      { value: "任务状态与控制点", label: "核心体验问题" },
      { value: "画布变更回流", label: "持续创作目标" },
    ],
    statusSummary: [
      { label: "任务状态语义与反馈入口", status: "已上线" },
      { label: "真实 Session 与边界状态验证", status: "已验证" },
      { label: "部分精确折叠与后续重构", status: "探索" },
    ],
    ownership: "主导 Agent-first 创作闭环、任务状态、过程反馈与失败恢复的产品方案；与设计、研发、模型和运营联合落地。",
    coreDecision: "按用户任务语义组织执行过程，把底层工具、参数与运行日志转译成用户可理解的控制点。",
    outcome: "形成覆盖目标、阶段、子任务、确认、取消、失败恢复与画布上下文回流的 Harness 体验框架。",
    evidenceGroups: [
      {
        id: "timeline-before-after",
        title: "从技术日志到任务进度",
        purpose: "证明信息降噪不是隐藏过程，而是重新定义用户需要理解的执行语义。",
        status: "已上线",
        assets: [
          {
            src: "/evidence/harness-initial-tool-call.png",
            alt: "早期 Agent 会话展开 hub_image_search 工具调用与完整查询参数",
            caption: "最初状态 01｜工具调用参数直接暴露",
            source: "真实截图",
            redaction: "用户确认原样公开",
            width: 1164,
            height: 710,
            phase: "initial",
          },
          {
            src: "/evidence/harness-initial-reasoning.png",
            alt: "早期 Agent 思考过程暴露文件位置、Canvas 注册和 contract 冲突",
            caption: "最初状态 02｜执行边界在思考过程中反复暴露",
            source: "真实截图",
            redaction: "用户确认原样公开",
            width: 1162,
            height: 988,
            phase: "initial",
          },
          {
            src: "/evidence/harness-initial-editing-agent.png",
            alt: "早期 Editing Agent 连续展示输出、思考、bash 和系统执行状态",
            caption: "最初状态 03｜工具、思考与系统执行连续铺开",
            source: "真实截图",
            redaction: "用户确认原样公开",
            width: 1150,
            height: 1468,
            phase: "initial",
          },
          {
            src: "/evidence/harness-before.webp",
            alt: "旧版对话中英文工具名和重复 Canvas 更新记录混杂在正文之间",
            caption: "中间调优｜过程已经收敛，但任务语义仍在继续调整。",
            source: "真实截图",
            redaction: "用户确认原样公开",
            width: 400,
            height: 1012,
            phase: "intermediate",
          },
          {
            src: "/evidence/harness-after.webp",
            alt: "新版对话将编辑、思考和视频 Agent 等过程按任务语义聚合",
            caption: "最新调整｜过程按任务语义聚合，主回复保持连续。",
            source: "真实截图",
            redaction: "用户确认原样公开",
            width: 780,
            height: 2020,
            phase: "current",
          },
        ],
      },
      {
        id: "state-contract",
        title: "执行状态体验契约",
        purpose: "明确哪些过程可以聚合，哪些交互必须打断并等待用户。",
        status: "已验证",
      },
      {
        id: "feedback-loop",
        title: "真实反馈到体验迭代",
        purpose: "把真实 Session 与需求信号转成可验证的体验机会点，而不是堆积未分类工单。",
        status: "已上线",
      },
    ],
    decisionComparisons: [
      {
        rejected: "把 thinking、工具事件和子代理输出完整堆进对话，让系统内部发生了什么都直接可见。",
        chosen: "按用户任务语义组织计划与阶段、控制点、子任务目标以及失败与恢复。",
        reason: "用户需要判断当前阶段、是否需要介入和失败后如何继续，而不是理解内部事件发生了多少次。",
      },
    ],
    sections: [
      {
        title: "01｜用户为什么会迷失",
        body: [
          "MiniMax Hub 面向复杂多模态创作。用户通过对话提出目标，Agent 理解与规划后调用资产、插件、Skill 与剪辑能力，并将结果组织到画布与资产中持续修改。",
          "早期状态把工具调用参数、思考过程、文件位置、Canvas 注册和系统命令连续暴露出来；用户看不懂 Agent 正在完成什么任务，也不知道失败后如何继续。",
        ],
      },
      {
        title: "02｜关键节点如何把决定权交还用户",
        body: [
          "复杂工具链、长任务和子任务协作会把工具名、参数与运行日志直接暴露给用户，用户却无法判断当前阶段、是否需要介入。产品方案的关键不是显示更多过程，而是让用户在需要理解或决定的时刻看到正确的信息。",
          "我选择把底层事件按用户任务语义重新组织：用户看到阶段、控制点、影响范围和下一步，而不是看到内部事件发生了多少次。",
        ],
      },
      {
        title: "03｜Agent 如何从单一执行走向职责链",
        body: [
          "V1 由单一 media-agent 集中组织执行；当任务需要长计划、子任务和失败恢复时，职责和状态边界容易依赖上下文。",
          "V2 按职责拆成 media-agent、router、planner 与 executor；Stage Execution Plan、任务状态、task id、delta 和局部重试让执行过程能够被理解、修改和恢复。",
        ],
      },
      {
        title: "04｜控制规则如何落到不同状态",
        body: [
          "通过真实 Session 回放、固定状态用例和交互原型验证信息层级，再用 PE 调试与 Vibe Coding 快速复现边界状态，重点检查 streaming、历史回放、取消、工具失败、局部重试与子任务切换。",
          "验证目标不是界面是否更“干净”，而是用户能否判断当前阶段、下一控制点和失败后的有效动作。",
        ],
      },
      {
        title: "05｜画布上下文如何回流",
        body: [
          "画布与资产的变化以 diff 形式回流至每轮对话，让 Agent 感知当前创作对象、已完成修改和下一步上下文。",
          "这让生成、编辑与资产复用保持在同一条任务链中；具体 Canvas 视觉证据属于 MiniMax Hub 多模态创作页，Harness 页面聚焦上下文语义与任务承接。",
        ],
      },
      {
        title: "06｜真实行为如何进入质量闭环",
        body: [
          "Harness 页面让用户看懂并控制任务过程；Session-Eval 页面则把同一条完整轨迹变成可筛选、可回放、可复核的质量资产。产品、内容和研发对行为判断不再只靠感觉，而能回到同一段真实证据。",
        ],
      },
      {
        title: "07｜结果与责任边界",
        body: [
          "与团队共同形成覆盖计划、询问、执行过程、子任务、取消、失败与恢复的 Harness 体验框架，并推动关键状态语义、画布上下文回流与反馈闭环落地。",
          "这一体系通过真实 Session 回放、固定状态用例和交互原型验证；重点检查用户能否判断当前阶段、下一控制点以及失败后的有效动作。",
        ],
      },
    ],
  },
  {
    slug: "session-eval",
    index: "02",
    title: "Session-Eval",
    subtitle: "Agent 质量判断体系",
    period: "2026",
    role: "产品主导｜联合建设评测标准与校准机制",
    summary:
      "让 Benchmark 与真实用户 Session 共同进入可筛选、可回放、可复核的 Agent 质量闭环。",
    capabilities: [
      "Benchmark",
      "真实 Session",
      "Agent Trace",
      "Rubric",
      "LLM Judge",
      "Human Review",
    ],
    facts: [
      { value: "1 万+ / 天", label: "线上完整用户 Session" },
      { value: "约 500 / 天", label: "11 信号初筛后的待评队列" },
    ],
    statusSummary: [
      { label: "真实 Session 筛选、回放、下载与 LLM-as-a-Judge 初判", status: "已上线" },
      { label: "5 维 19 Check 与证据约束", status: "已上线" },
      { label: "逐 Check 翻转与规则汇总重算", status: "已上线" },
    ],
    ownership: "从 0 到 1 主导产品方案、数据与评审工作流、信息架构和关键交互，并完成大部分前端与交互实现；与评测、算法、研发联合建设标准与接入。",
    coreDecision: "Benchmark 负责重点任务与版本产物比较，真实 Session 负责问题发现与过程归因；让 Judge 逐项判断，人工校准边界，再按规则汇总结果。",
    outcome: "把真实用户的完整创作过程沉淀为可组合筛选、回放、下载、复核与结构化回流的评测资产，为后续 Benchmark 版本验证提供输入。",
    evidenceGroups: [
      {
        id: "scoring-shift",
        title: "Agent Eval 基建｜真实 Session 如何进入评测闭环",
        purpose: "从完整用户 Session 到结构化结果与 Benchmark 回流。",
        status: "已验证",
      },
      {
        id: "check-catalog",
        title: "工作台如何支持复核",
        purpose: "把筛选、回放、下载与人工校准放回同一创作过程。",
        status: "已验证",
      },
      {
        id: "calibration",
        title: "为什么需要过程 Rubric",
        purpose: "用五个维度定位 Agent 过程中的关键失效点。",
        status: "探索",
      },
    ],
    decisionComparisons: [
      {
        rejected: "完整 Session + 长 Rubric 一次性交给 Judge，直接返回维度分和总分。",
        chosen: "逐 Check 判断、绑定 Trace Evidence，再按规则汇总已确认结果。",
        reason: "分数必须可复算、证据必须可定位、人机分歧必须落到同一判断单元。",
      },
    ],
    sections: [
      {
        title: "01｜双轨评测与真实 Session",
        body: [
          "Benchmark 比较重点任务、固定输入和版本最终产物；真实 Session 补足真实需求、上下文、工具执行、多轮修改与最终交付中的过程问题。",
          "日均 1 万+ 是完整用户 Session 总量。一个 Session 是同一创作项目中的完整多轮过程，而不是单条 Prompt 或最后一句回答。",
        ],
      },
      {
        title: "02｜工作台如何支持复核",
        body: [
          "MiniMax Hub 产研团队可以组合筛选、完整回放、下载目标数据，再对 Judge 判断进行人工复核与校准；对话、任务、工具调用、素材和多媒体产物保持在同一创作过程里。",
          "效率信号用于发现和定位问题，不属于过程质量 Rubric。",
        ],
      },
      {
        title: "03｜Agent-Eval 的核心",
        body: [
          "评测 Agent 最重要的效果，不是某次产物看起来好不好，而是它能否把用户意图和约束稳定承接到最终交付：做对对象、保留关键要求，并在失败或修改后继续朝目标收敛。",
          "MiniMax Hub 的一次创作会经过素材与上下文、任务编排、工具与子任务、多轮修改和最终交付；因此，Rubric 的作用不是增加指标，而是把“意图有没有被兑现”拆成 5 类可定位的故障。19 条 Check 各自只判断一个故障信号，并要求证据回到原始 Session，才能说明问题发生在哪里、为什么发生，以及最终判断是否成立。",
        ],
      },
      {
        title: "04｜结果",
        body: [
          "将真实用户的完整创作 Session 组织成可筛选、可回放、可复核的评测资产，并将结构化标注回归 Benchmark，为后续版本验证提供输入。",
          "这一结果由批次筛选、完整轨迹回放、逐 Check 证据定位、人工复核与结构化回流共同验证，而不是只由 Judge 分数证明。",
        ],
      },
    ],
  },
  {
    slug: "multimodal-creation",
    index: "03",
    title: "多模态内容创作",
    subtitle: "Agent 可调用的创作能力",
    period: "",
    role: "产品经理｜模型能力产品化与交互设计",
    summary:
      "把 20+ 前沿生成式模型 API 产品化为 Agent 可调用、用户可继续编辑的创作能力。",
    capabilities: [
      "Image Generation",
      "Video Generation",
      "Storyboarding",
      "Asset Reference",
      "Agent Tool Use",
    ],
    facts: [
      { value: "20+", label: "前沿生成式模型 API" },
      { value: "4 类", label: "核心创作工具" },
      { value: "Tool → 画布", label: "Agent 创作链路" },
    ],
    statusSummary: [
      { label: "生成模型接入与四类创作工具", status: "已上线" },
      { label: "输入素材与资产引用", status: "已验证" },
      { label: "结果上下文自动承接", status: "探索" },
    ],
    ownership: "负责模型能力产品化、创作工具交互规划与接口联调，协同推动多模态能力落地。",
    coreDecision: "按用户创作动作把异构模型能力抽象为 Agent 可调用的工具，而不是按模型供应商或 API 列表组织产品。",
    outcome: "将分散的模型能力转化为可控、可编辑、可继续创作的用户生产力基建。",
    evidenceGroups: [
      {
        id: "workspace",
        title: "从模型 API 到 Agent 创作任务",
        purpose: "展示生成、选择、编辑与资产引用如何成为 Agent 可调用、用户可继续编辑的同一条创作路径。",
        status: "已上线",
        assets: [
          {
            src: "/evidence/multimodal-workspace.webp",
            alt: "多模态创作流程中视频、图片、文件与编辑能力共同协作",
            caption: "同一创作任务中的模型调用、资产引用与后续编辑。",
            source: "真实脱敏截图",
            redaction: "截图不含用户身份、内部地址或账号信息。",
            width: 1576,
            height: 2682,
          },
          {
            src: "/evidence/canvas-cursor.webp",
            alt: "Canvas 光标体验从复杂高对比样式调整为更轻量的指针",
            caption: "Canvas 交互细节也服务于长期编辑的清晰度与控制感。",
            source: "界面设计对比",
            redaction: "纯界面设计对比，不含业务数据。",
            width: 1216,
            height: 300,
          },
        ],
      },
      {
        id: "creation-path",
        title: "可控、可编辑的创作路径",
        purpose: "把单次生成结果变成可以继续修改和复用的生产资料。",
        status: "已验证",
        assets: [
          {
            src: "/evidence/canvas-layout-before.webp",
            alt: "较低缩放比例下的 Canvas 中脚本、角色图片与下载提示分散排列",
            caption: "Before｜创作资产分散在大画布中，脚本与生成结果难以连续阅读。",
            source: "脱敏示例素材截图",
            redaction: "示例内容不含用户身份、内部地址或账号信息。",
            width: 1776,
            height: 1868,
          },
          {
            src: "/evidence/canvas-layout-after.webp",
            alt: "优化后的 Canvas 将脚本、分镜、视频、图片与音频按创作关系组织",
            caption: "After｜脚本、分镜、视频和音频形成可追踪的连续创作关系。",
            source: "脱敏示例素材截图",
            redaction: "隐藏无关内部标识；示例素材不含用户身份信息。",
            width: 3710,
            height: 2484,
          },
        ],
      },
      {
        id: "capability-matrix",
        title: "按创作任务组织的 Agent 工具能力矩阵",
        purpose: "按创作任务而不是供应商归类 20+ 款生成式模型 API，并将其抽象为可调用的工具能力。",
        status: "已上线",
        assets: [
          {
            src: "/evidence/audio-edit-before.webp",
            alt: "英文界面的 Canvas 音频节点包含剪辑、语音处理和存为资产等工具",
            caption: "Before｜功能存在，但操作语言、播放状态和资产动作缺少一致性。",
            source: "演示素材界面截图",
            redaction: "示例文件名为非用户身份的演示素材，不含内部 URL 或账号。",
            width: 1918,
            height: 872,
          },
          {
            src: "/evidence/audio-edit-after.webp",
            alt: "优化后的中文 Canvas 音频节点展示剪辑、人声去噪、存为资产和播放进度",
            caption: "After｜剪辑、去噪、保存和播放状态被组织成一致的创作动作。",
            source: "演示素材界面截图",
            redaction: "示例文件名为非用户身份的演示素材，不含内部 URL 或账号。",
            width: 1622,
            height: 666,
          },
        ],
      },
    ],
    decisionComparisons: [
      {
        rejected: "按模型名称堆入口，把参数理解和模型选择成本留给创作者。",
        chosen: "按生成、增强、编辑与编排组织工具能力，让 Agent 承接创作目标与当前资产。",
        reason: "用户目标是完成内容，不是学习底层模型目录。",
      },
    ],
    sections: [
      {
        title: "01｜为什么模型能力需要 Agent 化产品表达",
        body: [
          "内容创作者需要的不是更多模型入口，而是能够从生成、选择、修改到继续创作的稳定路径。不同模型的参数、输入输出和编辑方式差异很大，直接暴露 API 会把学习成本留给用户。",
          "我的任务是统筹生成能力的交互规划与接口联调，将底层模型能力转成可控、可编辑，并能被 Agent 纳入任务的创作工具。",
        ],
      },
      {
        title: "02｜模型能力如何成为 Agent 可调用的创作路径",
        body: [
          "不同模型的输入输出和参数差异，使用户难以判断该选择哪种能力、如何继续编辑，以及如何把多个结果组织成一条创作路径。",
          "当前 Hub 的机制背景是：媒体生成、编辑与资产操作以 MCP 工具面供 Agent 调用，模型 Provider 同时声明工具调用与多模态约束。这解释了能力如何进入 Agent 任务，但不代表我个人独占建设底层工具系统。",
        ],
      },
      {
        title: "03｜按创作动作组织能力",
        body: [
          "围绕多宫格分镜、全视角工坊、光影工作室、海螺 Agent、创作视频、创作图片、创作语音与创作音乐等真实工具入口组织能力，而不是把模型名称直接堆给用户。",
          "将输入、生成、预览、编辑和下一步动作组织为连续路径：用户看到创作动作，Agent 据此选择工具并把结果交回可继续修改的画布与资产。",
        ],
      },
      {
        title: "04｜连续创作如何验证",
        body: [
          "用真实素材、交互原型和端到端调用验证模型限制，再通过 PE 调试与快速前端实现检查资产引用、节点定位、等待反馈和失败恢复。",
        ],
      },
      {
        title: "05｜能力矩阵与工具证据",
        body: [
          "用能力矩阵和工具证据检查不同输入、输出与编辑动作是否被组织成一致的产品路径。",
          "模型输出、输入素材和后续编辑动作必须能被继续复用，才能从单点能力变成连续创作任务。",
        ],
      },
      {
        title: "06｜验收标准与项目边界",
        body: [
          "验收不只看模型输出好不好，还看输入是否有效、等待是否可理解、结果能否继续编辑和复用，以及不同模型能力是否真正服务于当前创作目标。",
          "本页证明我负责模型能力产品化、创作工具交互规划与接口联调；Hub 的任务状态、Canvas 上下文回流、资产定位和失败恢复属于 Agent Harness 项目，在对应页面展开。",
          "这一验收通过真实素材、交互原型和端到端调用检查输入、等待、资产引用、继续编辑与失败恢复，不把单次生成结果等同于连续创作已经成立。",
        ],
      },
    ],
  },
  {
    slug: "ai-native-delivery",
    index: "04",
    title: "AI-Native 产品迭代",
    subtitle: "从不确定判断到高效协作",
    period: "2025.12—2026.07",
    role: "产品经理｜团队提效、原型验证与视觉约束",
    summary:
      "先判断需求的不确定性，再用可比较原型或项目级约束选择最低成本的 AI 协作路径。",
    capabilities: [
      "工程可读 PRD",
      "可运行原型",
      "Design Contract",
      "Rules + Skills",
      "Vibe Coding",
    ],
    facts: [
      { value: "先判断不确定性", label: "产品经理的起点" },
      { value: "HTML 原型 / 项目级 Harness", label: "同一条 UI 路由的两个环节" },
      { value: "Design Contract", label: "AI Coding 质量约束" },
    ],
    statusSummary: [
      { label: "HTML 原型比较与内网分享", status: "已验证" },
      { label: "视觉约束进入项目级协作", status: "已验证" },
    ],
    ownership: "个人主导 replicate-ui-prototype；与设计、研发共同沉淀可执行视觉约束；参与研发主导的项目级 AI 协作体系。",
    coreDecision: "不要用工程实现替代产品判断；先按不确定性选择验证路径，再让 AI 进入合适的执行边界。",
    outcome: "形成从模糊输入到可比较方案、工程可读 PRD 和受约束实现的双轨工作方式。",
    evidenceGroups: [
      {
        id: "uncertainty-routing",
        title: "UI 改动的真实路由",
        purpose: "解释产品经理如何先判断不确定性，再决定要不要先做原型，以及两条分支如何回到同一套验收。",
        status: "已验证",
      },
      {
        id: "prototype-cases",
        title: "高保真 HTML 原型",
        purpose: "用真实组件约束、交互比较和内网分享证明方向如何在工程化前被体验。",
        status: "已验证",
      },
      {
        id: "design-contract",
        title: "可执行视觉约束",
        purpose: "展示审美判断如何转成 Agent 可读取、可实现和可检查的 Design Contract。",
        status: "已验证",
      },
      {
        id: "outcome-boundary",
        title: "团队效率与责任边界",
        purpose: "总结更早对齐、减少无效实现和保持视觉一致性的体系产出。",
        status: "已验证",
      },
    ],
    decisionComparisons: [
      {
        rejected: "方向还没有确定，就让 Agent 直接进入真实项目反复试错。",
        chosen: "先识别当前缺的是产品判断还是工程执行，再选择 HTML 原型或项目级 Harness。",
        reason: "效率来自在成本最低的阶段暴露不确定性，而不是更快地产生错误方向的代码。",
      },
    ],
    sections: [
      {
        title: "01｜为什么直接 Vibe Coding 成本高",
        body: [
          "复杂产品的低效往往不是编码速度不够，而是方向还没确定，就让 Agent 进入真实项目。最终效果无法提前比较时，代码生成得越快，错误方向上的投入也越多。",
          "产品经理首先要做的不是“让 AI 开始写”，而是识别当前缺的是产品判断、视觉方向，还是工程执行。",
        ],
      },
      {
        title: "02｜先判断不确定性，再选择协作路径",
        body: [
          "所有 UI 改动都先读同一份 Design Contract，再回答一个问题：布局或信息层级是否改变。答案决定要不要先做原型，而不是由个人偏好决定。",
          "原型不是与项目级 Harness 并列的另一套体系，而是这条路由里的条件分支；无论是否走过原型，最终都要回到真实仓库的约束和同一套验收。",
        ],
      },
      {
        title: "03｜路线 A：HTML 原型降低决策成本",
        body: [
          "个人主导 replicate-ui-prototype：读取真实组件、Design Spec 和项目 token，快速产出高保真、可比较、可交互的 HTML 方案，并可一键部署内网供产品、设计和研发共同体验。",
          "它证明的不只是生成代码的速度，而是能否在方向未定时提出清晰差异、保持产品审美，并把讨论从抽象描述推进到可运行体验。",
        ],
      },
      {
        title: "04｜路线 B：视觉约束如何进入项目级 Harness",
        body: [
          "方向明确后，AI Coding 的难点从“选哪个方案”转为“如何不破坏真实项目”。项目级协作不是工具堆叠，而是让 Agent 在仓库规则、可执行视觉合同和任务工作流中行动。",
          "我参与研发主导的项目级 AI 协作体系，并与设计、研发共同把视觉判断沉淀为可执行约束，使审美标准能被 Agent 读取、实现和检查。",
        ],
      },
      {
        title: "05｜结果与责任边界",
        body: [
          "这套双轨方法让不确定性更早暴露，让可运行方案更快进入讨论，并让已确认方向在真实工程约束中保持一致。它不补写未经验证的效率数字，也不把团队工程体系归因于个人。",
          "Review、MR Gate 与回滚属于研发主导的项目级 AI 协作体系背景；本人参与体系建设，但个人重点成果是 replicate-ui-prototype、产品判断、视觉约束与关键验收。",
        ],
      },
    ],
  },
];

export const experiences = [
  {
    company: "MiniMax（海螺 AI）",
    role: "AI 产品经理",
    period: "2025.12—2026.07",
    summary: [
      "负责 Agent Harness 的任务状态、过程反馈与失败恢复，并从 0 到 1 主导真实 Session 评测的产品方案、信息架构和关键交互。",
      "统筹 20+ 生成式模型 API 产品化；重构 App 订阅体系并落地动态 A/B 测试，改版全量上线首日增长超 50%、月收入 3 倍。",
    ],
  },
  {
    company: "UMass Boston",
    role: "技术产品经理",
    period: "2025.08—2025.11",
    summary: [
      "使用 Cursor Agent 重构 RPM 艺术节官网，覆盖 200+ 页面，开发效率提升 60%；用户查找时间由 3.2 分钟降至 1.1 分钟，跳出率从 58% 降至 35%。",
      "建立统一设计系统并完成性能优化，加载时间从 4.5s 降至 1.8s，移动端用户占比从 22% 提升至 41%。",
    ],
  },
  {
    company: "Harvard FAS CAMLab",
    role: "产品经理",
    period: "2023.09—2025.07",
    summary: [
      "主导 Digital Temple 学习平台设计迭代，识别可访问性等三项核心痛点，执行 5 轮 A/B 测试；用户满意度达 90%，课程完成率提升 20%。",
      "策划 Inside CAMLab 品牌运营与视觉规范，以“学术 + 幕后”双线内容策略两个月完成 Instagram 从 0 到 2000 粉丝冷启动，互动率达 6.2%。",
    ],
  },
];

export const representativeProject = {
  label: "2024.12",
  title: "NeurIPS 2024｜Creative AI Track",
  summary:
    "RECITYGEN 集成 Diffusion 与 Segment Anything Model，以自然语言和可视化交互支持方案生成与编辑；于 2024 年 12 月温哥华 Creative AI Session 5、6 进行演讲。",
};

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
