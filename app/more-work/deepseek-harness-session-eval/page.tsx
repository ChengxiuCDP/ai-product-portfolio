import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../../components";
import {
  deepSeekHarnessProject,
  type MoreWorkResearchArtifact,
  type MoreWorkViewerArtifact,
} from "../content";
import styles from "../more-work.module.css";

export const metadata: Metadata = {
  title: deepSeekHarnessProject.title,
  description:
    "DeepSeek Harness 的 C8 静态评测与真实长程 Session 评分复盘。",
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function DeepSeekHarnessMoreWorkPage() {
  const project = deepSeekHarnessProject;
  const viewer = project.artifacts.find(
    (artifact): artifact is MoreWorkViewerArtifact => artifact.kind === "embeddedViewer",
  );
  const research = project.artifacts.find(
    (artifact): artifact is MoreWorkResearchArtifact => artifact.kind === "research",
  );

  return (
    <main>
      <div className="page-shell">
        <SiteHeader compact />

        <article className={styles.projectPage}>
          <header className={styles.hero}>
            <p className="eyebrow">MORE WORK / {project.index}</p>
            <div className={styles.heroGrid}>
              <h1>{project.title}</h1>
              <p>{project.summary}</p>
            </div>
          </header>

          <section className={styles.projectContent} aria-label="C8 静态评测与真实 Session 复盘">
            {viewer && (
              <div className={styles.viewerBlock}>
                <iframe
                  className={styles.viewerFrame}
                  src={`${basePath}${viewer.path}#/session-eval/8`}
                  title={viewer.title}
                />
              </div>
            )}

            {research && (
              <Link
                className={`${styles.artifactEntry} ${styles.artifactLink}`}
                href={research.href}
              >
                <span className={styles.artifactLabel}>{research.label}</span>
                <div className={styles.artifactCopy}>
                  <h2>{research.title}</h2>
                  <p>{research.description}</p>
                </div>
                <span className={styles.artifactArrow} aria-hidden="true">
                  ↗
                </span>
              </Link>
            )}
          </section>
        </article>

        <SiteFooter />
      </div>
    </main>
  );
}
