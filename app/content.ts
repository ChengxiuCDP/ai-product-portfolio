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
    description: "让 Benchmark 与真实 Session 共同进入可追溯、可复核的质量闭环。",
    tags: ["Benchmark", "Session", "Trace", "Rubric", "Human Review"],
  },
  {
    title: "多模态内容创作",
    project: "multimodal-creation",
    description: "把模型能力转译为可控、可编辑、可继续创作的用户路径。",
    tags: ["Video Gen", "Image Gen", "Storyboarding", "AIGC", "Asset Workflow"],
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
    role: "AI 产品经理｜主导 Agent 体验语义与关键交互",
    summary:
      "让复杂多模态创作 Agent 的任务过程可理解、可控制、可持续恢复。",
    capabilities: [
      "Agent Harness",
      "Planning",
      "Tool Use",
      "Subagent",
      "Failure Recovery",
      "用户反馈",
    ],
    facts: [
      { value: "Agent-first", label: "创作闭环" },
      { value: "Plan / Ask / Execute", label: "关键任务状态" },
      { value: "Diff → Context", label: "画布上下文回流" },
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
        title: "真实反馈到体验迭代",
        purpose: "把真实 Session 与需求信号转成可验证的体验机会点，而不是堆积未分类工单。",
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
        title: "01｜复杂创作为什么需要 Harness",
        body: [
          "MiniMax Hub 面向复杂多模态创作。用户通过对话提出目标，Agent 理解与规划后调用资产、插件、Skill 与剪辑能力，并将结果组织到画布与资产中持续修改。",
          "我主导 Agent-first 创作闭环、任务状态、过程反馈与失败恢复等产品判断，并与设计、研发、模型和运营共同推进落地。",
        ],
      },
      {
        title: "02｜用户如何理解执行过程",
        body: [
          "真实 Session、用户反馈和体验走查表明，thinking、tool、media 与 subagent 会把历史消息打碎；内部工具名和参数对普通用户没有意义；确认、取消和失败又可能被普通进度吞没。",
          "核心矛盾是：执行过程必须足够透明以建立信任，但不能把内部运行细节原样暴露给用户。",
        ],
      },
      {
        title: "03｜按任务语义组织状态",
        body: [
          "以用户任务状态而不是内部消息类型组织界面：Plan 表达整体路径，Ask 与 Tool Confirm 明确控制点，Timeline 聚合可忽略过程，SubAgent 只呈现有决策价值的子任务。",
          "取消与失败分开；未解决的问题、确认和错误不自动折叠。错误按用户可修复、账户状态和产品故障分流，而不是统一显示“重试”。",
        ],
      },
      {
        title: "04｜Plan／Ask／Confirm／Error 如何打断与恢复",
        body: [
          "通过真实 Session 回放、固定状态用例和交互原型验证信息层级，再用 PE 调试与 Vibe Coding 快速复现边界状态，重点检查 streaming、历史回放、取消、工具失败与子任务切换。",
          "验证目标不是界面是否更“干净”，而是用户能否判断当前阶段、下一控制点和失败后的有效动作。",
        ],
      },
      {
        title: "05｜状态契约如何保持稳定",
        body: [
          "将体验判断转成状态语义、聚合规则、打断条件、错误动作和恢复策略，使设计语言能够被工程稳定实现。",
          "同时把产品需求入口从故障反馈链路中拆出：保留成熟入口，但只收集模块、需求描述与参考图片，避免要求用户提交诊断日志。",
        ],
      },
      {
        title: "06｜反馈如何回到体验迭代",
        body: [
          "用用户可感知输出 × 运行状态 × 交互行为建立体验检查框架，把真实反馈按模块回流，并持续验证任务状态、过程反馈与失败恢复边界。",
        ],
      },
      {
        title: "07｜结果与责任边界",
        body: [
          "与团队共同形成覆盖计划、询问、执行过程、子任务、取消、失败与恢复的 Harness 体验框架，并推动关键状态语义、画布上下文回流与反馈闭环落地。",
          "我对问题定义、体验语义、方案推进和验收协作负责；底层架构、完整状态集合、精确自动折叠与后续工程演化属于团队成果。",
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
      { label: "真实 Session 筛选、回放、下载与 Judge 初判", status: "已上线" },
      { label: "5 维 19 Check 与证据约束", status: "已上线" },
      { label: "逐 Check 翻转与规则汇总重算", status: "已上线" },
    ],
    ownership: "从 0 到 1 主导产品方案、数据与评审工作流、信息架构和关键交互，并完成大部分前端与交互实现；与评测、算法、研发联合建设标准与接入。",
    coreDecision: "Benchmark 负责重点任务与版本产物比较，真实 Session 负责问题发现与过程归因；让 Judge 逐项判断，人工校准边界，再按规则汇总结果。",
    outcome: "把真实用户的完整创作过程沉淀为可组合筛选、回放、下载、复核与结构化回流的评测资产。",
    evidenceGroups: [
      {
        id: "scoring-shift",
        title: "真实 Session 如何进入评测闭环",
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
    interactiveModules: ["ScoringMethodToggle", "CheckExplorer", "CalibrationDemo"],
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
          "业务负责人可以组合筛选、完整回放、下载目标数据，再对 Judge 判断进行人工复核与校准；对话、任务、工具调用、素材和多媒体产物保持在同一创作过程里。",
          "效率信号用于发现和定位问题，不属于过程质量 Rubric。",
        ],
      },
      {
        title: "03｜为什么需要过程 Rubric",
        body: [
          "五个维度分别覆盖需求承接、工具与子任务执行、多轮收敛、意图达成，以及挫败与未解决风险，正对应 Agent 过程中的主要失效位置。",
          "19 条 Check 将这些过程问题拆成可核验的判断单元，并要求证据能够回到原始轨迹。",
        ],
      },
      {
        title: "04｜结果",
        body: [
          "将真实用户的完整创作 Session 组织成可筛选、可回放、可复核，并能回到 Benchmark 验证的评测资产。",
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
      "把 20+ 前沿生成式模型能力组织成连续、可控、可编辑的创作任务。",
    capabilities: [
      "Image Generation",
      "Video Generation",
      "Storyboarding",
      "Asset Reference",
      "Context Control",
    ],
    facts: [
      { value: "20+", label: "前沿生成式模型 API" },
      { value: "4 类", label: "核心创作工具" },
      { value: "生成 → 编辑", label: "连续创作路径" },
    ],
    statusSummary: [
      { label: "生成模型接入与四类创作工具", status: "已上线" },
      { label: "输入素材与资产引用", status: "已验证" },
      { label: "结果上下文自动承接", status: "探索" },
    ],
    ownership: "负责模型能力产品化、创作工具交互规划与接口联调，协同推动多模态能力落地。",
    coreDecision: "按用户创作动作组织能力，而不是按模型供应商或 API 列表组织产品。",
    outcome: "将分散的模型能力转化为可控、可编辑、可继续创作的用户生产力基建。",
    evidenceGroups: [
      {
        id: "workspace",
        title: "从模型能力到连续创作任务",
        purpose: "展示生成、选择、编辑与资产引用如何承接同一个创作目标。",
        status: "已上线",
        assets: [
          {
            src: "/evidence/multimodal-workspace.png",
            alt: "多模态创作流程中视频、图片、文件与编辑能力共同协作",
            caption: "同一创作任务中的模型调用、资产引用与后续编辑。",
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
        title: "可控、可编辑的创作路径",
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
        title: "按创作任务组织的能力矩阵",
        purpose: "按创作任务而不是供应商归类 20+ 款生成式模型 API。",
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
        title: "01｜为什么模型能力需要产品化",
        body: [
          "内容创作者需要的不是更多模型入口，而是能够从生成、选择、修改到继续创作的稳定路径。不同模型的参数、输入输出和编辑方式差异很大，直接暴露 API 会把学习成本留给用户。",
          "我的任务是统筹生成能力的交互规划与接口联调，将底层模型能力转成可控、可编辑的创作工具。",
        ],
      },
      {
        title: "02｜模型能力如何变成创作路径",
        body: [
          "不同模型的输入输出和参数差异，使用户难以判断该选择哪种能力、如何继续编辑，以及如何把多个结果组织成一条创作路径。",
          "核心矛盾是生成自由度与创作控制感：一次性好看的结果不等于可用的生产工具。",
        ],
      },
      {
        title: "03｜按创作动作组织能力",
        body: [
          "将能力按真实创作动作组织，而不是按模型供应方组织；围绕超分、补帧、局部重绘与智能分镜设计输入、预览、编辑和失败恢复。",
          "将输入、生成、预览、编辑和下一步动作组织为连续路径，让结果能够被继续修改和复用。",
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
          "完成 20+ 前沿生成式模型 API 的交互规划与协同接入，推动超分、补帧、重绘涂抹和智能分镜等工具从底层能力变成可编辑流程。",
          "将模型输出、输入素材和后续编辑动作组织成连续创作任务，降低用户理解底层模型差异的成本。",
        ],
      },
      {
        title: "06｜共同验收标准",
        body: [
          "同时检查模型输出质量与系统可用性：输入是否有效、等待是否可理解、结果能否继续编辑、失败后是否可恢复、Agent 是否正确承接当前资产上下文。",
        ],
      },
      {
        title: "07｜结果与责任边界",
        body: [
          "形成覆盖模型接入与多模态创作工具的产品经验，并把“可控、可编辑、可继续创作”沉淀为共同验收标准。",
          "Hub 的 Canvas 上下文回流、资产定位和失败恢复属于 Agent Harness 项目，不在本项目中重复归因。",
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
      "用可运行、可比较的原型缩短产品判断到验证的距离，再用受约束的 AI 协作推进工程实现。",
    capabilities: [
      "Claude Code",
      "Codex",
      "OpenCode",
      "Multi-Agent",
      "Worktree",
      "Vibe Coding",
    ],
    facts: [
      { value: "Prototype-first", label: "方案验证方式" },
      { value: "Rules + Skills", label: "协作约束" },
      { value: "Review → Gate", label: "人工决策节点" },
    ],
    statusSummary: [
      { label: "Agent 辅助交付与隔离验证", status: "已上线" },
      { label: "PRD—原型—测试协作链", status: "已验证" },
      { label: "无人参与的全自动发布", status: "探索" },
    ],
    ownership: "个人主导 replicate-ui-prototype；参与项目级 AI 协作体系建设，负责产品判断、上下文组织、原型验证和关键验收。",
    coreDecision: "先用可运行原型比较和验证产品范式，再用规则、Skill、Agent 角色与人工 Gate 约束协作链路。",
    outcome: "形成从模糊输入到可运行验证、工程可读 PRD 和可审查交付链的 AI-Native 产品迭代方式。",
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
        title: "原型到工程输入",
        purpose: "展示如何把方向比较、原型验证和工程可读输入连接起来。",
        status: "已验证",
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
        title: "01｜为什么需要可运行验证",
        body: [
          "复杂 Agent 产品的许多问题只有在真实 streaming、工具状态和数据中才会暴露。仅靠文字沟通或静态 PRD，容易把关键判断留到工程后期。",
          "我的目标是让产品判断尽早进入可运行、可比较的验证，同时保持设计、工程和算法边界清楚。",
        ],
      },
      {
        title: "02｜哪些判断不能交给自动化",
        body: [
          "传统交付中，方向未定时缺少可比较的运行方案；方向确定后又容易在需求、实现和测试之间发生语义损耗。直接让 Agent 自由改代码，还会破坏既有组件和工程约束。",
          "核心矛盾不是“人工还是 AI”，而是如何让 AI 加速产品判断与验证且不降低可审查性。",
        ],
      },
      {
        title: "03｜如何把模糊输入变成工程问题",
        body: [
          "优先用并排原型和真实组件约束验证产品范式；再将仓库规则、Skill、Agent 角色、Review、MR Gate 和回滚组织成可审查协作链；最后把结论写成工程可读输入。",
          "高风险改动保留人工确认与代码审查；Vibe Coding 服务于交互验证、数据探查和边界复现，不替代产品与工程决策。",
        ],
      },
      {
        title: "04｜可运行原型如何验证判断",
        body: [
          "组合 Claude Code、Codex、OpenCode、worktree 与多 Agent 协作：从仓库规则、真实运行状态和既有组件建立事实，再生成原型、实现最小路径、运行测试并回看差异。",
          "个人主导 replicate-ui-prototype，使多组件联动、方向未定的方案能够快速产出高保真、可比较、可分享的 HTML 原型。",
        ],
      },
      {
        title: "05｜AI 协作如何受约束",
        body: [
          "把验证结论转成状态模型、数据字段、接口约束、Rubric 与验收用例，使研发和算法能够理解“为什么这样做”以及哪些边界不可破坏。",
          "沉淀从模糊输入、方案比较、可运行原型到测试、Review 和回写的协作方式，但不把它包装为无需人工判断的一键上线系统。",
        ],
      },
      {
        title: "06｜Review／Gate 如何守住边界",
        body: [
          "同时检查交付效率和质量：是否复用既有系统、是否覆盖失败状态、是否可回滚、是否通过测试、是否保留人工审查点，以及验证结论能否回到产品决策。",
        ],
      },
      {
        title: "07｜结果与责任边界",
        body: [
          "形成了以可运行验证为核心、以规则和人工 Gate 保障可审查性的 AI-Native 产品迭代方式，并将其用于复杂 Agent 产品与原型验证。",
          "我对产品判断、验证设计、原型实现和验收负责；研发主导的项目级协作体系、生产系统工程实现、发布运维与后续团队迭代不扩大为个人成果。",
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
