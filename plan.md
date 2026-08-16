# 执行计划：项目集叙事规范与网站叙事治理

> 状态：已完成
> 性质：当前工作区任务计划，不进入运行时、不进入公开页面、不部署
> 长期规范：[`content/PORTFOLIO-NARRATIVE-SPEC.md`](content/PORTFOLIO-NARRATIVE-SPEC.md)

## 1. 当前目标

将 Pi 生成的历史 STAR 执行计划拆分为：

1. 长期有效的项目集叙事规范；
2. 基于简历事实基线的面试准备文档；
3. 有证据支撑的项目页叙事修复。

网站继续作为简历的证据层。负责人聚焦事实、个人归因、核心判断与叙事方向；Agent 负责页面结构、技术实现、视觉一致性、响应式和回归验证。

## 2. 规范读取顺序

执行前按以下顺序读取并区分职责：

```text
AGENTS.md
→ content/PORTFOLIO-NARRATIVE-SPEC.md
→ content/PROJECT-SITE-BRIEF.md
→ content/EVIDENCE-INTERACTION-CONTRACT.md
→ content/VISUAL-SPEC.md
→ content/尹承修_新版简历.md
→ 相关实现与测试
```

`content/archive/` 只用于追溯历史；`content/archive/项目网站优化-STAR证据化叙事.md` 不再作为当前规则来源。

## 3. 已确认的事实与边界

- 四个项目页已经具备完整的 STAR 思考骨架，当前重点是内容闭环和字段消费一致性，不重做整体页面。
- Session-Eval 的 `decisionComparisons` 数据已经存在，页面尚未渲染。
- Agent Harness 的关键判断是将底层事件转译为用户任务语义；新增否决对比只能使用已有事实，不虚构方案或竞品。
- UMass Boston / Harvard CAMLab 首页经历属于负责人有意保留的扩展经历，本轮不修改首页经历区；面试文档只标记原始口径待核。
- 当前公开模型 API 口径以简历中的 `20+` 为准；归档文档的 `10` 不直接写入公开页面。

## 4. 交付物

### 4.1 长期规范

创建 `content/PORTFOLIO-NARRATIVE-SPEC.md`，包含：

- 项目集总叙事和四个项目的能力递进；
- 单项目“问题 → 角色边界 → 判断取舍 → 方案 → 证据 → 验证/结果”契约；
- 简历、网站和面试的职责区别；
- 事实、归属、状态和证据规则；
- Owner / Agent 责任边界；
- 内容漂移检查与完成验收标准。

### 4.2 Agent 启动索引

更新 `AGENTS.md`：

- 增加项目集叙事规范的读取顺序；
- 要求内容/叙事问题先做规范和事实审计，再进入浏览器微调；
- 保留现有 Evidence Contract、Visual Spec、隐私和工作区保护规则。

### 4.3 面试叙事文档

创建 `content/INTERVIEW-STAR-NARRATIVE.md`：

- 四个项目按 Situation、Task、Action 判断、Action 方案、Result 证据、Reflection 展开；
- 仅基于当前简历和已确认公开边界；
- 提供数字口径、常见追问、责任边界和迁移能力；
- 明确这是个人准备文档，不是网站运行时内容或事实基线。

### 4.4 项目页修复

- 只在必要位置补充 Result 与验证方式的显式连接；
- 渲染 Session-Eval 已存在的决策对比数据；
- 为 Agent Harness 增加有事实依据的“底层事件堆叠”与“任务语义组织”对比；
- 复用已有 `decision-compare` 组件和样式；
- 不新增证据资产、不改首页经历区、不改简历和归档文档。

## 5. 当前风险处置

| 风险 | 本轮决定 |
|---|---|
| 归档 `10` 与简历 `20+` 不一致 | 公开内容以 `20+` 为准；面试文档保留内部待核说明 |
| Agent Harness 结果主要是体系产出 | 使用“形成/推动/建立”表达，不虚构业务提升 |
| UMass/CAMLab 指标来源未完全核验 | 首页不改，面试文档标记待核 |
| Session-Eval 信息密度增加 | 复用既有组件，验证桌面、移动端和约 620px 中间宽度 |
| 工作区已有未提交改动 | 执行前后只修改本计划范围，保留无关 diff 和未跟踪文件 |

## 6. 验证与完成记录

执行：

```bash
npm run lint
npm test
npm run build
```

同时检查：

- 四个项目路由和公共简历页正常渲染；
- 1440px、390px，以及 Session-Eval 约 620px 宽度无溢出和文本裁切；
- `decisionComparisons` 字段与页面渲染消费一致；
- Result、证据和验证形成显式链路；
- 状态、归属、简历锚点、隐私边界和项目术语没有新增漂移；
- 证据索引、放大、关闭、键盘和移动端交互不被破坏。

完成后补充：

- 实际修改文件；
- lint / test / build 结果；
- 浏览器检查结果；
- 尚未解决的事实或产品判断问题。

### 本次完成记录

- 已创建 `content/PORTFOLIO-NARRATIVE-SPEC.md`，将项目集总叙事、事实边界、证据闭环、Owner/Agent 分工和漂移检查固化为长期规则。
- 已创建 `content/INTERVIEW-STAR-NARRATIVE.md`，包含四个项目的六段面试结构、数字口径和追问防线。
- 已重写本文件，移除完整历史归档内容，仅保留当前任务和完成记录。
- 已更新 `AGENTS.md`，要求内容/叙事问题先经过规范、事实和结构审计。
- 已补齐四个项目 Result 与验证方式的显式连接。
- 已渲染 Agent Harness 与 Session-Eval 的决策对比卡，并复用既有组件和样式。
- `npm run lint`：通过。
- `npm test`：13/13 通过。
- `npm run build`：通过。
- 浏览器检查：四个项目页在 1440px、390px 无横向溢出；Session-Eval 在约 620px 无横向溢出；证据放大与 Escape 关闭交互通过；控制台无 warning/error。

### 保留的后续事项

- UMass Boston / Harvard CAMLab 扩展经历仍按负责人决定保留；相关指标在正式面试前核对原始材料。
- 归档文档中的 `10` 与当前简历 `20+` 仍保留为历史口径差异；公开页面统一使用 `20+`。
