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

## 验证

完成项目页改动后运行：

```bash
npm run lint
npm test
npm run build
```

实现与 brief 或 Evidence Contract 不一致时，先更新规范或明确记录例外，再提交代码。

至少检查一个桌面宽度和一个手机宽度；重点看标题、事实卡、截图说明是否溢出、串行或产生无意义留白。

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
