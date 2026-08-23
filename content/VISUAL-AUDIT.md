# 全站视觉一致性评估报告｜首页 + 4 项目页

> 状态：评估报告，修复实施见 `refactor/visual-consistency` 分支（基线 tag：`pre-visual-consistency`）
> 日期：2026-08-08
> 范围：`/`、`/projects/agent-harness`、`/projects/session-eval`、`/projects/multimodal-creation`、`/projects/ai-native-delivery`（简历页按独立协议排除）

## 执行摘要

- 基线状态：`npm run lint` 通过（0 错误）；`npm test` 12/12 通过（含 build）；评估期间未修改任何源码。
- 抽查方法：代码级值抽取 + 运行时几何检查（5 路由 × 1440/1024/901/900/621/620/390 共 35 组）。
- 结论：P0 ×1（真实布局溢出）、P1 ×3（同层级明显不统一）、P2 ×7（系统级漂移）。

## P0 — 真实布局问题

### P0-1 Session-Eval 评测闭环图在 621–910px 区间横向溢出

- 位置：`app/globals.css` 的 `.eval-loop-diagram`、`.eval-loop-diagram > section`、`.eval-loop-diagram__steps`；影响 `/projects/session-eval`。
- 现状：组件固有最小宽度约 687px（section 网格为 `150px 1fr`，steps 为 flex）。实测 910px 溢出 6px、901px 溢出 15px、621px 溢出 104px；900px 与 620px 恰好恢复。
- 原因：`1fr` 轨道实际是 `minmax(auto, 1fr)`，内容固有最小宽度撑开轨道；900/620 两个断点之间无适配。
- 修复：section 网格改 `150px minmax(0, 1fr)` 并加 `min-width: 0`；若仍有 strong 文本溢出则允许换行。
- 后续（已关闭）：`.eval-loop-diagram` 整体已被 `EvalLoopDiagram` 内联 SVG 取代，相关 CSS 已从 `globals.css` 删除；该组件改为固定 800 viewBox + `min-width: 720px` 内部横向滚动，621–910px 区间不再存在页面级横向溢出。登记见 `VISUAL-SPEC.md` 的「项目页结构示意图」条目。

## P1 — 同层级明显不统一

### P1-1 `.eyebrow` 跨页面两套渲染（11px vs 18px）

- 位置：`.eyebrow` 被 `.case-sections p` 和 `.unified-narrative__lead p` 覆盖；影响 4 个项目页全部 eyebrow 标签。
- 现状：首页 11px/1.3/0.08em；项目页实测 18px/33.3px/1.44px（行高 1.85）。
- 原因：`.case-sections p` 特异性 (0,1,1) 高于 `.eyebrow` (0,1,0)。
- 修复：两个 `p` 规则改为 `:not(.eyebrow)`。

### P1-2 900px 断点内容宽度骤降 133px

- 位置：`.page-shell`（900px 断点内 `min(100% - 30px, 720px)`）。
- 现状：≥901px 内容宽 853px（两侧 24px）；≤900px 内容宽 720px（两侧 90px）；≤620px 回到 15px。
- 修复：内容壳上限 720px → 800px，减小跳变。

### P1-3 项目页纵向节奏离群成簇

- 位置：`.case-hero`（60/80）、`.case-body`（110）、`.unified-narrative > .evidence-section`（92）、`.case-sections section`（74）、`.evidence-section`（120）、`.next-project`（60/100）、`.experience-section`（105/90 移动端）。
- 修复：收敛为 60/80/100/120 四档：74→80、92→100、105→100、110→100、移动端 90→80。

## P2 — 系统级漂移

### P2-1 类型系统：53 个 font-size 值、无基础字号

`body` 未设置 `font-size`（浏览器默认 16px）；近重复值成簇；clamp 公式 14 种。首页 h1 固定 48px（0.88 行高、-0.075em 字距），项目页 h1 用 `clamp(62px,8vw,118px)`（-0.07em）。

### P2-2 字距 14 档，近重复成簇

`-0.05/-0.055/-0.045`（h2/h3 族）、`-0.07/-0.065/-0.06`（h1 族）、`-0.04/-0.035/-0.03`、`0.08/0.1` 并存。

### P2-3 间距 148 种 margin/padding 值

