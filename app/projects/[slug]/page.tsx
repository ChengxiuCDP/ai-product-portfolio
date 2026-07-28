import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader, Tag } from "../../components";
import { getProject, projects } from "../../content";
import {
  AiNativeNarrative,
  HarnessNarrative,
  ProjectEvidence,
  SessionEvalNarrative,
  StatusChip,
} from "../../project-evidence";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return {
    title: `${project.title}｜${project.subtitle}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main>
      <div className="page-shell">
        <SiteHeader compact />
        <article className="case-study">
          <header className="case-hero">
            <Link className="back-link" href="/#work">
              ← 返回重点项目
            </Link>
            <div className="case-hero__number">{project.index}</div>
            <div className="case-hero__title">
              <p className="eyebrow">
                CASE STUDY · {project.period} · {project.role}
              </p>
              <h1>
                {project.title}
                <span>{project.subtitle}</span>
              </h1>
              <p>{project.summary}</p>
            </div>
            <div className="tag-list">
              {project.capabilities.map((capability) => (
                <Tag key={capability}>{capability}</Tag>
              ))}
            </div>
          </header>

          <section className="fact-grid" aria-label="项目事实">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </section>

          <section className="case-summary" aria-labelledby="case-summary-title">
            <div className="case-summary__heading">
              <p className="eyebrow">30-SECOND SUMMARY</p>
              <h2 id="case-summary-title">先看结论，再进入证据</h2>
            </div>
            <div className="case-summary__grid">
              <article>
                <span>我的职责</span>
                <p>{project.ownership}</p>
              </article>
              <article>
                <span>核心判断</span>
                <p>{project.coreDecision}</p>
              </article>
              <article>
                <span>体系产出</span>
                <p>{project.outcome}</p>
              </article>
            </div>
            <div className="case-status-list" aria-label="项目状态边界">
              {project.statusSummary.map((item) => (
                <div key={item.label}>
                  <StatusChip status={item.status} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </section>

          {project.slug === "session-eval" ? (
            <SessionEvalNarrative project={project} />
          ) : project.slug === "ai-native-delivery" ? (
            <AiNativeNarrative project={project} />
          ) : project.slug === "agent-harness" ? (
            <HarnessNarrative project={project} />
          ) : (
            <>
              <ProjectEvidence project={project} />
              <div className="case-body">
                <aside>
                  <p>FULL NARRATIVE</p>
                  <ol>
                    {project.sections.map((section) => (
                      <li key={section.title}>
                        <a href={`#${section.title.slice(0, 2)}`}>
                          {section.title.slice(3)}
                        </a>
                      </li>
                    ))}
                  </ol>
                </aside>
                <div className="case-sections">
                  <header className="narrative-heading">
                    <p className="eyebrow">PRODUCT NARRATIVE / 03</p>
                    <h2>完整产品叙事与责任边界</h2>
                    <p>
                      证据模块负责证明关键判断；以下正文保留完整的问题定义、验证方法和归因边界。
                    </p>
                  </header>
                  {project.sections.map((section) => (
                    <section id={section.title.slice(0, 2)} key={section.title}>
                      <h2>{section.title}</h2>
                      {section.body.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </section>
                  ))}
                </div>
              </div>
            </>
          )}

          <footer className="next-project">
            <p>NEXT CASE</p>
            <Link href={`/projects/${nextProject.slug}`}>
              <span>
                {nextProject.title}｜{nextProject.subtitle}
              </span>
              <strong>→</strong>
            </Link>
          </footer>
        </article>
        <SiteFooter />
      </div>
    </main>
  );
}
