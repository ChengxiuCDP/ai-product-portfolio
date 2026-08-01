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
  "Vibe Coding",
  "多模态 Agent",
  "Agent 产品体验设计",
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
            AI 产品经理，聚焦将 Agent 的规划、工具调用和生成能力转化为可完成、可持续修改的真实创作任务；
            以线上真实 Session、人工复核和版本验证定义质量，并通过 AI 协作工作流将产品判断快速推进到可用交付。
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
                  "1. 定义 agent-first 创作闭环：用户通过对话发起目标，Agent 完成理解与规划，调用资产、插件、Skill 与剪辑能力，并将结果组织到画布／资产中，支持持续修改与复用。",
                  "2. 负责 Agent 对话、任务状态、过程反馈、失败原因及重试／恢复路径等关键体验；通过任务目标与阶段呈现、子任务层级、取消／失败恢复与画布上下文回流，让用户理解当前任务、在关键节点确认参数／补充信息／调整方向，并在失败后继续创作。",
                ]}
              />
              <ResumeProblemSolution
                title="Agent 信息降噪与可控性"
                paragraphs={[
                  "1. 面向复杂工具链、长任务与子任务协作过程，制定过程信息的展示、隐藏与打断规则：将底层工具名称、参数与运行日志转化为用户可理解的任务语义，聚合同类动作，仅展示需用户理解或介入的信息，将无需用户关注的后台过程静默处理。",
                  "2. 将用户在画布与素材上的变更以 diff 形式回流至每轮对话，增强 Agent 对产品层状态的感知和上下文连续性；使多模态产物的生成、修改与当前创作对象可解释、可控制。",
                ]}
              />
              <ResumeProblemSolution
                title="真实用户数据回流与 Agent 迭代"
                paragraphs={[
                  "问题：早期评测以 benchmark 模拟任务和人工查看最终视频／图片等最终产物（outcome）为主，能判断结果，却难以持续定位真实创作过程中的失败；面对每日约 1 万条线上真实 Session，团队亦缺少稳定的 case 筛选、回看与讨论工作台。",
                  "落地：基于真实 Session 搭建评测工作台，以 11 个信号筛选待评 case，对任务过程（trace）与最终产物进行结构化标注、证据定位，并结合 LLM-as-a-Judge 初判与人工复核／校准；将评测标准（rubric）拆解为 19 条可验证 check，并将标签回流接入同一流程，把用户数据转化为可定位的 Agent 能力短板和迭代优先级，形成“真实任务→评测判断→问题归因→Agent 改进→再验证”的闭环。",
                ]}
              />
              <ResumeProblemSolution
                title="AI-Native 产品迭代工作流"
                paragraphs={[
                  "1. 个人搭建从模糊想法、需求探索到工程可读 PRD 的前段工作流，将非产品同学的需求结构化为明确的功能边界与可执行的工程输入。",
                  "2. 参与研发主导的项目级 AI 协作体系：将仓库规则、可执行 Skill、Agent 角色与 MCP 能力纳入需求、实现与验证流程；Harness 将任务分解、实现、测试、Review、MR Gate 与回滚组织为可验证的交付链，关键决策保留人工审核。",
                  "3. 个人主导 replicate-ui-prototype：针对方向未定、多组件联动或跨权限沟通的 UI／UX 方案，基于已有组件、design token 与 UI 规范产出可并排比较、可分享、可内网部署的 HTML 原型，帮助团队快速对齐并推进方案决策。",
                ]}
              />
            </ResumeGroup>
            <ResumeGroup title="海螺 AI">
              <ResumeProblemSolution
                title="多模态创作链路"
                problem="不同生成能力的输入、输出和可编辑方式差异较大，用户难以将分散的模型能力组织为连续创作任务。"
                solution="统筹 10 款生成模型 API 的交互规划与协同接入，围绕创作任务组织视频超分、补帧、重绘涂抹与智能分镜等能力，形成可理解、可操作、可继续编辑的 App 创作链路。"
              />
              <ResumeProblemSolution
                title="订阅体验与商业化"
                problem="订阅权益与 SKU 展示分散，用户难以在付费决策中理解不同方案的价值与差异。"
                solution="主导订阅体验与 SKU 展示重构，以动态实验和灰度数据持续验证并调整价值表达与转化路径；业务记录显示全量上线首日增长超过 50%，当月 App 收入约 3 倍增长。"
              />
            </ResumeGroup>
          </ResumeItem>
        </ResumeSection>

        <ResumeSection title="代表项目">
          <ResumeItem
            title="NeurIPS 2024｜Creative AI Track"
            className="resume-item--representative-project"
          >
            <p className="resume-line">
              RECITYGEN 是一个集成 Diffusion 与 Segment Anything Model 的 AIGC 设计工具，以自然语言和可视化交互支持方案生成与编辑；论文入选 NeurIPS，于 2024 年 12 月温哥华会议现场在「创造性人工智能」分会场 session 5&6 连续两天进行演讲。
            </p>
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
  className,
}: {
  title: string;
  period?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <article className={`resume-item${className ? ` ${className}` : ""}`}>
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
  const content = paragraphs
    ? paragraphs.map((paragraph) => (
        <ResumeInlineParagraph key={paragraph} text={paragraph} />
      ))
    : [
        problem ? <ResumeInlineParagraph key="problem" label="问题" text={problem} /> : null,
        solution ? <ResumeInlineParagraph key="solution" label="落地" text={solution} /> : null,
      ].filter(Boolean);

  return (
    <div className="resume-problem-solution">
      <h5>{title}</h5>
      {content}
    </div>
  );
}

function ResumeInlineParagraph({
  text,
  label,
}: {
  text: string;
  label?: string;
}) {
  const numbered = text.match(/^(\d+)\.\s*(.*)$/s);
  const labeled = text.match(/^(问题|落地)：\s*(.*)$/s);
  const marker = label
    ? `${label}：`
    : numbered
      ? "·"
      : labeled?.[1]
        ? `${labeled[1]}：`
        : "·";
  const body = label ? text : numbered?.[2] ?? labeled?.[2] ?? text;

  return (
    <p>
      <span className="resume-paragraph-marker">{marker ?? "·"}</span>
      <span>{body}</span>
    </p>
  );
}
