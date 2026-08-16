# Project instructions

这是个人作品集网站。网站是简历的证据层，不是另一套更长、更碎的项目介绍。

## 开发主线

- 项目页始终沿着：问题 → 角色边界 → 判断取舍 → 方案 → 证据 → 验证/结果。
- 当前事实优先级：用户已确认事实和公开边界 > `content/尹承修_新版简历.md` 的工作经历 > 当前代码实现 > 已批准素材 > 归档文档。归档内容不能覆盖当前实现。
- `content/尹承修_新版简历.md` 是项目页工作经历的硬事实基线。项目页可以补充过程、判断和证据，但不得新增或改写简历未支持的项目归属、职责、指标、上线状态、个人归因或产品边界。
- 修改项目页前，必须对照简历中对应的 MiniMax Hub｜Agent Harness、Agent Eval 基建、多模态 Agent 创作主链路、AI-Native 产品迭代和海螺 AI 工作经历；发现冲突时先停下并修正事实，不得用页面文案“解释掉”冲突。
- 不得把成熟 HTML 原型未经审阅就简化成通用图；先确认其交互、状态和信息密度承担的论证作用。
- 明确区分真实截图、脱敏素材、模拟数据、探索状态、已验证和已上线；明确区分个人主导、联合推动和团队成果。
- 修改项目页中的截图、索引、高亮、放大或证据说明前，先阅读 `content/EVIDENCE-INTERACTION-CONTRACT.md`。
- 修改全站样式前，先阅读 `content/VISUAL-SPEC.md`：颜色、字号、间距、字距、圆角、断点必须落在规范档位上；新增视觉值需先更新规范或登记例外，再改代码。
- 项目页的当前叙事、事实边界和缺口以 `content/PROJECT-SITE-BRIEF.md` 为准；简历工作经历事实仍以 `content/尹承修_新版简历.md` 为准；`content/archive/` 只用于追溯历史。

## 工作边界

- 默认只在 localhost 开发和验收，不保存、不部署、不公开。
- 不把内部路径、用户内容、姓名、头像、ID、URL、公司协作信息或未确认指标带入公开页面。
- 保持页面的证据链和责任边界；不要为了“更简洁”静默删除成熟原型中的关键状态或交互。
- 与项目页无关的简历、素材和工作区改动不得混入本次变更。
- 项目页不能为了追求独立叙事而脱离简历；网站是证据层，不是第二套履历。
- 面对页面反馈先判断它属于事实、叙事结构、证据关系还是排版问题；涉及内容时必须同时检查对应截图和页面密度，涉及样式时必须确认没有削弱简历主线和证据含义。
- 每个章节都要回答一个简历可追溯的问题，并紧跟相应判断或证据；不为“看起来完整”新增孤立章节，也不通过加大字号、留白或重复说明掩盖内容不清。

## 开发目录与分支治理

- 唯一开发目录是 `portfolio-site-unified`（git 主工作区，分支 `main`）；所有新 session 一律从该目录打开，直接在 `main` 上开发。
- `portfolio-site` 是指向 `portfolio-site-unified` 的兼容符号链接，仅为保护历史 codex 会话的旧路径而存在；不得在链接路径下创建新任务或执行目录级操作。
- 不保留长期 worktree；仅在负责人明确要求并行任务时创建（命名 `portfolio-site-<topic>`），内容合入 `main` 后立即 `git worktree remove` 并删除分支。
- 临时 feature 分支合入 `main` 后立即删除；长期保留的分支只有 `main`、`gh-pages`（GitHub Pages 回退）与 `archive/*`（历史存档）。
- `tmp/`、`output/`、`.vscode/`、`dist/` 等本地产物不入库；PDF 与 HTML 原型等导出产物统一备份到仓库外的 `portfolio-archive-outputs/`。
- 延续历史会话时，若其记忆中的目录或分支与当前状态不符，先同步当前 git 状态（唯一目录 = `portfolio-site-unified`，分支 = `main`）再继续。

## Agent 协作协议

