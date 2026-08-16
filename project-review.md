# 项目页 Review（2026-08-15）

> 范围：首页 + 四个项目页（agent-harness / session-eval / multimodal-creation / ai-native-delivery）。
> 方法：按 AGENTS.md 顺序通读规范与简历基线 → 代码走读（content.ts / [slug]/page.tsx / project-evidence.tsx / components.tsx）→ 数据字段消费与证据资产核对 → 视觉规范值域抽查 → lint/test/build + 双宽度渲染验证。
> 原则：只修已确认规则内的问题；事实、归因、产品取舍类一律只报告。

## 一、结论总览

四个项目页的叙事链、事实锚点、证据交互与隐私边界整体健康，契约测试（19 项）覆盖了大部分红线。本轮发现并修复 5 类规则内问题，另有 6 项排版取舍与 3 项交互细节留给负责人决定。

## 二、本轮已修复（commit bfdf6fc）

| 类别 | 问题 | 修复 |
| --- | --- | --- |
| 排版 | 首页 work/experience 区块底部 150/160px，违反「区块节奏只允许 60/80/100/120」 | → 120px |
| 排版 | 四处 gap 不在间距档位（7/13/35/42/65px） | → 8/14/32/40/60px |
| 密度 | 四组短文本卡固定 min-height（decision-compare 280/170、harness-control-rules 200、harness-mechanism-context 160）违反 §7 内容优先 | 移除 |
| 数据 | 内容模型孤儿字段 interactiveModules、supportingCapabilities（定义但全站无消费） | 删除 |
| 证据 | session-eval 批次总览证据索引编号跳号（01/02/04） | → 01/02/03 |

修复后 5 路由 × {1440, 390} 无横向溢出，lint/test/build 全过。

## 三、叙事层（通过）

- 四页均按「问题 → 角色边界 → 判断取舍 → 方案 → 证据 → 验证/结果」组织，h2 编号章节与 Brief 主线一一对应；30 秒摘要区（职责/核心判断/体系产出/当前状态）四页齐备。
- 归属语言合规：Harness「主导…联合落地」、Session-Eval「与评测、算法、研发联合建设」、AI-Native「参与研发主导的项目级 AI 协作体系」，未把团队 Runtime/工程体系写成个人交付。
- 状态词合规：已上线/已验证/探索 chip 与证据 source（真实截图/真实脱敏/脱敏示例/演示素材）+ redaction 说明全部分离表达。
- 项目间边界清晰：Harness 页把 Canvas 视觉证据指向多模态页；多模态页 §06 声明 Hub 任务状态属于 Harness 页；无跨页重复归因。
- Session-Eval 最低覆盖链路完整（批次筛选→待评队列→完整轨迹→19 Check→Evidence→Judge→人审→回流），工作台截图 focus 覆盖全部环节。
- AI-Native 双轨叙事收敛在单一运行时模型（aiNativeDeliveryModel），无「六段式交付链」残留（测试锁定）。
- 简历锚点全部命中：11 信号、约 500/天、5 维 19 Check、LLM-as-a-Judge、20+ API、超分/补帧/重绘涂抹/智能分镜、工程可读 PRD、replicate-ui-prototype、海螺 AI 与 MiniMax Hub 边界。
- 首页 UMass Boston / Harvard CAMLab 经历为负责人确认保留的扩展经历（plan.md 有记录），非漂移。

## 四、数据层（待负责人决定）

1. **session-eval 与 ai-native 的 decisionComparisons 字段未渲染**。session-eval 属测试锁定的一画布约束（有意，不动）；ai-native 的「否决路径/最终判断」语义已由 §01/§02 与 boundary-note 表达，但字段本身是孤儿。选项：在合适位置渲染，或删除该字段。
2. **period 口径不齐**：harness / session-eval 为「2026」，ai-native 为「2025.12—2026.07」，multimodal 为空（首页卡片自动隐藏）。建议统一口径。
3. evidenceGroups 的 title/purpose/status 全站不渲染（hideTitle/hideMeta）——已按 VISUAL-SPEC §12 登记例外，字段保留承担文档职责。

## 五、排版层（待负责人决定，未改动）

以下固定高度与 §7 存在冲突，但涉及首页观感或空间关系，需负责人拍板「删除」或「按 §12 登记例外」：

| 位置 | 现值 | 性质 |
| --- | --- | --- |
| .project-card | 400px（900 下 380 / 620 下 360）+ space-between | 首页 2×2 卡片等高策略 |
| .hero | 360px | 首屏最小高度 |
| .eval-loop-diagram article | 92px | 流程图节点对齐箭头 |
| .decision-compare__arrow（移动端） | 60px | 结构连接区，同类已登记 bridge 90px |
| .screenshot-evidence__supporting small | 32px | 缩略图说明对齐 |

另：§13 存量中性色残留（#aaa / #a9aaa4 / #e7e7e0 / #f4f4f0 / #fff2ee）仍存在 3 处命中，属「遇到相关组件修改时替换」的 backlog；og.png 为 1MB 首版图，性能优化候选。

## 六、交互与可访问性（P3，可后续统一处理）

- 五处 role=tab 组件未实现方向键导航（完整 tabs ARIA 模式要求 ArrowLeft/Right）；Enter/Space 原生可用。
- 灯箱打开时焦点未移入对话框、无 focus trap；Escape 关闭已实现。
- 建议：统一封装 TabGroup / Lightbox 组件后再逐页替换，避免单页补丁。

## 七、未来扩展点（对应外部作品与文章方向的现实路径）

- 已有真实外链：MiniMax Hub 官网（正文自动链接）、Figma「过往作品」原型、GitHub 仓库、Cloudflare 上线地址。
- 文章层：INTERVIEW-STAR-NARRATIVE.md、content/ 面试复盘与速记、Session-Eval 复盘是现成底稿；确认公开边界后可转 1–2 篇公开文章挂载。
- Skill 层：replicate-ui-prototype 本身可公开化（说明页 + 可运行 demo 链接），与 AI-Native 页面证据呼应。
- 不建议现在硬凑外部链接；等真实产出自然生长（与负责人「不硬凑」原则一致）。

## 八、验证记录

- npm run lint ✓；npm test 19/19 ✓（含 build）；node scripts/export-static.mjs 导出 6 路由 ✓。
- 5 路由 × {1440, 390} 无横向溢出（CDP 实测 scrollWidth == innerWidth）。
- 桌面与手机人工目检留给负责人（本轮为结构审查，不做审美验收）。
