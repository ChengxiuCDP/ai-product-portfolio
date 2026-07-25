import type { Metadata } from "next";
import Link from "next/link";
import {
  capabilityGroups,
  experiences,
  projects,
  supportingCapabilities,
} from "./content";
import { ProjectCard, SiteFooter, SiteHeader, Tag } from "./components";

export const metadata: Metadata = {
  title: "AI 产品经理",
  description:
    "AI 产品经理作品集：Agent Harness、Agent 质量评测与多模态内容创作。",
};

export default function Home() {
  return (
    <main>
      <div className="page-shell">
        <SiteHeader />

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero__status">
            <span className="status-dot" aria-hidden="true" />
            AI PRODUCT MANAGER · PORTFOLIO 2026
          </div>
          <h1 id="hero-title">
            让复杂 Agent
            <br />
            <em>真正可用</em>
          </h1>
          <div className="hero__bottom">
            <p>
              我关注的不只是模型能否完成任务，而是如何把自主执行变成
              <strong>可理解、可控制、可评测</strong>的产品体验。
            </p>
            <div className="hero__actions">
              <Link className="button button--primary" href="#map">
                查看能力地图 ↓
              </Link>
              <Link className="button" href="/resume">
                阅读新版简历
              </Link>
            </div>
          </div>
        </section>

        <section className="capability-section" id="map" aria-labelledby="map-title">
          <div className="section-heading">
            <p className="eyebrow">CAPABILITY MAP / 01</p>
            <h2 id="map-title">从问题发现到质量闭环</h2>
            <p>
              三个核心能力不是孤立模块，而是一条连续产品链：定义 Agent
              如何工作、判断它是否真的变好、再把能力转译成创作价值。
            </p>
          </div>

          <div className="capability-map">
            <div className="map-orbit map-orbit--outer" aria-hidden="true" />
            <div className="map-orbit map-orbit--inner" aria-hidden="true" />
            <div className="map-center">
              <span>AI 产品经理</span>
              <strong>产品判断</strong>
              <small>Evidence → Decision → System</small>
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
            <div>
              <h3>贯穿项目的方法</h3>
              <div className="tag-list">
                {supportingCapabilities.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading section-heading--row">
            <div>
              <p className="eyebrow">SELECTED WORK / 02</p>
              <h2 id="work-title">重点项目</h2>
            </div>
            <p>每个项目都以产品判断和证据链展开，而不是功能清单。</p>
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
                <p>{experience.summary}</p>
              </article>
            ))}
          </div>
          <Link className="text-link" href="/resume">
            查看完整经历与教育背景 →
          </Link>
        </section>

        <section className="closing">
          <p className="eyebrow">HOW I WORK</p>
          <blockquote>
            理解业务与用户，找到真正限制体验的矛盾；
            <br />
            用可运行验证缩短判断距离，再把结论变成团队能执行的产品合同。
          </blockquote>
          <Link className="button button--light" href="/resume">
            打开打印版简历
          </Link>
        </section>

        <SiteFooter />
      </div>
    </main>
  );
}