24/25/26/28/30/32/34/35/38/40/42/44/45/46/48 全部在用，无间距 token、无 4/8px 阶梯约束。

### P2-4 色板漂移：51 色（核心 8 色 + 43 个硬编码）

活跃一次性色集中在 status-chip、severity、decision-compare、architecture-stack--semantic、state-matrix、ownership-banner/boundary-note；约 15 个一次性色挂在死类上。

### P2-5 死 CSS：约 50 个类无任何 JSX 引用

旧 Evidence Map / 旧评分方法重构遗留（`calibration-*`、`case-summary*`、`evidence-heading/index/story`、`method-panel*`、`old-score*`、`screening-demo*`、`sample-mix*`、`trace-*`、`status-boundary`、`screenshot-reserve*` 等）。

### P2-6 字体无加载机制，跨平台必然不一致

无 `@font-face`、无 `next/font`；`--serif` 首选 "Iowan Old Style"（仅 macOS），`--mono` 首选 SFMono-Regular（仅 macOS）。

### P2-7 断点覆盖不均

900px 断点只覆盖 34 个类，620px 覆盖 77 个；部分组件无直接断点规则，依赖父级间接适配。

### P2-8 CJK 大标题行高 0.88

首页 48px 与项目页 62–118px 的 h1 均为 `line-height: 0.88`，对中文有字形裁切风险；`.tag` 10px 偏小。

## 良好项（保持）

- 5 路由在 1440/1024/390 均无横向溢出（P0 区间除外），390px 无文本裁切。
- `fact-grid strong` 跨页一致（16px/1.6）。
- 圆角收敛良好（0/4/8/99/50%，仅 5 档）。
- 键盘可达结构（证据索引、lightbox、Tab 焦点样式）已具备。

## 统一基准表

### 类型阶梯

| 档位 | 字号 | 行高 | 字距 | 适用 |
|---|---|---|---|---|
| display-1 | clamp(62px, 8vw, 118px) | ≥1.0 | -0.06em | 项目页 h1 |
| display-2 | clamp(38px, 5vw, 48px) | ≥1.0 | -0.06em | 首页 h1 |
| h2 | clamp(28px, 3vw, 44px) | 1.35 | -0.04em | 全站区块标题 |
| h3 | 20px | 1.4 | -0.01em | 卡片/小节标题 |
| 正文 | 18px | 1.65 | 0 | 统一 1.85 → 1.65 |
| 辅助 | 14px | 1.5 | 0 | 说明、caption |
| 微标签 | 11px | 1.3 | +0.08em | eyebrow |
| 标签 | 10px | 1.1 | 0 | `.tag` |

### 间距阶梯

2/4/6/8/10/12/14/16/18/20/24/28/32/40/48/60/80/100/120；区块垂直节奏只允许 60/80/100/120 四档。

### 字距档位

-0.06em（48px+）、-0.04em（标题）、-0.01em（小标题）、+0.08em（uppercase 标签）、0（正文）。

### 语义色板

保留 :root 8 色；新增 `--ink-soft #34362f`、`--tint-blue #e6e9ff`、`--tint-amber #fff4d6`、`--ink-amber #785300`、`--tint-red #ffded7`、`--ink-red #9a2f1d`、`--tint-green #dcefc4`、`--ink-green #52671f`、`--fill rgba(22,24,19,0.04)`、`--focus rgba(199,255,54,.16)`。

### 字体回退栈

- `--sans: Inter, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif`
- `--serif: "Iowan Old Style", "Songti SC", "Noto Serif SC", Georgia, serif`
- `--mono: ui-monospace, "SF Mono", "Roboto Mono", "Cascadia Mono", Consolas, monospace`

### 断点

维持 900/620 双断点；内容壳 720px → 800px；按最终矩阵扫描结果决定是否补规则，不新增猜测性规则。

### 圆角

0 / 8px（卡片）/ 99px（pill）/ 50%（图形）；`.severity` 4px 并入 8px。

## 验收口径

- Session-Eval 620–965px 每 10px 扫描溢出为 0。
- eyebrow 在 5 个路由计算字号均为 11px。
- 5 路由 × 7 宽度无横向溢出、无文本裁切；390px 无溢出与无意义留白。
- `npm run lint`、`npm test`、`npm run build` 通过。
