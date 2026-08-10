import Link from "next/link";
import type { ReactNode } from "react";
import type { Project } from "./content";

export function SiteHeader({ compact = false }: { compact?: boolean }) {
  return (
    <header className={`site-header ${compact ? "site-header--compact" : ""}`}>
      <Link className="wordmark" href="/" aria-label="返回首页">
        Chengxiu Yin
      </Link>
      <nav aria-label="主要导航">
        <a
          href="https://www.figma.com/proto/SuxBO6F056ax07JE0WUtT3/%E5%B0%B9%E6%89%BF%E4%BF%AE%EF%BC%9A%E5%9C%A8%E7%BA%BF%E7%AE%80%E5%8E%86?node-id=21-8519&t=0jUPaEPiNVNYMCrV-1"
          target="_blank"
          rel="noopener noreferrer"
        >
          过往作品
        </a>
        <Link href="/#work">重点项目</Link>
        <Link href="/resume">简历</Link>
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p>AI Product Manager · Agent Harness · Evaluation · Multimodal</p>
      <p>内容基于可核实项目材料整理 · 2026</p>
    </footer>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="tag">{children}</span>;
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link className="project-card" href={`/projects/${project.slug}`}>
      <div className="project-card__meta">
        <span>{project.index}</span>
        {project.period && <span>{project.period}</span>}
      </div>
      <div>
        <p className="eyebrow">{project.title}</p>
        <h3>{project.subtitle}</h3>
      </div>
      <p>{project.summary}</p>
      <div className="tag-list">
        {project.capabilities.slice(0, 4).map((capability) => (
          <Tag key={capability}>{capability}</Tag>
        ))}
      </div>
      <span className="project-card__arrow" aria-hidden="true">
        ↗
      </span>
    </Link>
  );
}
