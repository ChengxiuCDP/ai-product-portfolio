import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter, SiteHeader } from "../components";
import { about } from "./content";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Me",
  description: "从设计训练走向 AI 产品：尹承修如何形成现在的产品判断方法。",
};

export default function AboutPage() {
  return (
    <main className="about-page">
      <div className="page-shell">
        <SiteHeader />

        <header className={styles.hero}>
          <p className="eyebrow">{about.eyebrow}</p>
          <h1>
            {about.heroLead}
            <br />
            <em>{about.heroEmphasis}</em>
          </h1>
          <p className={styles.heroIntro}>{about.heroIntro}</p>
        </header>

        <article className={styles.story}>
          {about.story.map((item) => (
            <div className={styles.storyItem} key={item.index}>
              <span className={styles.storyLabel}>
                {item.index} / {item.label}
              </span>
              <p>{item.text}</p>
            </div>
          ))}
        </article>

        <section className={styles.focus} aria-label="当前关注">
          <div className={styles.focusGrid}>
            {about.focus.map((item) => (
              <div className={styles.focusItem} key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={styles.index} aria-label="事实索引">
          {about.factGroups.map((group) => (
            <div className={styles.indexGroup} key={group.label}>
              <span>{group.label}</span>
              <p className={styles.indexList}>{group.items.join(" · ")}</p>
            </div>
          ))}
        </section>

        <div className={styles.closing}>
          {about.closing.map((link) =>
            link.href.startsWith("mailto:") ? (
              <a className="text-link" href={link.href} key={link.href}>
                {link.label}
              </a>
            ) : (
              <Link className="text-link" href={link.href} key={link.href}>
                {link.label}
              </Link>
            ),
          )}
        </div>

        <SiteFooter />
      </div>
    </main>
  );
}
