import type { Metadata } from "next";
import Link from "next/link";
import {
  capabilityGroups,
  experiences,
  projects,
  representativeProject,
} from "./content";
import { ProjectCard, SiteFooter, SiteHeader, Tag } from "./components";

export const metadata: Metadata = {
  title: "AI 产品经理",
  description:
    "设计驱动的 AI 产品经理作品集：Agent Harness、真实数据闭环与多模态创作。",
};

export default function Home() {
  return (
    <main>
      <div className="page-shell">
        <SiteHeader />

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__status">
            <span className="status-dot" aria-hidden="true" />
            AI PRODUCT MANAGER · AGENT × PRODUCT × DESIGN · 2026
          </div>
          <h1 id="hero-title">
            Agent 产品体验
            <br />
            <em>与真实任务闭环</em>
          </h1>
          <div className="hero__bottom">
            <div className="hero__intro">
              <p>
                具备商业判断、用户体验与 AI 技术理解的 AI 产品经理：能从真实场景和业务目标中定义问题，把复杂模型能力、任务流程与交互系统组织成清晰、可控的用户体验；既重视 UI/UX 细节与信息架构，也用数据分析、实验和行为信号持续验证判断，推动产品从可用走向可增长。
              </p>
              <p>
                理解模型能力、Harness 与大部分编程语言；与算法、研发共同定义方案和验收标准，通过 vibe coding 快速构建原型、验证需求并打磨交互；再结合真实 Agent Trace、线上数据与用户反馈，定位任务中的异常、失败和机会，持续优化产品体验与质量。
              </p>
            </div>
            <div className="hero__actions">
              <a
                className="button button--primary"
                href="https://www.figma.com/proto/SuxBO6F056ax07JE0WUtT3/%E5%B0%B9%E6%89%BF%E4%BF%AE%EF%BC%9A%E5%9C%A8%E7%BA%BF%E7%AE%80%E5%8E%86?node-id=21-8519&t=0jUPaEPiNVNYMCrV-1"
                target="_blank"
                rel="noopener noreferrer"
              >
                浏览过往作品 ↗
              </a>
              <Link className="button" href="/resume">
                阅读新版简历
              </Link>
            </div>
          </div>
        </section>

        <section className="capability-section" id="map" aria-labelledby="map-title">
          <div className="section-heading">
            <p className="eyebrow">CAPABILITY MAP / 01</p>
            <h2 id="map-title">能力地图</h2>
            <p>
              四个方向覆盖 Agent 体验、质量评测、多模态创作与 AI-Native 产品迭代。
            </p>
          </div>

          <div className="capability-map">
            <div className="map-orbit map-orbit--outer" aria-hidden="true" />
            <div className="map-orbit map-orbit--inner" aria-hidden="true" />
            <div className="map-center">
              <span>AI 产品经理</span>
              <strong>产品体验</strong>
              <small>体验 · 评测 · 创作 · 交付</small>
            </div>
            {capabilityGroups.map((group, index) => (
              <Link
                className={`map-node map-node--${index + 1}`}
                href={`/projects/${group.project}`}
                key={group.title}
              >
                <span>0{index + 1}</span>
                <strong>{group.title}</strong>
                <small>{group.description}</small>
              </Link>
            ))}
          </div>

          <div className="capability-mobile">
            {capabilityGroups.map((group, index) => (
              <Link href={`/projects/${group.project}`} key={group.title}>
                <span>0{index + 1}</span>
                <div>
                  <strong>{group.title}</strong>
                  <p>{group.description}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="capability-ledger">
            {capabilityGroups.map((group) => (
              <div key={group.title}>
                <h3>{group.title}</h3>
                <div className="tag-list">
                  {group.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SELECTED WORK / 02</p>
              <h2 id="work-title">重点项目</h2>
            </div>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard project={project} key={project.slug} />
            ))}
          </div>
        </section>

        <section className="experience-section" aria-labelledby="experience-title">
          <div className="section-heading">
            <p className="eyebrow">EXPERIENCE / 03</p>
            <h2 id="experience-title">经历</h2>
          </div>
          <div className="experience-list">
            {experiences.map((experience) => (
              <article key={experience.company}>
                <span>{experience.period}</span>
                <div>
                  <h3>{experience.company}</h3>
                  <p>{experience.role}</p>
                </div>
                <div className="experience-summary">
                  {experience.summary.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
            <article className="experience-list__project">
              <span>{representativeProject.label}</span>
              <div>
                <h3>{representativeProject.title}</h3>
              </div>
              <p>{representativeProject.summary}</p>
            </article>
          </div>
          <div className="experience-actions">
            <Link className="text-link" href="/resume">
              查看完整经历与教育背景 →
            </Link>
            <a
              className="button button--primary"
              href="https://www.figma.com/proto/SuxBO6F056ax07JE0WUtT3/%E5%B0%B9%E6%89%BF%E4%BF%AE%EF%BC%9A%E5%9C%A8%E7%BA%BF%E7%AE%80%E5%8E%86?node-id=21-8519&t=0jUPaEPiNVNYMCrV-1"
              target="_blank"
              rel="noopener noreferrer"
            >
              浏览过往作品集（实习与在校项目）→
            </a>
          </div>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
