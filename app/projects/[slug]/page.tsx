import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader, Tag } from "../../components";
import { getProject, projects } from "../../content";
import { ProjectNarrative, StatusChip } from "../../project-evidence";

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
        <article className={`case-study case-study--${project.slug}`}>
          <header className="case-hero">
            <Link className="back-link" href="/#work">
              ← 返回重点项目
            </Link>
            <div className="case-hero__number">{project.index}</div>
            <div className="case-hero__title">
              <h1>
                {project.title}
                <span>{project.subtitle}</span>
              </h1>
              <p>{project.summary}</p>
              <p className="case-hero__role">角色边界：{project.role}</p>
            </div>
            <div className="tag-list">
              {project.capabilities.map((capability) => (
                <Tag key={capability}>{capability}</Tag>
              ))}
            </div>
          </header>

          <section className={`fact-grid fact-grid--${project.slug}`} aria-label="项目事实">
            {project.facts.map((fact) => (
              <div className="fact-grid__item" key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </section>

          <section className="case-summary" aria-label="30 秒摘要">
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
            <div className="case-status-summary" aria-label="当前实现状态">
              <span>当前状态</span>
              <div>
                {project.statusSummary.map((item) => (
                  <span className="case-status-summary__item" key={item.label}>
                    <StatusChip status={item.status} />
                    <small>{item.label}</small>
                  </span>
                ))}
              </div>
            </div>
          </section>

          <ProjectNarrative project={project} />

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
