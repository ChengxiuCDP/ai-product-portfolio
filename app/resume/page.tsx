import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components";

export const metadata: Metadata = {
  title: "简历",
  description: "尹承修的中文简历：AI 产品经理与 Agent 产品经验。",
};

const coreCapabilities = [
  "Agent 过程体验设计",
  "工具确认与用户控制",
  "Agent 质量评测与校准",
  "AI-Native 产品交付",
  "多模态产品化",
];

export default function ResumePage() {
  return (
    <main className="resume-page">
      <div className="resume-actions">
        <Link href="/">← 返回作品集</Link>
        <span>⌘ / Ctrl + P 打印或导出 PDF</span>
      </div>
      <div className="resume-sheet">
        <SiteHeader compact />
        <header className="resume-header">
          <div>
            <h1>尹承修</h1>
            <p>AI 产品经理｜Agent 体验 · 质量评测 · 多模态产品化</p>
          </div>
          <div className="resume-contact">
            <span>网站公开版</span>
            <span>打印版显示联系方式</span>
          </div>
        </header>

        <section className="resume-summary">
          <h2>个人简介</h2>
          <p>
            AI 产品经理，聚焦将模型能力转化为可理解、可控制、可评估的真实产品体验；
            有 Agent 过程体验设计、线上真实 Session 评测、多模态产品化与 AI‑Native 产品交付经验。
          </p>
          <div className="resume-tags">
            {coreCapabilities.map((capability) => (
              <span key={capability}>{capability}</span>
            ))}
          </div>
        </section>

        <ResumeSection title="工作经历">
          <ResumeItem
            title="MiniMax｜AI 产品经理"
            period="2025.12—2026.07"
          >
            <ResumeGroup title="MiniMax Hub｜Agent Harness">
              <ResumeProblemSolution
                title="Agent 任务进度与异常恢复"
                problem="创作任务会经过思考、工具调用、素材生成和子任务等多个环节；零散过程信息让用户只知道“任务仍在运行”，无法判断进度、何时需要介入，也不知道失败后如何继续。"
                solution="围绕用户任务状态而非内部消息类型重组过程呈现：聚合可忽略的重复操作，在完成时收束已结束过程，保留待处理的确认、提问和错误；同时明确子任务层级、取消／失败后的恢复动作，并让画布修改能回流为 Agent 可理解的上下文。"
              />
              <ResumeProblemSolution
                title="工具确认与用户控制"
                problem="Agent 调用工具时，通用确认会直接暴露底层参数；用户难以理解自己需要决定什么，也无法预判确认后会带来哪些结果变化。"
                solution="按“是否影响用户选择、是否能感知结果变化”重构 ToolConfirm 的触发时机与信息层级，只展示必要的确认信息；补齐模式切换、确认与工具成败的记录，为后续基于真实使用判断人工介入和任务闸门是否有效提供依据。"
              />
              <ResumeProblemSolution
                title="线上真实任务质量评测"
                problem="早期评测主要依赖 benchmark 模拟任务和人工查看最终视频／图片产物，能够判断结果质量，却难以持续发现真实创作过程中的问题；在线上每天约 1 万条真实 Session 中，团队也缺少稳定筛选、回看和讨论案例的工作台。"
                solution="基于真实 Session 搭建评测工作台，完成问题 case 筛选、过程与结果评测、结构化标注和人工复核；设计 11 个筛选信号、19 条可验证 check 与 5 维派生分，并将证据定位和标签回流接入同一流程，把用户数据转成可定位的能力短板和迭代优先级，形成“真实任务→评测判断→问题归因→Agent 改进→再验证”的闭环。"
              />
              <ResumeProblemSolution
                title="AI-Native 产品交付工作流"
                problem="运营和设计同学的产品想法常以一句需求、截图或未结构化文档出现，研发需要明确的功能边界和可执行的工程输入；我搭建从模糊想法、需求探索到工程可读 PRD 的前段工作流，使关键判断在进入开发前被显式化。"
                solution="其中，个人主导设计 replicate-ui-prototype：在方向未定、多组件联动或需跨权限沟通时，基于已有组件、design token 和 UI 规范产出可并排比较、可分享的 HTML 原型，帮助团队先完成方案判断再落地。进入 Hub 后，参与研发主导的开发、Review 与 MR Gate 工作流，在既定工程规则下推进方案验证与交付。"
              />
            </ResumeGroup>
            <ResumeGroup title="海螺 AI">
              <ResumeProblemSolution
                title="多模态创作链路"
                problem="不同生成能力的输入、结果和可编辑方式差异很大，用户难以把模型能力直接转成一条连续的创作流程。"
                solution="统筹 10 款生成模型 API 的交互规划与协同接入，将视频超分、补帧、重绘涂抹和智能分镜等能力按创作任务组织，推动其进入可理解、可操作的 App 创作链路。"
              />
              <ResumeProblemSolution
                title="订阅体验与商业化"
                problem="订阅权益与 SKU 展示分散，用户难在付费决策时理解不同方案的价值和差异。"
                solution="主导订阅体验与 SKU 展示重构，以动态实验和灰度数据持续调整表达与转化路径；业务记录显示全量上线首日增长超过 50%，当月 App 收入约 3 倍增长。"
              />
            </ResumeGroup>
          </ResumeItem>

          <ResumeItem
            title="UMass Boston｜技术产品经理"
            period="2025.08—2025.11"
          >
            <ResumeProblemSolution
              title="Agent 网页开发工作流"
              problem="艺术节官网有 200+ 页面，既有信息架构让用户查找活动信息耗时，完整改版的原计划周期也难以满足上线节奏。"
              solution="在既有设计系统约束下，用 AI Agent 辅助完成页面重构与发布流程；将计划周期从 8 周缩短至 3 周，用户信息查找时间由 3.2 分钟降至 1.1 分钟，跳出率由 58% 降至 35%。"
            />
          </ResumeItem>

          <ResumeItem
            title="Harvard FAS CAMLab｜产品经理"
            period="2023.09—2025.07"
          >
            <ResumeProblemSolution
              title="产品设计与用户增长"
              problem="MR 学习平台存在可访问性与理解门槛，课程内容也缺少稳定的用户触达和增长路径。"
              solution="通过 25 次访谈、140 份问卷和 5 轮实验定位并迭代核心流程；项目记录显示用户满意度达 90%、课程完成率提升 20%。另制定暑期课程增长策略，两个月完成 Instagram 从 0 到 1500 粉丝冷启动。"
            />
          </ResumeItem>
        </ResumeSection>

        <ResumeSection title="代表项目">
          <ResumeItem
            title="NeurIPS 2024｜RECITYGEN"
            period="2023.05—2024.02"
          >
            <ResumeProblemSolution
              title="NeurIPS 2024 Creative AI Track"
              problem="传统城市设计工具的表达门槛高，非专业用户难以把空间意见转化为可讨论的设计方案。"
              solution="集成 Diffusion 与 Segment Anything Model，以自然语言和可视化交互支持方案生成与编辑；项目入选 NeurIPS 2024 Creative AI Track，并于温哥华会议现场展示。"
            />
          </ResumeItem>
        </ResumeSection>

        <ResumeSection title="教育与荣誉">
          <div className="education-list">
            <ResumeItem
              title="哥伦比亚大学｜计算设计 硕士"
              period="2024.05—2025.11"
            >
              <p className="education-detail">GPA 3.6 / 4.0（前 10%）</p>
              <p className="education-detail">
                <strong>主修课程：</strong>
                数据可视化、网页设计、响应式前端、产品管理、机器学习基础、人机交互、数字营销、AI 商业分析等
              </p>
            </ResumeItem>
            <ResumeItem
              title="中央美术学院｜产品设计 本科"
              period="2020.09—2024.05"
            >
              <p className="education-detail">GPA 3.61 / 4.0（前 5%）</p>
              <p className="education-detail">
                <strong>主修课程：</strong>
                平面设计、栅格系统、UI/UX、字体设计、参数化设计、人工智能视角下的产品策略、数字媒体艺术等
              </p>
            </ResumeItem>
          </div>
          <p className="resume-honors"><strong>荣誉：</strong>iF Design Award 2025 · OPPO RENOVATORS 全球青年创享计划艺术创新奖</p>
        </ResumeSection>
      </div>
    </main>
  );
}

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="resume-section">
      <h2>{title}</h2>
      {/* 右侧统一称为“正文区”；其宽度由 CSS 的 --resume-section-label-width 与 --resume-section-gap 共同决定。 */}
      <div className="resume-section__body">{children}</div>
    </section>
  );
}

function ResumeItem({
  title,
  period,
  children,
}: {
  title: string;
  period: string;
  children: React.ReactNode;
}) {
  return (
    <article className="resume-item">
      <header>
        <h3>{title}</h3>
        <span>{period}</span>
      </header>
      {children}
    </article>
  );
}

function ResumeGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="resume-group">
      <h4>{title}</h4>
      {children}
    </section>
  );
}

function ResumeProblemSolution({
  title,
  problem,
  solution,
}: {
  title: string;
  problem: string;
  solution: string;
}) {
  return (
    <div className="resume-problem-solution">
      <h5>{title}</h5>
      <p>{problem}</p>
      <p>{solution}</p>
    </div>
  );
}
