import type { Metadata } from "next";
import Link from "next/link";
import {
  experiences,
  projects,
  representativeProject,
} from "./content";
import { SiteFooter, SiteHeader } from "./components";
import { HomeCapabilityScene } from "./home-capability-scene";
import { MoreWorkHomeSection } from "./more-work/more-work-section";

export const metadata: Metadata = {
  title: "AI 产品经理",
  description:
    "设计驱动的 AI 产品经理作品集：Agent Harness、真实数据闭环与多模态创作。",
};

export default function Home() {
  return (
    <main className="home-theme--midnight">
      <div className="page-shell">
        <SiteHeader />

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__status">
            <span className="status-dot" aria-hidden="true" />
            AI PRODUCT MANAGER · AGENT × PRODUCT × DESIGN · 2026
          </div>
          <h1 id="hero-title">
            你好👋我是尹承修，
            <br />
            <em>我专注于 Agent 产品体验与真实任务的评测闭环</em>
          </h1>
          <div className="hero__bottom">
            <div className="hero__intro">
              <p>
                我长期解决两类 Agent 问题：把模型、工具与执行过程组织成可理解、可介入、可恢复的任务体验；把真实任务、用户反馈与 Agent Trace 转化为可追溯的评测信号，回到产品决策。前者落在 Agent Harness 与多模态创作，后者落在 Session-Eval 与 AI-Native 交付。
              </p>
              <p>
                理解模型能力、Harness 与大部分编程语言；发现问题后会直接进入开发环境，借助 AI Coding 复现问题、构建原型并验证方案，再与算法、研发共同定义验收标准；结合真实 Agent Trace、线上数据与用户反馈，持续定位任务中的异常、失败和机会。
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

        <HomeCapabilityScene projects={projects} />

        <MoreWorkHomeSection />

        <section className="experience-section" aria-labelledby="experience-title">
          <div className="section-heading">
            <p className="eyebrow">EXPERIENCE / 04</p>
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
            <div className="experience-actions__links">
              <Link className="text-link" href="/resume">
                查看完整经历与教育背景 →
              </Link>
              <Link className="text-link" href="/about">
                了解我的路径 →
              </Link>
            </div>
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
