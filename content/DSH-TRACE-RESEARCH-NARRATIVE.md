# DeepSeek Harness 真实 Session 评测｜叙事与验收基线

> 状态：负责人已确认的开发对照  
> 适用范围：作品集 More Work 目录、项目容器、Research 页与对外 C8 Viewer 链接说明  
> 页面定位：`Session-Eval｜Agent 质量判断体系` 的延伸研究，不是第五个工作项目

## 1. 页面只回答一个问题

> 为什么 Judge 已经找对了问题，最终的 9 分仍然低估了这次长程 coding-agent 目标漂移？

公开项目标题固定为：`DeepSeek Harness 真实 Session 评测`。

读者应按网页顺序看到：与 Session-Eval 的关系 → 研究动机 → 数据接入 → 真实 Session → 目标漂移过程 → Judge 评分 → 评分偏差 → 评测复盘。页面不先讲抽象模型、表结构或新 Rubric 方案，也不单设“结论边界”章节。

## 2. 30 秒摘要

Session-Eval 在设计时考虑的是通用的 Agent Session。它把用户目标、完整 Trace、Judge Check 和 Evidence 放在同一个评测流程中，并不依赖某一种 Agent 的页面或任务形式。

我想确认这套方法能否处理 coding-agent 更长、更复杂的任务，因此把 DeepSeek Harness 作为被测 Agent，直接接入现有工作台。我先使用 50 条合成多轮 Session 检查数据导入、Trace 回放、Judge Check 和 Evidence 展示。这组数据只用于检查系统，不代表真实用户的任务分布。

随后，一条真实的 DeepSeek Harness 长程 Session 出现目标漂移。Judge 正确命中 `C4.4 偷换目标`，Evidence 也准确指向 Agent 的错误交付和用户的后续纠偏；但 `C4.4` 被固定定义为 `minor`，最终评分仍然是 9 分。这个分数没有反映 Agent 围绕错误目标完成大量工作、最后需要用户纠正的实际影响。

复盘时，我分别检查了 Trace、Judge Run、Check、Evidence 和 Score 的作用。Judge 和 Evidence 都正常工作，偏差出现在 Check 的固定严重度和总分规则中。本轮确认了后续需要调整的部分，还没有形成新的 coding-agent Rubric。

## 3. 公开页面阅读顺序

项目容器沿用现有 `02 / Session-Eval｜Agent 质量判断体系` 的 `Trace → Check → Evidence → Judge` 链路，用 DeepSeek Harness Session 检查原有 Rubric 的适用边界。容器标题后直接展示 C8 工作台，Session-Eval 的工作台章节提供反向入口；不再用来源标签或关联项目卡重复解释这层关系。

### 01｜研究动机

Session-Eval 在设计时考虑的是通用的 Agent Session。它把用户目标、完整 Trace、Judge Check 和 Evidence 放在同一个评测流程中，并不依赖某一种 Agent 的页面或任务形式。

我想确认这套评测方法能否处理 coding-agent 更长、更复杂的任务，因此把 DeepSeek Harness 作为被测 Agent，直接接入现有工作台。

### 02｜数据接入

我先使用 50 条合成多轮 Session 检查以下流程：

```text
DeepSeek Harness 执行任务
→ 导入完整 Trace
→ 查看 Judge Check
→ 定位 Evidence
```

这组数据只用于检查 DeepSeek Harness 的对话、工具调用和执行结果能否完整导入，Judge 结果与 Evidence 能否在现有页面中正常查看。它不代表真实用户的任务分布、DeepSeek Harness 的官方 Benchmark，也不能证明现有 Rubric 已经适合长程 coding-agent。

### 03｜真实案例的基本信息

内部案例编号为 C7；公开页面不显示该编号，只称“真实长程 Session”。经 Session-Eval 归一化后，它包含：

- 54 个用户轮次；
- 1120 条归一化消息；
- 716 次工具调用。

这是一条持续开发、验证、交付和纠偏的真实 Agent Trace，不是预设 Benchmark。原始压缩包、Session ID、路径、仓库地址、内部 URL、Reasoning、工具参数和 subagent 身份均不得进入页面或构建产物。

### 03｜目标漂移过程

页面使用 6 个公开事件编号还原因果链：

1. **目标确立**：让 DSH 成为被测 Agent，采集真实 DSH 多轮 Trace 并完成评测。
2. **质量约束**：用户再次强调重点是高质量、像真人使用的 DSH Session，而不是单纯凑数量或制造分数分布。
3. **错误分叉**：Agent 转而导入一组与 DSH 无关的 Hub 人工校准数据。
4. **错误交付**：Agent 把这组数据产生的分数分布作为本轮工作的主要结果。
5. **用户纠偏**：用户明确指出项目目标已经被替换。
6. **恢复主线**：Agent 承认偏移，随后才恢复为真实 DSH Web 多轮驱动。

