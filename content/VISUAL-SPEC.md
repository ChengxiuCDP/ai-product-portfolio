# 全站视觉规范（Visual Consistency Spec）

> 状态：当前开发规范
> 范围：首页 + 4 项目页（`/`、`/projects/agent-harness`、`/projects/session-eval`、`/projects/multimodal-creation`、`/projects/ai-native-delivery`）；简历页有独立 `--resume-*` 体系与打印规则，不适用本规范
> 基线：tag `pre-visual-consistency`；视觉收敛已落地于分支 `refactor/visual-consistency`
> 配套：证据交互规则见 `EVIDENCE-INTERACTION-CONTRACT.md`；项目叙事与事实边界见 `PROJECT-SITE-BRIEF.md`

本规范定义全站视觉系统的唯一合法取值。后续任何样式修改，新增值必须落在下列档位上；与规范冲突时先更新本文件或记录例外，再改代码，不得静默偏离。

## 1. 核心原则

- 样式服务于证据链：不因视觉统一降低已验收原型的信息密度、关键状态或键盘可达性。
- 不新增无理由的颜色、字号、间距、字距或断点；新值必须来自本规范的 token 或阶梯。
- 视觉修改同时检查对应截图与页面密度；涉及证据组件时先读 `EVIDENCE-INTERACTION-CONTRACT.md`。
- 移动端（≤620px）不得横向溢出；任何新组件必须通过第 10 节验收矩阵。

## 2. 设计 Token（`app/globals.css` `:root`）

### 核心色

| Token | 值 | 用途 |
|---|---|---|
| `--paper` | `#f2f0e9` | 页面底色 |
| `--paper-soft` | `#faf9f5` | 卡片/容器底色 |
| `--ink` | `#161813` | 主文字 |
| `--muted` | `#62645d` | 次级文字 |
| `--line` | `#c8c8be` | 边框/分隔线 |
| `--blue` | `#2447ff` | 强调色 |
| `--acid` | `#c7ff36` | 高亮/选中 |
| `--coral` | `#ff6b4a` | 警示强调 |

### 语义色（状态与证据用）

| Token | 值 | 用途 |
|---|---|---|
| `--ink-soft` | `#34362f` | 叙事正文（比 `--ink` 略浅） |
| `--tint-blue` | `#e6e9ff` | 蓝色浅底（ownership/boundary 卡片） |
| `--tint-amber` | `#fff4d6` | 琥珀浅底（探索状态 chip、次要） |
| `--ink-amber` | `#785300` | 琥珀文字/边框 |
| `--tint-red` | `#ffded7` | 红色浅底（严重、风险） |
| `--ink-red` | `#9a2f1d` | 红色文字 |
| `--tint-green` | `#dcefc4` | 绿色浅底（健康、chosen） |
| `--ink-green` | `#52671f` | 绿色文字 |
| `--fill` | `rgba(22, 24, 19, 0.04)` | 弱填充（落选卡片、背景层） |
| `--focus` | `rgba(199, 255, 54, 0.16)` | 证据高亮遮罩 |

规则：**新样式**中的颜色一律引用 token，禁止新增硬编码十六进制或 rgba；存量硬编码中性色见第 11 节"存量中性色待清理"，遇到相关组件修改时替换为对应 token 或登记例外，不得扩散。

### 字体栈

```css
--mono: ui-monospace, "SF Mono", "Roboto Mono", "Cascadia Mono", Consolas, monospace;
--sans: Inter, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", system-ui, sans-serif;
--serif: "Iowan Old Style", "Songti SC", "Noto Serif SC", Georgia, serif;
```

不引入 next/font 或网络字体；只维护系统回退栈。

## 3. 类型阶梯

| 档位 | 字号 | 行高 | 字距 | 适用 |
|---|---|---|---|---|
| display-1 | `clamp(62px, 8vw, 118px)` | 1 | -0.06em | 项目页 h1（`case-hero__title h1`） |
| display-2 | `clamp(38px, 5vw, 48px)` | 1 | -0.06em | 首页 h1（`hero h1`） |
| h2-home | `clamp(40px, 5vw, 68px)` | 1 | -0.04em | 首页区块标题（`section-heading h2`） |
| h2-project | `clamp(28px, 3vw, 44px)` | 1.35 | -0.04em | 项目页章节标题（`unified-narrative__lead h2`、`case-sections h2`、`evidence-section > h2`） |
| body | 18px | 1.65 | 0 | 叙事正文（`case-sections p`、`unified-narrative__lead p`） |
| aux | 14px | 1.5 | 0 | 说明/辅助文本 |
| caption | 12px | 1.5 | 0 | 截图说明、脚注（`screenshot-evidence__caption` 等） |
| micro | 11px | 1.3 | +0.08em | eyebrow 类大写标签（`eyebrow`） |
| tag | 10px | 1 | 0 | 能力标签（`.tag`，pill） |

规则：

- 组件内部层级尺寸（check-explorer、harness-anatomy、architecture-*、capability-map 等）保留各自的层级字号，只要求字距与间距遵循本规范；不得为了对齐而压扁密集证据组件。
- 中文大标题行高不得低于 1；正文行高统一 1.65，不再出现 1.7–1.85 的离群值。

## 4. 字距档位（letter-spacing）

| 档位 | 值 | 适用 |
|---|---|---|
| display | -0.06em | 48px 以上标题 |
| title | -0.04em | h2 与副标题 |
| card | -0.01em | h3/卡片标题、wordmark、链接 |
| label | +0.08em | eyebrow/uppercase 标签 |
| body | 0 | 正文 |

