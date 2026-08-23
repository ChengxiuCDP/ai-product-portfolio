# 全站视觉规范（Visual Consistency Spec）

> 状态：当前开发规范
> 范围：首页、4 项目页、More Work 项目容器与 Research 内容页；简历页有独立 `--resume-*` 体系与打印规则，不适用本规范
> 基线：tag `pre-visual-consistency`；视觉收敛已落地于分支 `refactor/visual-consistency`
> 配套：证据交互规则见 `EVIDENCE-INTERACTION-CONTRACT.md`；项目叙事与事实边界见 `PROJECT-SITE-BRIEF.md`
> 主题范围：首页已确认局部深色主题；项目页、More Work 子路由、Research、About 与简历保持纸面主题。迁移边界与验证结论见 `VISUAL-THEME-MIGRATION.md`。

本规范定义全站视觉系统的唯一合法取值。后续任何样式修改，新增值必须落在下列档位上；与规范冲突时先更新本文件或记录例外，再改代码，不得静默偏离。

## 1. 核心原则

- 样式服务于证据链：不因视觉统一降低已验收原型的信息密度、关键状态或键盘可达性。
- 空间必须承担信息：短标签、摘要或线性步骤不得仅为了“卡片感”使用大面积固定高度；固定高度只服务于图片比例、空间关系、可交互状态或已验证原型。
- 不新增无理由的颜色、字号、间距、字距或断点；新值必须来自本规范的 token 或阶梯。
- 视觉修改同时检查对应截图与页面密度；涉及证据组件时先读 `EVIDENCE-INTERACTION-CONTRACT.md`。
- 移动端（≤620px）不得横向溢出；任何新组件必须通过第 11 节验收矩阵。

### More Work 与 Research 补充规则