- 负责人负责确认事实、个人归因、公开边界、叙事主线、产品方向与最终取舍；Agent 负责整体架构、技术方案、组件结构，以及内容—证据—实现的一致性。
- 执行顺序固定为：先读 `handoff.md`（若存在），再读本文件、`content/PORTFOLIO-NARRATIVE-SPEC.md`、Brief、简历事实基线、Evidence Contract、Visual Spec 和相关实现；先检查项目集叙事，再先检查整体框架与数据职责，最后做局部 UI 或文案调整。
- 当用户只提出内容、叙事或项目定位问题时，先完成事实、叙事结构和项目约束审计，不直接进入浏览器微调；只有确认上游叙事成立后，才进入页面结构、交互和视觉实现。
- 发现事实、归因、状态、公开性或项目边界不明确或互相冲突时，立即停下并向负责人确认；不得用推测、旧 handoff 或页面措辞自行补齐事实。
- 收到局部视觉反馈时，先判断它是否会削弱网站的简历主线、信息密度、证据关系或成熟原型的状态/交互；不能只按局部反馈改动。
- 对复用组件、共享 CSS selector 或全站 token 的 annotation，必须先用搜索列出所有消费者并评估四个项目页影响；默认一次统一修复，只有项目专属关系语义确有差异时才登记例外。不得把共享问题修成单页补丁，要求负责人重复指出同类问题。
- 结构性视觉改动必须遵守 `VISUAL-SPEC.md` 的“设计执行契约”：先明确服务的判断、唯一主画布、证据职责、共享影响面与验收，再实现；浏览器截图是最终体验验收，不替代组件和 CSS 约束。
- 每次项目页改动前后都要检查：内容模型字段是否有唯一运行时来源、页面是否消费这些字段、证据是否仍对应结论、个人归因与状态词是否清楚，以及是否引入新的临时分支或重复 CSS。
- 可执行的漂移检查至少覆盖：路由与 slug、内容字段与渲染消费、证据资产、状态/来源/归因、简历锚点、隐私边界和 Evidence Contract 关键交互。检查没有覆盖到的内容不能宣称已验证。
- 如果任务会改变事实、项目边界、发布范围或需要负责人做产品取舍，先停下询问；如果只是已确认规则内的架构或实现修复，按本协议完成并运行验证命令。
- 已写入规则文件的事项（开发目录与分支、验收分工、验证命令、发布与 push 权限）不向负责人重复询问，直接按规则执行；只对规则未覆盖的新事项或 `handoff.md` 中列出的未决决策提问，提问时附上核对结果与选项，由负责人一次拍板。

## 验收分工与反馈沉淀

- 事实核实与最终审美目检由负责人完成：负责人直接打开本地页面逐个查看，不依赖 Agent 生成截图作为交付物；Agent 的职责是让负责人需要看的点变少、变明确，并给出结构化检查清单（哪些区域、哪些指标该看）。
- Agent 负责从代码与渲染文本流走读叙事：先读 `content/PORTFOLIO-NARRATIVE-SPEC.md`、`content/PROJECT-SITE-BRIEF.md`、`content/VISUAL-SPEC.md`，再按阅读顺序抓取页面结构骨架（标题层级、章节顺序、证据组件位置），核对“问题 → 判断 → 证据”链路、每个章节是否回答简历可追溯的问题、层级是否清晰、信息密度与留白节奏是否均匀。
- 报告排版与叙事偏差时必须使用规范语言（具体档位值、间距数值、层级关系），禁止模糊形容词（“有点挤”“感觉乱”）；由负责人确认后再改实现。
- 负责人给出的抽象反馈必须翻译成三类持久资产之一再动手：① `VISUAL-SPEC.md` 档位调整或例外登记；② `PORTFOLIO-NARRATIVE-SPEC.md` 规则补充；③ `tests/` 测试断言。同一条反馈不应要求负责人重复描述第二次。
- Agent 不得替负责人做事实核实或最终审美拍板；对审美有疑问时给出结构化选项和规范依据，由负责人定夺。

## 验证

完成项目页改动后运行：

```bash
npm run lint
npm test
npm run build
```

实现与 brief 或 Evidence Contract 不一致时，先更新规范或明确记录例外，再提交代码。

至少检查一个桌面宽度和一个手机宽度；重点看标题、事实卡、截图说明是否溢出、串行或产生无意义留白。分工：Agent 完成全部可执行验证（lint / test / build 与度量断言），桌面与手机宽度的最终目检由负责人本地打开页面完成，Agent 不把截图作为交付物；目检发现的问题先按「验收分工与反馈沉淀」转成规范条目或测试断言，再修复。

## 部署与上线

- 默认不主动部署；只有用户明确要求发布时才执行。当前生产托管为 Cloudflare Pages（项目 `ai-product-portfolio`，正式地址 https://ai-product-portfolio.pages.dev，账号邮箱 cy2757@columbia.edu）。版本与分支管理仍以 Git/GitHub 为主；发布托管环节在 Cloudflare，不依赖 GitHub Pages/Actions，也不受 GitHub 账号状态影响（账号锁定不影响上线）。
- 发布流程（先本地验证，再发布）：

  ```bash
  npm run lint
  npm test
  npm run build
  node scripts/export-static.mjs
  node scripts/verify-static.mjs
  npx wrangler pages deploy dist/pages --project-name ai-product-portfolio --branch main --commit-dirty=true
  ```

- 默认按根路径部署：不设置 `GITHUB_PAGES` / `NEXT_PUBLIC_BASE_PATH`。只有回退到 GitHub Pages 子路径时，才需要以 `GITHUB_PAGES=true` 构建，并以 `NEXT_PUBLIC_BASE_PATH=/ai-product-portfolio` 导出。
- 本机未登录 Cloudflare 时先运行 `npx wrangler login`（浏览器授权 cy2757@columbia.edu），再执行发布。
- 发布后在正式地址核对线上内容；若与本地不一致，先排除浏览器/CDN 缓存，可用本次部署的 `https://<deployment-id>.ai-product-portfolio.pages.dev` 预览地址直接验证。
