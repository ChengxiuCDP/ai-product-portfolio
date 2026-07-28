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
    redaction: string;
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
  interactiveModules: string[];
  sections: ProjectSection[];
};

export const capabilityGroups = [
  {
    title: "Agent Harness 产品设计",
    project: "agent-harness",
    description: "把自主执行过程组织成用户可理解、可控制、可恢复的工作体验。",
    tags: ["Planning", "Tool Use", "Subagent", "Context Engineering", "Skills"],
  },
  {
    title: "Agent 质量评测",
    project: "session-eval",
    description: "从真实轨迹发现问题，用证据、Rubric 与人审校准形成可信判断。",
    tags: ["Trace", "Rubric", "Judge", "Human Review", "Regression"],
  },
  {
    title: "多模态内容创作",
    project: "multimodal-creation",
    description: "把模型能力转译为可控、可编辑、可继续创作的用户路径。",
    tags: ["Video Gen", "Image Gen", "Canvas", "Storyboarding", "AIGC"],
  },
];

export const supportingCapabilities = [
  "用户研究",
  "指标拆解",
  "产品策略",
  "PE 调试",
  "Vibe Coding",
  "工作流验证",
  "MCP",
  "Memory",
  "多 Agent 协作",
];

export const projects: Project[] = [
  {
    slug: "agent-harness",
    index: "01",
    title: "MiniMax Hub",
    subtitle: "Agent Harness 工作体验",
    period: "2026",
    role: "AI 产品经理｜联合推动体验定义与跨团队落地",
    summary:
      "围绕长任务中的计划、询问、工具执行、子任务与异常恢复，建立自主性、透明度和用户控制之间的体验契约。",
    capabilities: [
      "Agent Harness",
      "Planning",
      "Tool Use",
      "Subagent",
      "Failure Recovery",
      "用户反馈",
    ],
    facts: [
      { value: "Plan / Ask / Execute", label: "关键任务状态" },
      { value: "7 类模块", label: "结构化需求入口" },
      { value: "10 条", label: "已核实的早期需求提交" },
    ],
    statusSummary: [
      { label: "任务状态语义与反馈入口", status: "已上线" },
      { label: "真实 Session 与边界状态验证", status: "已验证" },
      { label: "部分精确折叠与后续重构", status: "探索" },
    ],
    ownership: "联合推动体验问题定义、产品语义、方案收敛与验收；与设计、研发、模型和运营共同落地。",
    coreDecision: "按用户任务状态组织执行过程，而不是把内部 Message / Tool Type 直接呈现给用户。",
    outcome: "形成覆盖计划、询问、执行、子任务、取消、失败与恢复的 Harness 体验框架。",
    evidenceGroups: [
      {
        id: "timeline-before-after",
        title: "从技术日志到任务进度",
        purpose: "证明信息降噪不是隐藏过程，而是重新定义用户需要理解的执行语义。",
        status: "已上线",
        assets: [
          {
            src: "/evidence/harness-before.png",
            alt: "旧版对话中英文工具名和重复 Canvas 更新记录混杂在正文之间",
            caption: "Before｜工具名、Thinking 和重复更新把任务过程打碎。",
            redaction: "截图不含用户身份、内部地址或账号信息。",
          },
          {
            src: "/evidence/harness-after.png",
            alt: "新版对话将编辑、思考和视频 Agent 等过程按任务语义聚合",
            caption: "After｜过程按编辑、思考与子任务语义聚合，主回复保持连续。",
            redaction: "截图不含用户身份、内部地址或账号信息。",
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
        title: "反馈到产品决策的闭环",
        purpose: "把真实 Session 与需求信号转成模块化机会点，而不是堆积未分类工单。",
        status: "已上线",
      },
    ],
    decisionComparisons: [
      {
        rejected: "按内部工具类型逐条展示，依赖字数阈值自动折叠。",
        chosen: "按任务语义聚合，Confirm / Question / Error 等未解决状态强制打断。",
        reason: "技术事件数量不等于用户价值；控制点不能被信息降噪吞没。",
      },
    ],
    interactiveModules: ["HarnessStateMap", "CollapseMatrix", "FeedbackLoop"],
    sections: [
      {
        title: "01｜业务场景与任务",
        body: [
          "MiniMax Hub 面向复杂内容创作任务。Agent 会连续思考、调用工具、操作画布并拆分子任务；能力越强，用户越容易失去对“正在做什么、何时需要我、失败后怎么办”的判断。",
          "我在联合推进中负责体验问题定义、状态语义、方案取舍与验收协作：不是增加更多技术日志，而是把执行过程转译成可理解、可控制、可恢复的工作体验。",
        ],
      },
      {
        title: "02｜诊断证据与核心矛盾",
        body: [
          "真实 Session、用户反馈和体验走查表明，thinking、tool、media 与 subagent 会把历史消息打碎；内部工具名和参数对普通用户没有意义；确认、取消和失败又可能被普通进度吞没。",
          "核心矛盾是：执行过程必须足够透明以建立信任，但不能把内部运行细节原样暴露给用户。",
        ],
      },
      {
        title: "03｜产品判断与方案取舍",
        body: [
          "以用户任务状态而不是内部消息类型组织界面：Plan 表达整体路径，Ask 与 Tool Confirm 明确控制点，Timeline 聚合可忽略过程，SubAgent 只呈现有决策价值的子任务。",
          "取消与失败分开；未解决的问题、确认和错误不自动折叠。错误按用户可修复、账户状态和产品故障分流，而不是统一显示“重试”。",
        ],
      },
      {
        title: "04｜验证方法",
        body: [
          "通过真实 Session 回放、固定状态用例和交互原型验证信息层级，再用 PE 调试与 Vibe Coding 快速复现边界状态，重点检查 streaming、历史回放、取消、工具失败与子任务切换。",
          "验证目标不是界面是否更“干净”，而是用户能否判断当前阶段、下一控制点和失败后的有效动作。",
        ],
      },
      {
        title: "05｜产品化",
        body: [
          "将体验判断转成状态语义、聚合规则、打断条件、错误动作和恢复策略，使设计语言能够被工程稳定实现。",
          "同时把产品需求入口从故障反馈链路中拆出：保留成熟入口，但只收集模块、需求描述与参考图片，避免要求用户提交诊断日志。",
        ],
      },
      {
        title: "06｜评测与迭代",
        body: [
          "用用户可感知输出 × 运行状态 × 交互行为建立体验检查框架，并把真实反馈按模块回流。结构化需求入口上线后的早期快照记录到 10 条提交，证明链路可被真实使用，但不把数量等同于需求质量。",
        ],
      },
      {
        title: "07｜结果与责任边界",
        body: [
          "与团队共同形成覆盖计划、询问、执行过程、子任务、取消、失败与恢复的 Harness 体验框架，并推动多项关键语义与反馈闭环落地。",
          "这是联合推动的团队成果；我负责的问题定义、体验语义、方案推进与验收协作可归为个人贡献，架构实现、精确自动折叠、完整状态集合和后续 Timeline 演化不归为个人独立交付。",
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
      "把“模型给一个看似合理的总分”重构为从真实 Trace、故障式 Check、Evidence 到 Judge 与人审校准的质量判断流程。",
    capabilities: [
      "Agent Trace",
      "Rubric",
      "LLM Judge",
      "Human Review",
      "Golden Set",
      "Regression",
    ],
    facts: [
      { value: "5 个维度", label: "过程质量框架" },
      { value: "19 条 Check", label: "故障式判断单元" },
      { value: "Check-level", label: "人机校准粒度" },
    ],
    statusSummary: [
      { label: "轨迹阅读、Judge、Rubric 与分数级人审", status: "已上线" },
      { label: "5 维 19 Check 与证据约束", status: "已验证" },
      { label: "Check-level 翻转与完整回归回流", status: "探索" },
    ],
    ownership: "主导 Session-Eval 问题定义与产品方向；联合建设 Check 目录、证据和校准口径。",
    coreDecision: "让模型判断可核验故障，让系统机械派生分数，让人审守住判断边界。",
    outcome: "从一次性 Judge 页面演进为能够筛选、解释、复核和治理标准的评测工作区。",
    evidenceGroups: [
      {
        id: "scoring-shift",
        title: "旧评分为什么失效",
        purpose: "展示从 LLM 直接给总分，到 Check + Evidence + Derive 的方法重构。",
        status: "已验证",
      },
      {
        id: "check-catalog",
        title: "5 维 19 条故障式 Check",
        purpose: "用可点击目录展示判断单元、证据要求与适用边界。",
        status: "已验证",
      },
      {
        id: "calibration",
        title: "机器 × 人的校准单位",
        purpose: "证明人审应该修正具体判断，而不是手调一个无法解释的总分。",
        status: "探索",
      },
      {
        id: "traffic-loop",
        title: "真实流量到 Regression",
        purpose: "连接问题发现、深度评测、Case 资产与后续回归。",
        status: "探索",
      },
    ],
    decisionComparisons: [
      {
        rejected: "完整 Session + 长 Rubric 一次性交给 Judge，直接返回维度分和总分。",
        chosen: "逐 Check 判断、绑定 Trace Evidence，再由严重度规则机械派生分数。",
        reason: "分数必须可复算、证据必须可定位、人机分歧必须落到同一判断单元。",
      },
    ],
    interactiveModules: ["ScoringMethodToggle", "CheckExplorer", "CalibrationDemo"],
    sections: [
      {
        title: "01｜业务场景与任务",
        body: [
          "内容创作 Agent 的成功不能只由最终产物决定：工具可能偶然成功，外部服务也可能导致结果失败。团队需要从真实 Session 中发现过程问题，并判断一次模型或 Harness 调整是否真的改善了质量。",
          "我在集中产品阶段主导 Session-Eval 的问题定义、产品方案与迭代方向，并与评测、算法、研发共同建设标准。",
        ],
      },
      {
        title: "02｜诊断证据与核心矛盾",
        body: [
          "旧方法把完整 Session 和长 Rubric 一次性交给 Judge，直接生成维度分、总分和理由。结果容易自洽却缺少可定位证据，人工只能修改分数，无法指出哪条行为判断错了。",
          "核心问题不是 prompt 不够长，而是缺少稳定的中间事实层和可校准的最小判断单元。",
        ],
      },
      {
        title: "03｜产品判断与方案取舍",
        body: [
          "将评分重构为故障式 Check：先判断可观察行为是否发生，再绑定 Trace 证据，维度分与总分由严重度和规则机械派生。",
          "Outcome 与 Agent 可控行为分开；支持 N/A，避免缺少适用场景时强行扣分。Judge 是初筛与提效层，不能替代人审与发布判断。",
        ],
      },
      {
        title: "04｜验证方法",
        body: [
          "用真实 Session 初筛、Judge 结果和人工复核对照，检查证据是否能回到原始轨迹、同一 Check 是否稳定、人与 Judge 的分歧能否解释。",
          "通过 PE 调试和可运行工作区原型验证筛选、阅读、证据定位、覆写与校准路径，而不只评审静态 PRD。",
        ],
      },
      {
        title: "05｜产品化",
        body: [
          "沉淀 5 个维度、19 条故障式 Check，以及严重度、N/A、证据约束和版本绑定规则；把真实流量筛选、Judge、人审与 Rubric 管理组织为连续工作区。",
          "定义 bad case 应如何被确认、泛化为 Case、进入 Benchmark，并被后续 Regression 消费。",
        ],
      },
      {
        title: "06｜评测与迭代",
        body: [
          "以 Check 级人机一致性、证据可定位性和 Golden Session 回归作为校准标准。人工确认或翻转 Check，分数再机械派生，避免“人工改总分、模型改理由”的错位。",
          "Benchmark 用于候选比较和回归判断；Session-Eval 用于从真实流量发现与解释问题，两者通过 Rubric 和 Case 资产连接。",
        ],
      },
      {
        title: "07｜结果与责任边界",
        body: [
          "完成从一次性 Judge 打分工具到可持续筛选、解释、复核和治理 Rubric 的产品重构，建立了可讨论、可校准、可回归的质量语言。",
          "Check 目录与部分方法由我联合推动；平台接入、后续功能扩展和线上业务效果属于团队实现或尚未核实，不写作个人结果。",
        ],
      },
    ],
  },
  {
    slug: "multimodal-creation",
    index: "03",
    title: "多模态内容创作",
    subtitle: "可控、可编辑的生成体验",
    period: "2023—2026",
    role: "产品经理｜模型能力产品化与交互设计",
    summary:
      "把图像、视频与 Canvas 能力从一次性生成接口，转译为可理解、可定位、可继续编辑的创作流程。",
    capabilities: [
      "Image Generation",
      "Video Generation",
      "Canvas",
      "Storyboarding",
      "SAM",
      "Diffusion",
    ],
    facts: [
      { value: "10 款", label: "生成模型 API 接入" },
      { value: "4 类", label: "核心创作工具" },
      { value: "NeurIPS 2024", label: "RECITYGEN 展示" },
    ],
    statusSummary: [
      { label: "生成模型接入与四类创作工具", status: "已上线" },
      { label: "Canvas 操作解释与资产定位", status: "已验证" },
      { label: "Canvas 变化自动注入上下文", status: "探索" },
    ],
    ownership: "负责模型能力产品化、交互路径与跨团队协同；主导 Canvas 操作解释和验收。",
    coreDecision: "按用户创作动作组织能力，而不是按模型供应商或 API 列表组织产品。",
    outcome: "建立从生成、选择、编辑、资产引用到继续创作的多模态工作流。",
    evidenceGroups: [
      {
        id: "workspace",
        title: "从模型入口到连续创作工作区",
        purpose: "展示 Chat、Agent、资产与 Canvas 如何承接同一个创作任务。",
        status: "已上线",
        assets: [
          {
            src: "/evidence/multimodal-workspace.png",
            alt: "多模态创作对话中视频 Agent、图片 Agent、文件读取和 Canvas 更新共同协作",
            caption: "同一创作任务中的模型调用、子 Agent、资产与 Canvas 操作。",
            redaction: "截图不含用户身份、内部地址或账号信息。",
          },
          {
            src: "/evidence/canvas-cursor.png",
            alt: "Canvas 光标体验从复杂高对比样式调整为更轻量的指针",
            caption: "Canvas 交互细节也服务于长期编辑的清晰度与控制感。",
            redaction: "纯界面设计对比，不含业务数据。",
          },
        ],
      },
      {
        id: "creation-path",
        title: "可控、可编辑、可恢复的创作路径",
        purpose: "把单次生成结果变成可以继续修改和复用的生产资料。",
        status: "已验证",
        assets: [
          {
            src: "/evidence/canvas-layout-before.png",
            alt: "较低缩放比例下的 Canvas 中脚本、角色图片与下载提示分散排列",
            caption: "Before｜创作资产分散在大画布中，脚本与生成结果难以连续阅读。",
            redaction: "示例内容不含用户身份、内部地址或账号信息。",
          },
          {
            src: "/evidence/canvas-layout-after.png",
            alt: "优化后的 Canvas 将脚本、分镜、视频、图片与音频按创作关系组织",
            caption: "After｜脚本、分镜、视频和音频形成可追踪的连续创作关系。",
            redaction: "隐藏无关内部标识；示例素材不含用户身份信息。",
          },
        ],
      },
      {
        id: "capability-matrix",
        title: "匿名多模态能力矩阵",
        purpose: "按创作任务而不是供应商归类 10 款模型 API。",
        status: "已上线",
        assets: [
          {
            src: "/evidence/audio-edit-before.png",
            alt: "英文界面的 Canvas 音频节点包含剪辑、语音处理和存为资产等工具",
            caption: "Before｜功能存在，但操作语言、播放状态和资产动作缺少一致性。",
            redaction: "示例文件名为非用户身份的演示素材，不含内部 URL 或账号。",
          },
          {
            src: "/evidence/audio-edit-after.png",
            alt: "优化后的中文 Canvas 音频节点展示剪辑、人声去噪、存为资产和播放进度",
            caption: "After｜剪辑、去噪、保存和播放状态被组织成一致的创作动作。",
            redaction: "示例文件名为非用户身份的演示素材，不含内部 URL 或账号。",
          },
        ],
      },
    ],
    decisionComparisons: [
      {
        rejected: "按模型名称堆入口，把参数理解和模型选择成本留给创作者。",
        chosen: "按生成、增强、编辑与编排组织任务，并由 Agent 承接资产上下文。",
        reason: "用户目标是完成内容，不是学习底层模型目录。",
      },
    ],
    interactiveModules: ["CreationPath", "CapabilityMatrix", "RecoveryCases"],
    sections: [
      {
        title: "01｜业务场景与任务",
        body: [
          "内容创作者需要的不是更多模型入口，而是能够从生成、选择、修改到继续创作的稳定路径。不同模型的参数、输入资产和失败方式差异很大，直接暴露 API 会把学习成本留给用户。",
          "我的任务是统筹模型接入与创作工具设计，并让 Agent 对 Canvas 的操作对用户可解释。",
        ],
      },
      {
        title: "02｜诊断证据与核心矛盾",
        body: [
          "创作流程中，用户经常只看到“更新画布若干次”，无法知道修改了什么；资产未加载或节点被删除时，定位又会失效。模型能力虽强，但缺少连续编辑与上下文承接。",
          "核心矛盾是生成自由度与创作控制感：一次性好看的结果不等于可用的生产工具。",
        ],
      },
      {
        title: "03｜产品判断与方案取舍",
        body: [
          "将能力按真实创作动作组织，而不是按模型供应方组织；围绕超分、补帧、局部重绘与智能分镜设计输入、预览、编辑和失败恢复。",
          "Canvas 普通状态只展示稳定可解析的操作与主要对象，隐藏原始参数；定位能力采用资产级保底，并明确节点缺失状态。",
        ],
      },
      {
        title: "04｜验证方法",
        body: [
          "用真实素材、交互原型和端到端调用验证模型限制，再通过 PE 调试与快速前端实现检查资产引用、节点定位、等待反馈和失败恢复。",
          "早期 RECITYGEN 项目则通过自然语言、Diffusion 与 SAM 的组合，验证非专业参与者能否快速表达空间设计意图。",
        ],
      },
      {
        title: "05｜产品化",
        body: [
          "完成 10 款生成模型 API 的交互规划与协同接入，推动超分、补帧、重绘涂抹和智能分镜等工具从底层能力变成可编辑流程。",
          "为 Canvas 操作建立用户语义、资产引用和定位规则，使 Agent 行为能够回到具体创作对象。",
        ],
      },
      {
        title: "06｜评测与迭代",
        body: [
          "同时检查模型输出质量与系统可用性：输入是否有效、等待是否可理解、结果能否继续编辑、失败后是否可恢复、Agent 是否正确承接当前资产上下文。",
        ],
      },
      {
        title: "07｜结果与责任边界",
        body: [
          "形成覆盖模型接入、创作工具与 Canvas Agent 交互的多模态产品经验，并把“可控、可编辑、可恢复”沉淀为共同验收标准。",
          "Canvas 变更自动注入上下文的方案完成了设计和实现验证但未进入主线，因此只作为探索，不写入已交付结果。",
        ],
      },
    ],
  },
  {
    slug: "ai-native-delivery",
    index: "04",
    title: "AI-Native 产品交付",
    subtitle: "从产品判断到可运行验证",
    period: "2025—2026",
    role: "产品经理｜工作流设计、原型实现与跨角色验收",
    summary:
      "把 Agent 编程工具用于缩短产品判断到真实验证的距离，并将验证结论转成工程与算法可执行的产品合同。",
    capabilities: [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Multi-Agent",
      "Worktree",
      "Vibe Coding",
    ],
    facts: [
      { value: "200+", label: "Agent 辅助改造页面" },
      { value: "8 → 3 周", label: "UMass 项目周期" },
      { value: "PRD → Test", label: "端到端验证链" },
    ],
    statusSummary: [
      { label: "Agent 辅助交付与隔离验证", status: "已上线" },
      { label: "PRD—原型—测试协作链", status: "已验证" },
      { label: "无人参与的全自动发布", status: "探索" },
    ],
    ownership: "负责工作流产品设计、上下文组织、原型验证和关键验收；工程发布保留人工闸门。",
    coreDecision: "Agent 加速证据整理和可运行验证，PM 与工程在范式、范围和发布节点继续拍板。",
    outcome: "形成从模糊需求到可运行验证，再到工程/算法产品合同的协作方式。",
    evidenceGroups: [
      {
        id: "delivery-flow",
        title: "六段式交付链",
        purpose: "把“全自动上线”纠偏为具备人工决策闸门的 Agent 协作流程。",
        status: "已验证",
      },
      {
        id: "context-bus",
        title: "共享上下文而不是孤立工具",
        purpose: "解释需求证据、PRD、原型、测试与 Review 如何保持同一产品判断。",
        status: "已验证",
      },
      {
        id: "task-routing",
        title: "四类任务、四种验证路径",
        purpose: "展示探索、UI 执行、新功能和 Bug 修复不能使用同一种 Agent 策略。",
        status: "已验证",
      },
      {
        id: "external-proof",
        title: "UMass 外部交付案例",
        purpose: "用独立项目证明约束式 Agent 工作流能够提升大规模页面改造效率。",
        status: "已上线",
      },
    ],
    decisionComparisons: [
      {
        rejected: "让 Agent 自由修改并直接推向生产，把自动化程度当作效率。",
        chosen: "证据收集、隔离实现、测试、Review 和人工发布闸门组成可审查链路。",
        reason: "效率必须建立在约束、可回滚和责任可判断的基础上。",
      },
    ],
    interactiveModules: ["DeliveryFlow", "ContextBus", "TaskRouter"],
    sections: [
      {
        title: "01｜业务场景与任务",
        body: [
          "复杂 Agent 产品的许多问题只有在真实 streaming、工具状态和数据中才会暴露。仅靠文字 PRD 与静态原型，容易把关键失败留到工程后期。",
          "我的目标是让产品经理能够独立把关键假设推进到可运行验证，同时保持设计、工程和算法边界清楚。",
        ],
      },
      {
        title: "02｜诊断证据与核心矛盾",
        body: [
          "传统交付中，产品判断经过多次转译后才进入代码，状态边界和验收口径容易丢失；直接让 Agent 自由改代码，又会破坏既有组件和工程约束。",
          "核心矛盾不是“人工还是 AI”，而是如何让 AI 加速验证且不降低可审查性。",
        ],
      },
      {
        title: "03｜产品判断与方案取舍",
        body: [
          "将工作拆为证据收集、产品合同、隔离实现、测试与人工验收；用共享上下文和明确约束连接不同 Agent，而不是追求无人参与的全自动流水线。",
          "高风险改动保留人工确认与代码审查；Vibe Coding 主要服务于交互验证、数据探查和边界复现。",
        ],
      },
      {
        title: "04｜验证方法",
        body: [
          "组合 Claude Code、Codex、OpenCode、worktree 与多 Agent 协作：从本地材料和真实运行状态建立事实，再生成原型、实现最小路径、运行测试并回看差异。",
          "在 UMass 项目中，为 Agent 绑定既有 Tailwind 与组件约束，完成 200+ 页面改造，将原计划 8 周的工作缩短到 3 周。",
        ],
      },
      {
        title: "05｜产品化",
        body: [
          "把验证结论转成状态模型、数据字段、接口约束、Rubric 与验收用例，使研发和算法能够理解“为什么这样做”以及哪些边界不可破坏。",
          "沉淀从模糊需求、PRD、可运行原型到测试和回归的协作方式，但不把它包装为无需人工判断的一键上线系统。",
        ],
      },
      {
        title: "06｜评测与迭代",
        body: [
          "同时检查交付效率和质量：是否复用既有系统、是否覆盖失败状态、是否可回滚、是否通过测试、是否保留人工审查点，以及验证结论能否回到产品决策。",
        ],
      },
      {
        title: "07｜结果与责任边界",
        body: [
          "形成了能够独立推动复杂 AI 产品从问题定义到可运行验证的工作方式，并在网页改造、Agent 体验和评测产品中反复使用。",
          "我对产品判断、验证设计和验收负责；生产系统的全部工程实现、发布运维与后续团队迭代不扩大为个人成果。",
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
    summary: "Agent Harness、Session-Eval、多模态创作与 App 商业化。",
  },
  {
    company: "UMass Boston",
    role: "技术产品经理",
    period: "2025.08—2025.11",
    summary: "Agent 辅助网页开发、设计系统与信息架构重构。",
  },
  {
    company: "Harvard FAS CAMLab",
    role: "产品经理",
    period: "2023.09—2025.07",
    summary: "MR 学习平台、用户研究、实验与内容增长。",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