- Research 是长文证据页，使用内容优先的编辑型层级：标题、引导、证据、判断和边界按阅读顺序展开，不把每段正文都包装成同权重卡片。
- 默认只使用 `paper / paper-soft / ink / ink-soft / muted / line / blue`；`acid / coral / tint-*` 只有在表达真实状态差异时才能局部出现，不能用多组底色装饰时间线或结论。
- 首页 More Work 是低权重项目目录，区块标题使用 `h2-home`，项目卡使用自然高度，不复用项目详情首屏，也不展示关联资产入口。目录、项目容器和 Research 都不得出现开发者控制台、原型切换器、未来占位卡或解释页面结构的开发备注。
- DeepSeek Harness 项目容器与 Research 必须复用全站背景网格、SiteHeader、SiteFooter 和 900/620px 断点；标题使用 `h2-home` 档位，避免照搬项目页 `display-1`。项目容器标题后直接承载同源静态 Viewer，不再插入来源项目卡、内容章节标题或 Viewer 说明头。Viewer 是全宽交互工作台 iframe（默认进入 C8 列表），按“交互工作台例外”登记高度桌面 960px、≤900px 720px、≤620px 640px，1px `line` 边框、`paper` 底色，不适用内容卡自然高度规则。Viewer 与下方真实 Session 复盘卡必须属于同一个全宽父容器，二者统一 `width: 100%` 与 `border-box`，不得对子项设置不同 `max-width`；复盘卡保留 hover/focus。
- Research 正文采用最大宽度 860px 的居中单列阅读，不显示页面目录，不在页尾重复 Viewer 入口。通过 `02 / Session-Eval` 来源标记、关联项目行和 Session-Eval 工作台章节的反向项目卡建立视觉归属；不得设计成脱离作品集的独立研究博客。
- 长程 Trace 按事件顺序组织，评分使用一个等式和维度明细，五项原因使用紧凑编号内容块。正文不依靠连续横线分隔章节和行项；除 Header、Footer、可点击项目卡等确实需要界定关系的位置外，优先通过留白、字号和浅底色建立层级。
- dsh-plugin hub 叙事页复用 Research 页面架构与同一 research.module.css（hero、事实条、六章、时间线、证据卡、评分卡、980px 之外的内容卡规则不变）。证据链外链列表复用 `flow` 结构，链接使用 `blue` 色 + text-link 同款下划线语义（`text-decoration-color: transparent`、offset 5px、hover/focus 显示下划线），不新增档位；该叙事页的「线上产品」跳转卡沿用 `sourceProject` 卡片形态，外链新窗口打开。
- 叙事页图表组件（`app/research/dsh-plugin-hub/charts.module.css`）登记如下：图表容器为 `figure`（顶部外边距 40px，是图表与上文之间的唯一间距来源），标题行使用 mono 10px `blue`（figcaption 档位，不强制 uppercase，保留 topic 等标识符原始大小写），说明行与轴标签使用 mono 11px `muted`；几何与轴线统一 1px `line`，数据主体使用 `blue`，填充使用 `fill` 与 `paper-soft`；`tint-blue` 只用于表达「本项目补上的层级」（状态差异），`coral` 只用于表达真空功能位（真实缺失，4px 槽）。层级卡片 padding 24px 28px（与研究模块内容卡一致）；柱条高度 8px（堆积条、范围条）与 16px（对比条），行间距 12px、分组间距 24px；SVG 曲线 viewBox 640×220 等比缩放，620px 以下通过内部横向滚动保持数值可读（滚动下限 560px）；层级图箭头使用与 `flow` 相同的箭头语义（文字 `↓`，`blue` 色）。图表内部不得再设置与 figure 重复的顶部外边距；620px 断点图表内部换行，不横向溢出。
- 项目页结构示意图（`app/project-diagrams.tsx` + `app/globals.css` 的 `.project-diagram` / `.pdiag-*`）登记如下：这批图替代原先用 CSS 卡片加「→」拼出的流程块（`.eval-loop-diagram`、`.architecture-shift` / `.architecture-stack`、`.rule-cascade__ladder`、`.collaboration-layers__grid`、multimodal 的 `.annotation-strip` 与 01–06 `<Flow>`），原因是那种画法只能表达线性顺序，无法表达收敛比例、闭环回边、嵌套作用域和分层约束方向——而这几点正是各页的论点本身；上述选择器已从 `globals.css` 删除，不得复活。实现为**内联 SVG**而非位图或外链 `.svg`：只有内联才能引用 CSS token，文本才是可选中、可读屏、走 `--mono` 系统字体栈的真实 `<text>`。容器为 `figure.project-diagram`（顶部外边距 40px，是图与上文之间的唯一间距来源），标题行 `figcaption` 使用 mono 10px `blue` + 0.08em，说明行 `.project-diagram__caption` 使用 mono 11px `muted`。图内文字只有三档：`.pdiag-phase`（11px `blue`，阶段/作用域标识）、`.pdiag-label`（11px `ink` + 0.08em，主标签）、`.pdiag-value`（11px `muted`，数值与中文说明）；几何统一 1px 描边，`line` 为常规边框、`blue` 为箭头与强调边框，填充只用 `paper-soft`、`fill` 与 `tint-blue`，`tint-blue` 仅用于标记人工介入点、有状态骨架、判断闸门等**状态差异**，不作装饰。viewBox 宽度一律 800，对齐 `.page-shell` 的 800px 上限，桌面端 1:1 渲染以保证 11px 是真实 11px；高度按内容取值，不强制统一。`.project-diagram__svg` 设 `min-width: 720px`，视口收窄时不再等比缩小，改由 `.project-diagram__scroll` 内部横向滚动（有效字号下限 9.9px），页面本身在 620px 与 375px 均不得横向溢出。每张图必须带 `<title>` 与 `<desc>`，`<desc>` 用中文完整复述图形结构与关系，脱离视觉后语义仍然成立。图内一律不出现硬编码色值。
- Research 页 hero h1（复用 h2-home 字号）行高为 1.1：多行中文大标题可读性例外（h2-home 档位行高 1 仅适用于单行区块标题）；≤620px 保持 40px 字号与 1.1 行高。
- 路线图列表复用 Research 模块的 `reasonList` / `reasonItem` 卡片形态（padding 24px 28px、编号列 40px、标题列 220px、行间距 12px），放在图表 figure 容器内时通过 `roadmapList` 清零自带顶部外边距，由 figure 的 40px 承担与上文的间距。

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
| `--home-void` | `#07090d` | 首页深色页面底 |
| `--home-deep` | `#0d1524` | 首页 Field / More Work 的阅读深度 |
| `--home-text` | `#f4f7ff` | 首页主文字与必要浅色表面 |
| `--home-muted` | `#a0aec0` | 首页次级文字与降权内容 |
| `--home-blue` | `#7bb4ff` | 首页唯一通用交互色：链接、hover、focus、选中与关系高亮 |
| `--home-space` | 首页深色 token 的派生渐变 | Hero、Field 与首页 More Work 共用的连续背景画布 |
| `--field-void` | `var(--home-void)` | 首页 Capability Field 深色空间终态，仅限该场景 |
| `--field-deep` | `var(--home-deep)` | 首页 Capability Field 深度层，仅限该场景 |
| `--field-signal` | `#ffd166` | Field Canvas 非交互远景信号；不用于选中或状态 |
| `--field-line` | `#466788` | Capability Field 非选中关系线，仅限该场景 |

