# 首页深色主题：影响审计与实施契约

> 状态：**首页深色方向已确认并实施；项目页深色验证已撤回**。
>
> 本文记录已确认的首页主题边界、共享样式影响面与后续迁移约束。除首页外，任何页面均不因本文进入深色主题。

## 1. 决策边界

### 服务的判断

首页需要以连续的深色空间承接 Hero、Capability Field 与 More Work 目录，同时让长篇项目证据继续在纸面主题中保持可读。

### 不在本轮改变的内容

- 简历页及其 `--resume-*` token、打印规则和信息层级。
- 四个重点项目、两个 More Work 路由和 Research 页的事实、归因、状态词、证据素材与阅读顺序。
- Hero → Capability Field 的滚动长度、Field 的项目路由和 skill 关系交互。
- 真实截图、脱敏素材、模拟数据与演示状态之间的证据区分。

### 已确认的视觉决定

1. 深色只覆盖首页；项目页、More Work 子路由、Research、About 与简历保持纸面外壳；
2. 项目内真实截图、图表和证据模块不迁入深色主题；
3. 蓝色是首页唯一的通用交互色，暖黄只承担 Field Canvas 的远景信号；
4. 字体继续使用现有系统栈，不进行字体迁移。

`VISUAL-SPEC.md` 是已生效的 token 规范；本文记录其范围和迁移理由。

## 2. 当前实现审计

### 路由与视觉边界

| 范围 | 当前页面/组件 | 当前主题状态 | 深色迁移中的角色 |
|---|---|---|---|
| 首页 | `app/page.tsx`、`app/globals.css`、`HomeCapabilityScene` | `main.home-theme--midnight` 的连续深色空间 | 已实施；保持滚动与关系交互 |
| 四个重点项目 | `app/projects/[slug]/page.tsx`、`ProjectNarrative`、`project-evidence.tsx` | 纸面背景、共享全局 token | 明确保留纸面；截图和交互证据不得失真 |
| More Work 目录 | `app/more-work/more-work-section.tsx`、`more-work.module.css` | 首页内继承深色；独立路由不继承 | 首页深色连续性的退出段 |
| More Work 两条项目/研究路径 | `app/more-work/**`、`app/research/**` | 纸面项目容器与编辑型 Research | 不作为第五/第六个 Field 节点，保持纸面主题 |
| 简历 | `app/resume/page.tsx` | 独立 `--resume-*` 与打印白纸 | 明确不迁移；不得从全局深色 token 继承打印风险 |

### 共享 token 影响面

当前视觉系统没有“首页 token”与“项目 token”的分层。`app/globals.css` 中的根 token 已被首页、四个重点项目、More Work、Research 与 About 共同消费：

- `--ink` 约 135 处、`--blue` 约 83 处、`--muted` 约 63 处、`--paper-soft` 约 53 处；
- `--acid` 在首页强调、证据交互激活态、项目结果块和移动端 Field 选中态之间复用；
- `--tint-green` 在“chosen / 可折叠 / 最终架构”等不同事实含义中复用；
- `--field-*` 已是首页专属局部 token，Canvas 仅读取 `--field-signal` 与 `--field-line`。

因此，直接反转 `--paper`、`--ink` 或把 `--acid` 改成新主色会同时改变项目正文、真实截图外层、图表、证据索引和交互状态，不是可控的主题迁移方式。

### 已定位的语义冲突

| 现象 | 根因 | 迁移要求 |
|---|---|---|
| 绿色被读作通用选中态 | `--acid` 同时承担品牌强调、文本激活、Field 微光和移动端选中背景 | 将“交互选择”“事实状态”“空间微光”拆成独立 token，不能靠同一绿色覆盖 |
| More Work 深色段 hover 后文字难读 | 深色基础文字与浅色 `--tint-blue` hover 背景混用，子元素仍显式指定浅色文字 | 任何深色主题先通过默认、hover、focus、active 的前景/背景成对对比验证 |
| 项目页可能与首页割裂 | 项目页与 Research 共享纸面 token；首页已有局部深色例外 | 先定义“全站外壳”和“证据模块”两层，再决定哪些路由采用深色外壳 |
| 浅色证据岛可能对比过强 | 当前假设仅为保留截图/图表原色，尚未经过视觉验证 | 这是待验证假设，不是目标规范；可改为低对比深灰承托、无容器嵌入或局部纸面模块 |

## 3. 候选 token 架构（不含色值）

确认主题后，`VISUAL-SPEC.md` 的 token 应从“单组纸面颜色”迁移为以下职责，而不是直接替换现有变量数值：

| 层级 | 候选职责 | 不得混用为 |
|---|---|---|
| 页面表面 | `surface-page`、`surface-raised`、`surface-elevated` | 真实状态或选中态 |
| 文本与边框 | `text-primary`、`text-secondary`、`border-subtle`、`border-strong` | 品牌强调色 |
| 交互 | `interactive-default`、`interactive-hover`、`interactive-selected`、`focus-ring` | “健康/最终/已验证”等事实状态 |
| 状态与证据 | `status-verified`、`status-explore`、`status-risk`、`evidence-highlight` | 全站默认按钮或链接色 |
| Field 局部空间 | `field-void`、`field-depth`、`field-signal`、`field-relation` | 项目页通用背景 |
| 证据承托（待验证） | `evidence-surface`、`evidence-border`、`evidence-caption` | 自动等同于白色卡片 |

