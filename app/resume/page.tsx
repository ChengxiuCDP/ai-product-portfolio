import type { Metadata } from "next";
import Image from "next/image";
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
          <div className="resume-header__identity">
            <div className="resume-header__name-row">
              <h1>尹承修</h1>
              <div className="resume-contact" aria-label="联系方式">
                <span><strong>电话／微信：</strong>+86 15201025762</span>
                <span><strong>邮箱：</strong>1452549837@qq.com</span>
                <span>
                  <strong>作品集：</strong>
                  <a href="https://ai-product-portfolio.pages.dev">ai-product-portfolio.pages.dev</a>
                </span>
              </div>
            </div>
            <p>AI 产品经理｜Agent Harness · AI Evals · AI‑Native Product</p>
          </div>
          <Image
            className="resume-avatar"
            src="/resume-avatar.webp"
            alt="尹承修职业头像"
            width={68}
            height={68}
            unoptimized
            priority
          />
        </header>

        <section className="resume-summary">
          <h2>个人简介</h2>
          <p>
            聚焦 Agent 产品体验、真实用户数据闭环与多模态产品化；以用户研究、UI/UX、AI 技术与数据分析，将模型、工具等复杂能力转化为可控、可介入的任务体验，
            并从真实任务、评测与实验中持续优化。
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
                title="Agent Eval 基建"
                paragraphs={[
                  "问题：原 Benchmark 仅模拟重点任务、由人工比较最终产物，难以定位需求承接、工具调用、参数传递与多轮修改中的具体问题；线上日均 10000+ 用户与 Agent 的完整 Session 也未被系统接入，真实需求、上下文变化与修改反馈无法进入迭代体系。与此同时，品类负责人复盘线上记录依赖离线表，难以围绕需求、产物或过程问题自助检索；传统日志将对话、任务、素材与多媒体产物割裂，也无法还原真实创作现场。",
                  "落地：从 0 到 1 主导产品方案：包括评测、信息架构及关键交互；打通数据回流，将用户对话session整合为可查看、可筛选、可回放的评测资产。以 **11 个信号**初筛 500 条待评 Session／天；基于**5 个评测维度、细化为 19 条可追溯 check 的 Rubric**，对轨迹与结果执行 **LLM-as-a-Judge** 初判，并结合人工复核与证据定位校准评分。支持品类负责人组合筛选、回放与下载目标数据，将结构化标注回归 Benchmark。",
                ]}
              />
              <ResumeProblemSolution
                title="多模态 Agent 创作主链路"
                paragraphs={[
                  "1. 定义 **agent-first 创作闭环**：用户通过对话发起目标，Agent 完成理解与规划，调用资产、插件、Skill 与剪辑能力，并将结果组织到画布／资产中，支持持续修改与复用。",
                  "2. 负责 **任务状态、过程反馈与失败恢复**等关键体验；通过任务目标与阶段呈现、子任务层级、取消／失败恢复与**画布上下文回流**，让用户理解当前任务、在关键节点确认参数／补充信息／调整方向，并在失败后继续创作。",
                ]}
              />
              <ResumeProblemSolution
                title="Agent 信息降噪与可控性"
                paragraphs={[
                  "1. 面向复杂工具链、长任务与子任务协作过程，制定过程信息的**展示、隐藏与打断规则**：将底层工具名称、参数与运行日志转化为用户可理解的任务语义，聚合同类动作，仅展示需用户理解或介入的信息，将无需用户关注的后台过程静默处理。",
                  "2. 将用户在画布与素材上的变更以 **diff 形式回流**至每轮对话，增强 Agent 对产品层状态的感知和上下文连续性；使多模态产物的生成、修改与当前创作对象可解释、可控制。",
                ]}
              />
              <ResumeProblemSolution
                title="AI-Native 产品迭代"
                paragraphs={[
                  "1. 个人搭建从模糊想法到**工程可读 PRD**的前段方法：将一句话、截图等非结构化需求通过探索访谈转化为可讨论的产品方案；围绕需求范式、功能边界与关键决策主动追问／挑战，向研发交付明确的交互逻辑与可执行工程输入。",
                  "2. 参与研发主导的项目级 AI 协作体系：将仓库规则、可执行 Skill、Agent 角色与 MCP 能力纳入需求、实现与验证流程；Harness 将任务分解、实现、测试、Review、MR Gate 与回滚组织为可验证的交付链，关键决策保留人工审核。",
                  "3. **个人主导 replicate-ui-prototype**：针对多组件联动、方向未定的产品方案，自动适配开发仓库组件、Design-spec 等规范，一键内网部署高保真 HTML 交互原型，帮助团队迅速对齐并决策。",
                ]}
              />
            </ResumeGroup>
            <ResumeGroup title="海螺 AI">
              <ResumeProblemSolution
                title="AIGC 基础体验与多模态模型落地"
                problem="不同AI模型的输入、输出和参数、权重差异较大，用户难以将分散的模型能力组织为连续创作任务。"
                solution="统筹并落地 **20+前沿生成式模型 API** 的接入，覆盖前端交互规划与接口联调；从 0 到 1 上线视频超分、补帧、重绘涂抹与智能分镜等核心创作工具，将底层 AI 能力转化为高度“可控、可编辑”的用户生产力基建。"
              />
              <ResumeProblemSolution
                title="App 商业化体系重构"
                problem="海螺 App老权益页与 SKU 展示分散，用户难以理解不同套餐的价值与差异，转化率低。"
                solution="全面重构订阅体系的 UX 与 SKU 展示升级；深度结合海外市场趋势，设计新权益plan并落地动态 A/B 测试，基于灰度放量期间的支付数据实时调整实验策略。改版**全量上线首日增长超过 50%**，在3 月底实现**月收入3 倍增长**。"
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
              RECITYGEN 是一个集成 Diffusion 与 Segment Anything Model 的 AIGC 设计工具，以自然语言和可视化交互支持方案生成与编辑；于 2024 年 12 月温哥华现场「创造性人工智能」session5&6 进行论文演讲。
            </p>
          </ResumeItem>
        </ResumeSection>

        <ResumeSection title="教育与荣誉">
          <div className="education-list">
            <ResumeItem
              title="哥伦比亚大学｜计算机设计硕士（交叉学科）"
              period="2024.05—2025.11"
            >
              <p className="education-detail">GPA 3.6 / 4.0（前 10%）</p>
            </ResumeItem>
            <ResumeItem
              title="中央美术学院｜产品设计 本科"
              period="2020.09—2024.05"
            >
              <p className="education-detail">GPA 3.61 / 4.0（前 5%）</p>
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
      <span
        className={`resume-paragraph-marker ${marker === "问题：" || marker === "落地：" ? "resume-paragraph-marker--label" : "resume-paragraph-marker--bullet"}`}
      >
        {marker ?? "·"}
      </span>
      <span>{renderResumeInlineText(body)}</span>
    </p>
  );
}

function renderResumeInlineText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  );
}