规则：**新样式**中的颜色一律引用 token，禁止新增硬编码十六进制或 rgba；存量硬编码中性色见第 13 节"存量中性色待清理"，遇到相关组件修改时替换为对应 token 或登记例外，不得扩散。

首页深色背景使用单一 `--home-space`：它只由 `--home-void`、`--home-deep`、`--home-blue` 与透明色派生，并由首页 `main` 单独绘制。Hero、Field 与首页 More Work 只作为透明内容层叠加；Field 不得绘制独立底色或遮罩，从而避免出现容器边界。不得新增紫色、独立装饰色或自动播放的背景动画。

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
| display-2 | `clamp(38px, 5vw, 48px)` | 1.1 | -0.06em | 首页 h1（`hero h1`） |
| h2-home | `clamp(40px, 5vw, 68px)` | 1 | -0.04em | 首页区块标题（`section-heading h2`） |
| h2-project | `clamp(28px, 3vw, 44px)` | 1.35 | -0.04em | 项目页章节标题（`unified-narrative__lead h2`、`case-sections h2`、`evidence-section > h2`） |
| body | 18px | 1.65 | 0 | 叙事正文（`case-sections p`、`unified-narrative__lead p`） |
| hero-lead | `clamp(16px, calc(1.7vw - 2px), 23px)` | 1.45 | 0 | 首页引导段（`.hero__intro p`；≤620px 为 17px） |
| aux | 14px | 1.5 | 0 | 说明/辅助文本 |
| caption | 12px | 1.5 | 0 | 截图说明、脚注（`screenshot-evidence__caption` 等） |
| micro | 11px | 1.3 | +0.08em | eyebrow 类大写标签（`eyebrow`） |
| tag | 10px | 1 | 0 | 能力标签（`.tag`，pill） |

规则：

- 组件内部层级尺寸（check-explorer、harness-anatomy、project-diagram、capability-map 等）保留各自的层级字号，只要求字距与间距遵循本规范；不得为了对齐而压扁密集证据组件。
- 中文大标题行高不得低于 1；正文行高统一 1.65，不再出现 1.7–1.85 的离群值。
- 流程步骤、事实标签和说明型卡片使用 aux 档（14px）或既有组件微标签；不得以放大字号或固定高度弥补信息量不足。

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

## 7. 组件密度与高度

### 内容优先（默认）

