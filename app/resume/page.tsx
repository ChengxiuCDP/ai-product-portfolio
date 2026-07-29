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
            有 Agent 过程设计、线上 Session 评测、多模态产品化与 AI 辅助交付经验。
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
                problem="多步骤任务执行时，用户只能看到零散工具日志，无法判断当前进展、是否需要自己确认，也不知道失败后还能做什么。"
                solution="判断是把“运行日志”转成“可行动的任务过程”：将同类操作聚合、在最终答复开始时收束已完成过程，并明确保留待处理的确认、提问和错误状态；同时定义子任务层级、取消／失败后的恢复动作，以及画布操作到 Agent 上下文的回流。"
              />
              <ResumeProblemSolution
                title="工具确认与用户控制"
                problem="通用工具确认会把底层参数直接交给用户；用户既难理解差异，也无法判断确认后会改变什么。"
                solution="以“用户是否理解选择、是否能感知结果变化”为展示标准，重做确认时机与参数层级；为模式切换、确认触发和工具成败建立事件口径，使后续能用真实使用数据复盘人工干预与任务闸门。"
              />
            </ResumeGroup>
            <ResumeGroup title="MiniMax Hub｜Session-Eval">
              <ResumeProblemSolution
                title="线上真实任务质量评测"
                problem="Hub 每天产生约 1 万条真实会话，团队很难从海量记录中稳定找出影响任务完成的失败案例；仅有总分也无法说明问题发生在哪一步。"
                solution="设计 11 个行为与对话信号，逐层筛出高风险会话进入评测；再把过程质量拆为 19 条可验证检查项和 5 个维度，要求每项结论返回对应证据，并落地人工复核、标签与校准工作台，让问题可以被定位、讨论和持续回归。"
              />
            </ResumeGroup>
            <ResumeGroup title="MiniMax Hub｜AI-Native 产品交付">
              <ResumeProblemSolution
                title="AI-Native 交互方案验证"
                problem="复杂交互方案往往停留在口头讨论或静态稿，团队难以在同一语境下比较信息层级、边界状态和真实操作成本。"
                solution="沉淀可复用的 UI／UX 方案对比 skill：把候选方向快速转为并排、可操作的原型，再结合测试验证关键状态；团队据此讨论取舍，而不是围绕抽象描述反复对齐。"
              />
            </ResumeGroup>
            <ResumeGroup title="海螺 AI App">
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
