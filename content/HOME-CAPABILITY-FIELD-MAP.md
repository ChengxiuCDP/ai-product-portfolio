# Capability Field：候选术语映射表

> 状态：**待负责人确认，尚未进入运行时**。  
> 目的：把可追溯的、具有 Agent / AI / Harness 业界通用性的概念归入可阅读的技术簇，再建立四项目多对多关系。  
> 记法：AH = `agent-harness`，SE = `session-eval`，MC = `multimodal-creation`，AD = `ai-native-delivery`。

## 证据使用规则

- `简历` 是项目归属、职责和公开事实的硬基线；`Brief` 约束各项目边界；`项目正文`提供已经公开的页面措辞；`Narrative`只补充已确认的能力叙事。
- 映射表示“该项目公开材料足以支持这个术语”，不表示个人独占该项工程能力，也不把同一运行时机制无限泛化到其他项目。
- 每个词只归入一个**显示类别**，但可关联多个项目。类别是空间阅读结构，不是事实归属。
- 跨项目词定义为关联 `>=2` 个重点项目；其数量必须占全部显示词至少 **50%**。项目特有的实现名词只保留在「公开依据」中，不应挤占显示词。

## 1. Agent 系统

| 显示词 | 项目 | 公开依据 |
| --- | --- | --- |
| Agent Orchestration | AH、MC、AD | AH 的职责链；MC 的 Agent 编排；AD 的 Agent 角色与任务流程 |
| Task Planning | AH、AD | AH 的 planner / Stage Execution Plan；AD 的任务拆解和实现流程 |
| Tool Calling | AH、MC、AD | AH 的工具调用；MC 的 Agent 可调用能力；AD 的 MCP 工具边界 |
| Skills | AH、AD | AH 的 Skill 调用；AD 的可执行 Skill |
| Multi-Agent Coordination | AH、AD | AH 的子任务与职责链；AD 的 Agent 角色协作 |
| Context Management | AH、MC、AD | AH 的 Canvas / Asset 上下文；MC 的资产与连续创作；AD 的规则随目录加载 |
| Task Workflow | AH、MC、AD | AH 的任务链；MC 的连续创作任务；AD 的需求—实现—验证流程 |
| Multimodal Agent | AH、MC | AH 的多模态 Agent 创作；MC 的多模态创作体系 |

## 2. 任务运行与控制

| 显示词 | 项目 | 公开依据 |
| --- | --- | --- |
| Task State | AH | 简历「任务状态」；AH 事实卡 |
| Process Semantics | AH | 简历「展示、隐藏与打断规则」；AH 正文「02｜决定权」 |
| Human-in-the-Loop | AH、SE、AD | AH 的控制点；SE 的人工复核；AD 的人工验收 |
| Failure Recovery | AH、MC | AH 的失败恢复；Brief 的 MC「失败模式」 |
| Retry & Cancellation | AH | AH 的局部重试、取消与恢复 |
| Session Replay | AH、SE | AH 的真实 Session / 历史回放；SE 的完整回放 |
| Execution Trace | AH、SE | AH 的过程语义与真实 Session；SE 的 Trace、证据定位与回放 |
| State Synchronization | AH、MC | AH 的 Canvas / Asset diff 回流；MC 的生成、编辑与资产复用 |

## 3. 评测与可观测性

| 显示词 | 项目 | 公开依据 |
| --- | --- | --- |
| Agent Evaluation | AH、SE | AH 的产品 Harness 与评测 Harness 连接；SE 的评测闭环 |
| Observability | AH、SE | AH 的过程语义与反馈；SE 的可筛选、可回放、可复核资产 |
| Benchmark | SE | 简历「Agent Eval 基建」；SE 摘要 |
| Batch Filtering | SE | Brief「批次筛选」；SE 正文「02｜工作台」 |
| Signal Screening | SE | 简历「11 个信号初筛」 |
| Evidence Grounding | SE | Brief「Evidence」；SE 正文「03｜Agent-Eval 的核心」 |
| Rubric & Checks | SE | 简历「19 条可追溯 Check 的 Rubric」；SE 正文 |
| LLM-as-a-Judge | SE | 简历「LLM-as-a-Judge 初判」 |
| Feedback Loop | AH、SE、MC | AH 的反馈闭环；SE 的结构化回流；MC 的持续创作修改 |

## 4. 生成式模型与创作

| 显示词 | 项目 | 公开依据 |
| --- | --- | --- |
| Multimodal AI | AH、MC | AH 的多模态 Agent 创作；MC 的异构模型与创作能力 |
| Model APIs | MC | 简历「20+ 前沿生成式模型 API」；MC 摘要 |
| Generative AI | MC | 简历「生成式模型 API」；MC 摘要 |
| Image Generation | MC | MC `capabilities` |
| Video Generation | MC | MC `capabilities` |
| Creative Toolchain | AH、MC | AH 的资产、插件、剪辑能力；MC 的创作工具产品化 |
| Generation / Editing | AH、MC | AH 的生成、编辑任务链；MC 的生成与编辑能力切片 |
| Asset Context | AH、MC | AH 的资产上下文回流；MC 的 Canvas / Asset 能力边界 |

## 5. AI 协作交付与治理

| 显示词 | 项目 | 公开依据 |
| --- | --- | --- |
| AI Coding | AH、AD | AH 的边界状态复现；Brief 的 AI-Native 主结论 |
| Rapid Prototyping | AD | 简历「高保真 HTML 交互原型」；Brief 的原型分支 |
| Product Specification | AD | 简历「工程可读 PRD」与探索访谈 |
| Design Contract | AD | 简历；Brief 的项目级 Harness 机制 |
| MCP | AD | 简历「MCP 能力」；Brief 的项目级协作体系 |
| Validation Gate | AD | 简历「测试、Review、MR Gate 与回滚」；Brief |

## 审阅结论

- 候选显示词：**39** 个；其中 **21** 个关联至少两个重点项目，跨项目比例为 **54%**。
- 显示词优先采用行业通用概念，例如 Agent Orchestration、Tool Calling、Context Management、Observability、Human-in-the-Loop 与 Validation Gate；`media-agent`、`task id`、`19 Checks`、`semantic token`等项目实现细节只保留为证据，不单独显示。
- 不进入词表：内部路径、人员 / 模型供应方信息、未公开指标、泛化的“向量 / embedding / RAG”等外部概念，以及不具备项目归属的装饰词。