- 事实卡、线性流程卡、能力矩阵、说明型卡片和非交互对比卡默认由内容决定高度；除为消除同一行轻微抖动外，不设置大于内容所需的 `min-height`。
- 同一组卡片可使用一致的 padding、边框和对齐，但不得用 `min-height: 150px/190px/220px` 一类全局值制造空白。
- 短流程以顺序、编号和连接关系表达步骤；不把步骤卡做成海报。
- 事实卡必须使用专用项类而非 `.fact-grid div` 一类后代选择器；数值与说明按阅读顺序紧凑排列，使用内容自然高度与 `12px` 间距，不以 `space-between` 拉开两行文字。
- 一个章节只保留一个一级解释画布。否决路径、行业参照和判断链只能作为该画布内部的辅助层，不能再并列成第二套同权重的大卡片。

### 证据与空间关系（允许例外）

- 真实截图与对比图容器优先使用图片比例、`aspect-ratio` 或自然内容高度；使用 `object-fit: contain` 时不得再配通用的超高固定容器或 `65vh` 规则。
- 只有当视觉空间本身表达关系或状态时，才允许显式高度／最低高度：能力地图、Canvas/上下文关系图、可交互工作台、状态原型、长文本详情面板。
- 每个例外必须在 JSX 相邻注释或第 12 节登记其“空间承担的论证作用”；不能说明作用的固定高度视为待删除。

### 本轮迁移约束

- `evidence-flow`、`fact-grid`、`evidence-gallery--compare`、`capability-matrix` 与 AI-Native 的说明型卡片均属于内容优先组件，必须按 `GLOBAL-DENSITY-REFACTOR-PLAN.md` 迁移。
- `harness-state`、`context-bus` 等空间关系组件不能因统一压缩被静默削弱；修改前需保留其状态、连接关系与手机端阅读路径。

### 设计执行契约

结构性视觉改动（模块重排、新主视觉、共享组件或跨页样式调整）必须先写出一张简短改动卡，再进入实现：

1. **服务的判断**：这一视觉变化帮助读者理解哪条项目判断；不得只写“更高级”或“更紧凑”。
2. **唯一主画布**：一个章节只有一个一级解释画布；对比、参照、流程和截图只能承担其内部的辅助职责。
3. **证据职责**：说明文字、真实截图、原型和交互各自证明什么；真实截图仍遵守 `EVIDENCE-INTERACTION-CONTRACT.md`。
4. **共享影响面**：先检索组件及 CSS selector 的全部消费者；共享修复同步覆盖四个项目页，项目特例必须登记原因。
5. **实现归属**：使用组件语义类和 token；禁止新增会跨模块泄漏的裸后代选择器。固定高度只允许空间关系、图片比例、交互状态等已登记例外。
6. **验收层次**：先用静态/渲染测试约束结构，再检查 1440、1024、900、620、390px DOM 与交互，最后由负责人进行视觉取舍；浏览器截图不是唯一规范来源。

单点颜色、字号或间距微调无需单独改动卡，但仍必须遵循 token、间距阶梯和共享影响面检查。

图集按真实图片比例展示；对超长截图，限制图片本身的可读高度，而不是给外层容器设置视口高度或固定灰色画布。这样既能保留完整画面和放大入口，也不会制造无意义留白。

## 8. 断点与布局

- 全站只有两个断点：`@media (max-width: 900px)` 与 `@media (max-width: 620px)`。
- `.page-shell`：≥901px 为 `min(1280px, calc(100% - 80px))`；≤900px 为 `min(calc(100% - 30px), 800px)`；≤620px 仍保持左右各 `15px`。桌面端以更清晰的外边距区分内容区与纸张背景；窄屏保持既有可读宽度。
- 组件折叠必须落在 900 或 620；网格内容需要收缩时使用 `minmax(0, 1fr)` + `min-width: 0`（参考 `.harness-control-rules` 的 `repeat(3, minmax(0, 1fr))` 模式），不新增猜测性断点规则。
- 新组件必须通过第 11 节宽度矩阵，否则视为未完成。