迁移后必须保留一个专属 `--resume-*` 范围；简历不得消费页面主题表面 token。

### 已确认：首页深色主题值（仅限 `/`）

| 职责 | 值 | 验证用途 |
|---|---|---|
| 页面底 | `#07090D` | Hero、Field、More Work、经历与页尾的连续深色外壳 |
| 阅读深度 | `#0D1524` | Field 深度、More Work 过渡与移动端阅读面 |
| 主文字 | `#F4F7FF` | 标题、正文、边界与必要的浅色按钮表面 |
| 次级文字 | `#A0AEC0` | 摘要、说明与降权内容 |
| 交互蓝 | `#7BB4FF` | 链接、hover、focus、选中和证据定位 |
| 暖黄信号 | `#FFD166` | 仅限 Field Canvas 的非交互远景信号；不用于 hover、focus、selected 或项目页 |

派生规则：边框、弱表面、选中背景和已选择/已采纳视觉均由深色底、主文字或交互蓝混合生成；不再保留独立绿色选中色。风险红与探索琥珀仍只表达原有事实状态。

### 主题验证结论

| 项 | 约束 |
|---|---|
| 项目页试验 | Agent Harness 的局部深色样本已撤回：长阅读、真实截图与密集状态模块在纸面底上更易读。 |
| 首页范围 | `main.home-theme--midnight` 覆盖 Hero → Field → More Work → Experience → Footer；不改变滚动长度、布局、文案、路由或状态机。 |
| 浅色职责 | 当前纸面色转为首页的文字、边界、低对比表面和必要按钮，而不再作为首页大面积底色。 |
| 交互职责 | 蓝色是所有 hover、focus、选中与关系高亮的唯一通用交互色；暖黄仅提供 Field 的远景氛围。 |
| 保留范围 | 四个项目页、More Work 子路由、Research、About 与简历继续消费纸面主题。 |

## 4. 字体候选约束

当前 `--sans / --mono / --serif` 是系统回退栈，且项目内密集证据、中文正文和代码/参数标签均依赖其度量。首轮验证只调整角色，不引入网络字体或 `next/font`：

- sans：中文标题与叙事正文的默认可读性；
- mono：项目编号、标签、状态、参数和索引，不扩张为长正文；
- serif：Hero 或章节中的有限强调，不作为深色主题的装饰性替代正文。

若负责人选择更换字体，必须另开迁移项，重新检查 1440 / 900 / 620 / 390px 的断行、截图说明、密集交互组件和简历隔离，不能把它与调色一并静默完成。

## 5. 验证画布与接受条件

主题验证不制作项目高保真改版，只需一张静态 HTML 验证画布，包含：

1. 首页 Hero、Capability Field 入口与 More Work 开场的连续背景；
2. 一个重点项目的标题、正文、事实条与真实截图承托样式；
3. 一个 More Work 项目目录卡的默认、hover、focus、active 四态；
4. 一组证据索引/高亮状态，确认它不会与项目选中态混淆；
5. 简历的独立纸面状态提示（不需复刻简历正文）。

负责人确认时只判断以下问题：

- 深色外壳能否把首页、重点项目和 More Work 读成同一系统；
- 证据模块是融入深色，还是需要低对比承托，而非高反差白卡；
- 选中态、焦点态、事实状态能否在不依赖绿色的前提下区分；
- 标题与正文在深色下是否仍保有当前信息密度与中文可读性。

## 6. 确认后的实施顺序

1. 将被确认的 token、颜色值、字体角色和明确例外写入 `VISUAL-SPEC.md`；
2. 在 `app/globals.css` 引入职责化 token，并保持旧 token 只作为短期兼容层；
3. 先迁移共享外壳：`body`、`SiteHeader`、`SiteFooter`、链接、按钮、全局 focus/selection；
4. 迁移首页与 More Work，修复目录卡的四态对比；
5. 逐个迁移四个重点项目与两个 More Work / Research 路径，保持项目证据的内容结构不变；
6. 删除旧 token 别名和重复局部覆写；
7. 运行 lint、test、build，并在 1440 / 900 / 620 / 390px 审查无溢出、状态对比和证据可读性。

## 7. 明确禁止

- 不直接反转 `--paper` / `--ink` 来伪造深色主题；
- 不把 acid 绿色继续同时用于“已选择”“已验证”“Hover”“Field 发光”；
- 不为深色主题给真实截图加滤镜、色相覆盖或永久装饰层；
- 不让简历继承主题颜色或删除其打印白纸规则；
- 不在未确认验证画布前批量修改四个项目页或 More Work 的页面样式。
