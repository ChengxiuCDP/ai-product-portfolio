import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "../components";

export const metadata: Metadata = {
  title: "简历",
  description: "尹承修的中文简历：AI 产品经理与 Agent 产品经验。",
};

const coreCapabilities = [
  "Agent Harness",
  "Trace / Rubric / Evaluation",
  "多模态 AIGC",
  "用户研究与数据分析",
  "PE 调试与 Vibe Coding",
  "复杂项目推进",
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
            <p>AI 产品经理｜Agent Harness · Agent 质量评测 · 多模态创作</p>
          </div>
          <div className="resume-contact">
            <span>网站公开版</span>
            <span>联系方式见投递版简历</span>
          </div>
        </header>

        <section className="resume-summary">
          <h2>个人简介</h2>
          <p>
            具备设计、计算与产品交叉背景，专注 Agent Harness、过程评测与多模态创作。
            能够从业务指标、用户反馈和真实 Session 中定位问题，通过原型、PE
            调试与 Vibe Coding 快速验证，再将结论转成工程和算法可执行的状态、
            数据、Rubric 与验收合同。
          </p>
          <div className="resume-tags">
            {coreCapabilities.map((capability) => (
              <span key={capability}>{capability}</span>
            ))}
          </div>
        </section>

        <ResumeSection title="工作经历">
          <ResumeItem
            title="MiniMax（海螺 AI）｜AI 产品经理"
            period="2025.12—2026.07"
          >
            <ul>
              <li>
                <strong>Agent Harness：</strong>
                围绕 Plan / Ask / Execute、工具确认、Timeline、SubAgent
                与错误恢复定义工作体验，将内部运行过程转译为可理解、可控制、可恢复的用户路径。
              </li>
              <li>
                <strong>Agent 质量评测：</strong>
                主导 Session-Eval 产品方向，推动过程评测从直接生成分数升级为 5
                个维度、19 条故障式 Check、Trace Evidence、机械派生评分及 Judge
                与人审校准机制。
              </li>
              <li>
                <strong>多模态创作：</strong>
                统筹 10 款生成模型 API
                的交互规划与协同接入，推动视频超分、补帧、重绘涂抹、智能分镜及
                Canvas 操作解释等能力产品化。
              </li>
              <li>
                <strong>商业化：</strong>
                主导海螺 App 订阅体验与 SKU
                展示重构，通过动态实验和灰度数据迭代转化策略；已有业务记录显示全量上线首日增长超过
                50%，并推动当月 App 收入约 3 倍增长。
              </li>
            </ul>
          </ResumeItem>

          <ResumeItem
            title="UMass Boston｜技术产品经理"
            period="2025.08—2025.11"
          >
            <ul>
              <li>
                使用 AI Agent
                辅助重构艺术节官网，通过约束既有设计系统完成 200+
                页面改造，将计划周期从 8 周缩短至 3 周；用户信息查找时间由 3.2
                分钟降至 1.1 分钟，跳出率由 58% 降至 35%。
              </li>
              <li>
                独立完成核心页面设计与前端实现，将页面加载时间由 4.5 秒优化至
                1.8 秒，移动端用户占比由 22% 提升至 41%。
              </li>
            </ul>
          </ResumeItem>

          <ResumeItem
            title="Harvard FAS CAMLab｜产品经理"
            period="2023.09—2025.07"
          >
            <ul>
              <li>
                主导 MR 学习平台 Digital Temple
                的产品设计；通过 25 次访谈、140 份问卷和 5
                轮实验定位可访问性与理解门槛问题，项目记录显示用户满意度达到
                90%，课程完成率提升 20%。
              </li>
              <li>
                制定暑期课程内容增长策略，两个月完成 Instagram 从 0 到 1500
                粉丝冷启动，互动率达到 6.2%。
              </li>
            </ul>
          </ResumeItem>
        </ResumeSection>

        <ResumeSection title="代表项目">
          <ResumeItem
            title="RECITYGEN｜生成式 AI 城市设计工具"
            period="2023.05—2024.02"
          >
            <ul>
              <li>
                集成 Diffusion 与 Segment Anything
                Model，以自然语言和可视化交互降低城市设计表达门槛；成果入选
                NeurIPS 2024 Creative AI Track 并现场展示。
              </li>
              <li>
                试点记录显示市民意见表达完整度由 42% 提升至
                78%，规划师理解准确率由 58% 提升至 85%，讨论周期缩短 40%。
              </li>
            </ul>
          </ResumeItem>
        </ResumeSection>

        <ResumeSection title="教育背景">
          <div className="education-grid">
            <ResumeItem
              title="哥伦比亚大学｜计算设计 硕士"
              period="2024.05—2025.11"
            >
              <p>GPA 3.6 / 4.0（前 10%）</p>
            </ResumeItem>
            <ResumeItem
              title="中央美术学院｜产品设计 本科"
              period="2020.09—2024.05"
            >
              <p>GPA 3.61 / 4.0（前 5%）</p>
            </ResumeItem>
          </div>
        </ResumeSection>

        <ResumeSection title="荣誉">
          <p className="resume-honors">
            iF Design Award 2025 · OPPO RENOVATORS 全球青年创享计划艺术创新奖
          </p>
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
      <div>{children}</div>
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