## 9. 证据组件硬规则

- 截图默认保持干净，不叠加永久标签；索引/高亮/放大交互遵守 `EVIDENCE-INTERACTION-CONTRACT.md`。
- 截图说明用 caption 档（12px/1.5）；证据索引用 micro 档。
- 键盘可达：索引、截图按钮、关闭按钮可 Tab 到达，Enter/Space 等价点击，Escape 关闭大图。
- 证据来源必须区分真实/脱敏/模拟/演示；不得混写已上线、已验证、探索。

## 10. 死代码治理

- 每个 CSS 类必须有 JSX 引用；新增类后同步在 JSX 使用，删除组件时同步清理 CSS。
- 以下动态类在 JSX 中通过模板拼接生成，**不得**按静态分析误删：`severity--严重/次要`、`status-chip--live/verified/explore`、`evidence-gallery--compare/feature`、`map-node--1..4`、`context-node--1..4`、`state-visual--ask/confirm/error/subagent/timeline`、`case-study--*`（四个 slug）、`fact-grid--*`。
- 删除死 CSS 后必须：`rg` 确认零残留 + 5 路由渲染 + 宽度矩阵 + lint/test/build。

## 11. 验收矩阵（每次样式修改后必跑）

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
- 对所有改动的卡片／证据容器，记录“容器高度、可见内容、固定高度理由”；短文本容器不得因统一高度留下超过一行正文的无意义空区。
- 对比截图在 1440 与 390 下确认图片可读面积优先于灰色容器面积；不得以固定视口高度裁切或稀释证据。

## 12. 已知例外（不得扩散）

| 位置 | 例外 | 原因 |
|---|---|---|
| `.hero__intro p` | 行高 1.45；两段均使用正文色，第一段为能力总起、第二段为方法说明 | 首页引导段层级，保持 |
| `.closing` | 110px + calc 复合间距 | 全出血带，保持 |
| 密集组件微标签 | 10px（map-center small、check-explorer small、project-diagram figcaption 等） | 组件内部信息密度，保持 |
| `.evidence-section > h2`、`.evidence-section__meta` | 当前从不渲染 | 所有 `EvidenceSection` 均传 `hideTitle hideMeta`；若将来启用，h2 必须用 h2-project 档位 |
| `harness-state`、`context-bus` | 显式空间高度 | 承担任务状态／上下文关系，不属于短文本卡；修改时必须保留状态和关系语义 |
| `ai-track-browser` | 可切换详情的最低高度 | 左轨承载 UI 改动路由（入口、判断、两个可选环节、合流），右侧详情需在切换前后保持阅读位置并承载四步路径与核心价值；静态节点用 `paper` 底色与无 hover 与可点击环节区分；620px 以下恢复自然高度，不得将此例外扩散至普通说明卡 |
| `home-capability-scene` / `capability-field` / 首页 More Work | 仅桌面：220vh 场景与 100dvh sticky、全宽无边框的浅→深 2.5D 空间；More Work 承接深色终态后渐回纸面 | 首页用滚动完成“职业主张 → 能力与项目关系 → 次级目录”的单次转场；固定镜头，Canvas 只提供雾、微光、远近与有限视差，文本、路由与交互保持 HTML 层。≤900px 恢复内容自然高度与分簇阅读，不加载 WebGL 或连线。 |
| `main.home-theme--midnight` | 首页连续黑蓝主题 | 用深色承接 Hero → Field → More Work → Experience；`paper / paper-soft` 在该范围内转为文字与必要浅色表面，蓝色统一交互态，暖黄只作为 Field Canvas 远景信号。项目页、Research、About 与简历不继承。 |

新增例外必须在此表登记，并附原因。

## 13. 存量中性色待清理（不属于新代码规范）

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