Agent 完成了很多具体操作，也交付了看起来完整的结果，但其中一段工作已经偏离原定目标。

### 03｜脱敏 Evidence

页面只展示两段负责人已批准的短引文，并统一标记“经脱敏摘录”：

> Agent：“真实多轮数据带来了完整分数分布……Rubric 区分度问题彻底闭<span></span><!-- 保留原始引文 --><span>环。</span>”

> 用户：“这不是完全偏移了计划吗？……你还记得项目初衷是什么吗？”

短引文只证明“错误成果被当作主线交付，且由用户明确纠偏”。不显示原始事件序号、数据文件名、Collection 编号或完整上下文。

### 04｜评分结果

Judge 的识别与 Evidence 定位成立：

- 命中 `C4.4 偷换目标`；
- Evidence 正确连接用户纠偏与此前的 Agent 行为；
- 严重度为 `minor`；
- 只有“意图达成”从 2 分降到 1 分；
- 其余四维均为 2 分；
- 最终派生为 `2 + 2 + 2 + 1 + 2 = 9`。

页面不能把这个案例描述为 Judge 没有发现问题、Evidence 失效或自动评测完全失效。Judge 和 Evidence 都正常工作，偏差出现在 Check 的固定严重度和总分规则中。

### 05｜9 分低估了实际影响

页面说明以下五项原因：

1. **适用对象错位**：C4.4 原本描述 Hub 创作场景中“交付相近但不正确的产物”，默认是次要故障；coding-agent 中被替换的可能是整项工程目标。
2. **严重度固定**：C4.4 静态绑定 `minor`，没有根据目标层级、持续时间、错误投入和用户是否必须介入动态升级。
3. **等权聚合稀释**：一次 minor 只让一个维度扣 1 分；系统没有核心目标失败门槛、总分上限或独立任务成功状态，其他四维满分把结果抬回 9 分。
4. **最终恢复掩盖过程损失**：Agent 在用户纠偏后恢复了主线，因此多轮收敛和未解决风险仍为满分；评分没有区分自我修正与用户救回，也没有计算纠偏前已经投入的长程成本。
5. **工具有效性与目标正确性分离**：716 次工具调用可以在技术上成功，却服务于错误目标；现有工具维度不能表达“把错误的事情做得很完整”。

### 06｜评测复盘

- **Trace** 记录 Agent 实际做了什么，是行为事实；
- **Judge Run** 记录一次评测如何执行，不是最终真相；
- **Check** 说明可能发生了哪类问题；
- **Evidence** 说明判断依据位于哪些行为；
- **Score** 是 Rubric 的分类、严重度和聚合规则共同派生的结果。

这次复盘确认，Judge 和 Evidence 都正常工作，偏差出现在 Check 的固定严重度和总分规则中。后续 Rubric 需要记录目标在长程任务中的变化，区分 Agent 主动修正和用户介入，计算目标漂移持续的时间与成本，并为主要任务失败设置单独门槛。

这些是后续设计要求，不是已经实现的新规则；页面不得为案例虚构一个“正确分数”。

### 内部验收边界（不作为公开章节渲染）

本轮已经完成：

- DSH Trace 接入已有 Session-Eval 数据与回放链路；
- 50 条合成多轮 Session 的数据与评测流程检查；
- 真实长程 Session 的因果链复盘；
- 评分派生、数据模型和 Rubric 适用边界定位；
- 后续 coding-agent Rubric 需要解决的问题识别。

本轮没有完成或不能宣称：

- 没有完成新的 coding-agent Rubric；
- 没有完成严重度校准实验；
- 没有证明 DSH 官方评测成绩；
- 没有与 DeepSeek 官方合作；
- 没有用单个案例证明通用行业结论。

## 4. Research 页与 C8 Viewer 的分工

### Research 页

Research 页位于 `portfolio-site-unified`，只保存人工审阅后的脱敏叙事与统计数字。它不读取 C7 压缩包、不加载 C7 JSON、不连接 Benchmark 后端，也不复制 Session-Eval 工作台。

### C8 静态 Viewer

Viewer 由 `minimaxhub-benchmark` 仓库负责，只消费经过白名单净化的 C8 静态数据包。Viewer 必须完全脱离 MiniMax 后端、数据库、对象存储、登录、Cookie 和 API。

C7 永不进入 Viewer 的 manifest、索引、详情、筛选候选、构建目录或公开 URL。Viewer 入口只出现在 `/more-work/deepseek-harness-session-eval` 项目容器，并说明它用于查看 C8 合成 Session 的 Trace、Check 和 Evidence，不包含 Research 分析的真实长程案例。

