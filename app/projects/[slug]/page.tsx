import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader, Tag } from "../../components";
import { getProject, projects } from "../../content";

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

          <div className="case-body">
            <aside>
              <p>PRODUCT NARRATIVE</p>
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
