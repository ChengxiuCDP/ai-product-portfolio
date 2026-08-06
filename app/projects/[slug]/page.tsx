import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader, Tag } from "../../components";
import { getProject, projects } from "../../content";
import { ProjectNarrative } from "../../project-evidence";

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
  const summaryFacts = [
    { value: project.ownership, label: "我的职责" },
    { value: project.coreDecision, label: "核心判断" },
    { value: project.outcome, label: "体系产出" },
  ];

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
            </div>
            <div className="tag-list">
              {project.capabilities.map((capability) => (
                <Tag key={capability}>{capability}</Tag>
              ))}
            </div>
          </header>

          <section className={`fact-grid fact-grid--${project.slug}`} aria-label="项目事实">
            {summaryFacts.map((fact) => (
              <div key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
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