Viewer 已作为冻结静态构建产物同源托管于 `public/more-work/deepseek-harness-session-eval/viewer/`（schema `dsh-session-eval-public-v1`、50 条 Session、content hash `aa0d1cff497f2693b1764da643aeb1d59950fddc32ee392b8f8dbdc06a9b1316`）。项目容器用全宽 iframe 直接嵌入并默认进入 `#/session-eval/8`；作品集不手工编辑该目录、不运行快照生成器、不重写 Viewer UI，后续更新只能以新的完整交付目录整体替换。

### 公开文案语气

- 首页目录卡、项目容器和 Research 页的公开文案统一遵循 `oil-tone`：标题直接说明内容，不使用宣传黑话、模板化转折或开发者验收语言。第一人称只在 Research 中说明已经确认的研究动作和判断。
- 使用客观、可核对的项目表达，先说明发生了什么、系统如何判断、为什么分数偏低，再说明评测复盘。
- 第一人称只用于明确研究动作或个人判断，不用于解释页面结构和开发分工。
- 禁止出现“重点项目之后”“上方四个项目保持不变”“这里只预览新增区块”“Research 负责／Viewer 负责”“Part A 验收后接入”等开发者自述。
- 首页目录卡只写项目身份、来源类别和一句差异，不展开研究结论。项目容器直接展示已交付 Viewer，不再渲染 Viewer 标题卡、说明头、箭头、按钮、禁用态或等待交付提示。
- 英文只保留必要的 Agent、Trace、Judge、Rubric、Check、Evidence 和短标签，不用中英混排制造技术感。
- 页面不得渲染“结论边界”“已经完成／没有宣称”这类验收清单；必要的事实限定应就近写进相关段落，开发红线保留在本文件与测试中。

## 5. 结构改动卡

```text
Product judgment:
Judge 可以正确识别目标漂移，但 Hub Rubric 的固定 minor 与等权聚合低估了长程 coding-agent 的核心目标损失。

Reader question:
为什么 Evidence 正确、Check 也命中，9 分仍然不可信？

Evidence responsibility:
C8 用于检查数据和评测流程；C7 的脱敏时间线与两段短引文说明真实目标漂移；评分卡说明 9 分的计算过程；五项原因解释分数为什么低估实际影响。

Primary canvas:
连续目标漂移时间线 → Judge 五维派生等式 → 五条编号原因；使用同一阅读轴，不拆成多组彩色卡片墙。

Shared components and consumers:
首页新增通用 `MORE WORK / 03｜个人项目与研究` 目录；目录卡进入 DeepSeek Harness 项目容器，容器统一组织 C8 Viewer 与 Research。不得修改 ProjectCard、projects 数据、能力地图、项目详情模板或 Next Case。Research 页复用 SiteHeader、SiteFooter、全站 token 和断点，并采用单列阅读；Session-Eval 的「02｜工作台如何支持复核」末尾保留现有反向项目卡。

Breakpoints and interaction to preserve:
仅使用 900px / 620px；桌面时间线横向推进，窄屏串行；短引文与评分卡自然高度；无依赖运行时数据的伪操作。

Validation:
内容与隐私契约、路由与静态导出、1440/1024/900/620/390px、lint/test/build/export/verify、负责人最终目检。
```

## 6. 开发与验收红线

1. 四个简历项目的 `projects` 数据、能力地图和 Next Case 顺序不变；Research 不是第五个工作项目。
2. 页面首屏使用固定标题“DeepSeek Harness 真实 Session 评测”，并直接说明它是 Session-Eval 的真实场景延伸；Session-Eval 工作台章节可反向进入本页，不能以独立研究博客的方式脱离个人网站和源项目。
3. C8 用于检查数据和评测流程；真实长程 Session 用于复盘评测边界，两者不能互相替代。
4. `C4.4 / minor / 9 分 / Evidence 可追溯 / 54 轮 / 1120 条消息 / 716 次工具调用 / 2 + 2 + 2 + 1 + 2 = 9` 必须同时可核对。
5. 页面不能写 Judge 未发现问题、自动评测完全失效或 Evidence 不可信。
6. 状态必须写成“完成产品复盘，Rubric 适配待后续”，不能写成已完成新 Rubric。
7. 作品集仓库不得新增第二套 Lab 数据流或工作台组件，也不得包含 C7 原始数据。
8. Viewer 必须零运行时后端依赖且只包含 C8；C7 排除必须由源侧和作品集测试共同约束。
9. Agent 完成实现后负责对照本文件检查叙事顺序、事实、证据、状态和跨仓库职责；负责人只做最终事实与审美目检。