规则：全站只允许这 5 档；不允许再出现 -0.055/-0.045/-0.035/-0.065/-0.075 或 0.1em 等近重复值。

## 5. 间距阶梯（margin / padding）

合法取值：

```text
2 4 6 8 10 12 14 16 18 20 24 28 32 40 48 60 80 100 120
```

规则：

- px 字面量就近归入阶梯（距离最近档 ≤4px 才改，平局取大）；`calc/clamp/var/%/vw/vh/auto/负数/!important` 保留。
- 区块垂直节奏只允许 60 / 80 / 100 / 120 四档；当前标准值：`case-hero` 60/80、`next-project` 60/100、`case-body` 100、`evidence-section` 0 0 120、`case-sections section` 0 0 80。
- `--closing` 全出血带（`110px max(24px, calc(...))`）是唯一保留的复合间距例外。

## 6. 圆角

只允许 0 / 8px（卡片）/ 99px（pill）/ 50%（图形）；当前实现已无 4px。

## 7. 断点与布局

- 全站只有两个断点：`@media (max-width: 900px)` 与 `@media (max-width: 620px)`。
- `.page-shell`：≥901px 为 `min(1440px, calc(100% - 48px))`；≤900px 为 `min(100% - 30px, 800px)`；≤620px 为 `100% - 30px`。
- 组件折叠必须落在 900 或 620；网格内容需要收缩时使用 `minmax(0, 1fr)` + `min-width: 0`（参考 `.eval-loop-diagram > section` 的修复模式），不新增猜测性断点规则。
- 新组件必须通过第 10 节宽度矩阵，否则视为未完成。

## 8. 证据组件硬规则

- 截图默认保持干净，不叠加永久标签；索引/高亮/放大交互遵守 `EVIDENCE-INTERACTION-CONTRACT.md`。
- 截图说明用 caption 档（12px/1.5）；证据索引用 micro 档。
- 键盘可达：索引、截图按钮、关闭按钮可 Tab 到达，Enter/Space 等价点击，Escape 关闭大图。
- 证据来源必须区分真实/脱敏/模拟/演示；不得混写已上线、已验证、探索。

## 9. 死代码治理

- 每个 CSS 类必须有 JSX 引用；新增类后同步在 JSX 使用，删除组件时同步清理 CSS。
- 以下动态类在 JSX 中通过模板拼接生成，**不得**按静态分析误删：`severity--严重/次要`、`status-chip--live/verified/explore`、`evidence-gallery--compare/feature`、`map-node--1..4`、`context-node--1..4`、`state-visual--ask/confirm/error/subagent/timeline`、`case-study--*`（四个 slug）、`fact-grid--*`。
- 删除死 CSS 后必须：`rg` 确认零残留 + 5 路由渲染 + 宽度矩阵 + lint/test/build。

## 10. 验收矩阵（每次样式修改后必跑）

```bash
npm run lint
npm test        # 内含 build
npm run build
```

布局验收（用 1440/1024/901/900/621/620/390 抽查）：

- 5 个路由全部无横向溢出、无文本裁切、无 console error。
- Session-Eval 在 620–965px 每 5px 扫描溢出为 0（回归 P0-1）。
- 5 路由 `.eyebrow` 计算字号均为 11px。
- 390px 下标题、事实卡、截图说明无溢出与无意义留白。
- 至少一组桌面（1440）与一组手机（390）人工目检。

## 11. 已知例外（不得扩散）

| 位置 | 例外 | 原因 |
|---|---|---|
| `.hero__bottom > p` | 行高 1.45 | 首页引导段层级，保持 |
| `.closing` | 110px + calc 复合间距 | 全出血带，保持 |
| `architecture-stack--semantic` | 边框绿 `#cbd3b8`、`#8fa34c` | 图内语义分层色，保持 |
| 密集组件微标签 | 10px（map-center small、check-explorer small、eval-loop b 等） | 组件内部信息密度，保持 |
| `.evidence-section > h2`、`.evidence-section__meta` | 当前从不渲染 | 所有 `EvidenceSection` 均传 `hideTitle hideMeta`；若将来启用，h2 必须用 h2-project 档位 |

新增例外必须在此表登记，并附原因。

## 12. 存量中性色待清理（不属于新代码规范）

以下硬编码色为收敛时保留的中性色残留，遇到相关组件修改时优先替换为 token 或登记例外，不新增同类值：

| 值 | 位置 | 建议方向 |
|---|---|---|
| `#aaa` | check-explorer / delivery-browser 激活态小字、context-bus 中心小字 | 归入 `--muted` 或登记为组件例外 |
| `#a9aaa4` | 能力地图中心小字 | 组件例外或归入 `--muted` |
| `#e7e7e0` | 证据图集图片底 | 归入 `--line` 或登记 |
| `#f4f4f0` / `#fff2ee` | state-visual 状态块 | 登记为状态语义色例外 |
| `rgba(255,255,255,.75/.55)`、`rgba(250,249,245,.72)` | 卡片 hover / 索引激活态文字 | 登记为浅底文字例外 |
| `rgba(10,11,9,.94)` | 大图灯箱底 | 登记为灯箱专用色 |
| `rgba(22,24,19,0.035)` | body 纸张网格纹理 | 结构性纹理，保持 |
| `rgba(36,71,255,0.12)` | status-dot 蓝色光晕 | 归入 `--blue` 透明度变体或登记 |
