import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components";

export const metadata: Metadata = {
  title: "简历",
  description: "尹承修的中文简历：AI 产品经理与 Agent 产品经验。",
};

const coreCapabilities = [
  "Agent Loop & Tool Use",
  "Context Engineering",
  "Human-in-the-Loop",
  "LLM-as-a-Judge & Human Calibration",
  "Vibe Coding",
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
            <p>AI 产品经理｜Agent Harness · AI Evals · AI‑Native Product</p>
          </div>
          <div className="resume-contact">
            <span>网站公开版</span>
            <span>打印版显示联系方式</span>
          </div>
        </header>

        <section className="resume-summary">
          <h2>个人简介</h2>
          <p>
            AI 产品经理，聚焦将模型的规划、工具调用和生成能力转化为可完成、可持续修改的真实创作任务；
            以线上行为信号、人工复核和版本验证定义质量，并通过 AI 协作工作流将产品判断快速推进到可用交付。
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
                title="多模态 Agent 创作主链路"
                paragraphs={[
                  "1. 明确agent-first闭环：用户通过对话发起目标，由 Agent 理解规划并调用资产、插件、Skill 与剪辑能力，在画布组织产物、支持持续修改，最终沉淀为可复用资产。",
                  "2. 负责 Agent 对话、任务状态、过程反馈、失败原因与重试／恢复路径，并推动一系列关键需求落地；通过任务目标与阶段呈现、子任务层级、取消／失败恢复和画布上下文回流，让用户轻松理解 Agent 的状态，能确认参数、补充信息或调整方向。",
                ]}
              />
              <ResumeProblemSolution
                title="Agent 信息降噪与可控性"
                paragraphs={[
                  "1. 负责复杂工具链、长任务和多 Agent 协作过程的用户可理解性，制定过程信息的展示、隐藏与打断规则：将底层工具名称、参数和运行日志翻译为用户语义，聚合同类动作、静默无须关注的过程。",
                  "2. 让Agent 充分感知产品层的用户操作，在每轮对话中通过diff注入提高素材、画布节点与 Agent 操作之间的上下文连续性，推动多模态产物的可解释与可控制体验，并从对话过程回到具体创作对象。",
                ]}
              />
              <ResumeProblemSolution
                title="Agent Trace、Rubric 与 Session-Eval 基建"
                paragraphs={[
                  "问题：早期评测主要依赖 benchmark 模拟任务和人工查看最终视频／图片产物，能够判断结果质量，却难以持续发现真实创作过程中的问题；在线上每天约 1 万条真实 Session 中，团队也缺少稳定筛选、回看和讨论案例的工作台。",
                  "落地：基于真实 Session 搭建评测工作台，完成badcase 筛选、trace评测、结构化标注和人工复核；设计 11 个筛选信号、19 条可验证 check构成的rubric，并将证据定位和标签回流接入同一流程，把用户数据转成可定位的能力短板和迭代优先级，形成“真实任务→评测判断→问题归因→Agent 改进→再验证”的闭环。",
                ]}
              />
              <ResumeProblemSolution
                title="AI-Native 产品迭代工作流"
                paragraphs={[
                  "1. 搭建从模糊想法、需求探索到工程可读 PRD 的前段工作流，使非产品同学的需求可以结构化，交付给研发明确的功能边界和可执行的工程输入。",
                  "2. 参与研发主导的项目级 AI 协作体系：以仓库规则、可执行 Skill、Agent 角色和 MCP 能力共享需求、代码与验证上下文，由 Harness 串联任务分解、实现、测试、Review、MR Gate 与回滚，并在关键决策保留最终人工审核。",
                  "3. 个人主导replicate-ui-prototype：在方向未定、多组件联动或需跨权限沟通时，基于已有组件、design token 和 UI 规范产出可并排比较、可分享的 HTML 原型并一键部署到内网链接，帮助团队快速对齐方案。",
                ]}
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
        </ResumeSection>

        <ResumeSection title="代表项目">
          <ResumeItem
            title="NeurIPS｜RECITYGEN"
          >
            <ResumeProblemSolution
              title="NeurIPS 2024 Creative AI Track"
              problem="传统城市设计工具的表达门槛高，非专业用户难以把空间意见转化为可讨论的设计方案。"
              solution="集成 Diffusion 与 Segment Anything Model，以自然语言和可视化交互支持方案生成与编辑；论文入选 NeurIPS，于2024年12月温哥华会议现场session5&6进行了两轮演讲。"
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
  period?: string;
  children: React.ReactNode;
}) {
  return (
    <article className="resume-item">
      <header>
        <h3>{title}</h3>
        {period ? <span>{period}</span> : null}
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
  paragraphs,
}: {
  title: string;
  problem?: string;
  solution?: string;
  paragraphs?: string[];
}) {
  const content = paragraphs ?? [problem, solution].filter(Boolean);

  return (
    <div className="resume-problem-solution">
      <h5>{title}</h5>
      {content.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
