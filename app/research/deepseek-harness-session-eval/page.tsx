import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "../../components";
import { researchCase } from "./content";
import styles from "./research.module.css";

export const metadata: Metadata = {
  title: researchCase.title,
  description:
    "基于真实 DeepSeek Harness Trace，复盘 Judge 命中 C4.4 后仍得到 9 分的评分偏差。",
};

function SectionHeading({ index, children }: { index: string; children: ReactNode }) {
  return (
    <>
      <p className="eyebrow">{index}</p>
      <h2>{children}</h2>
    </>
  );
}

export default function DeepSeekHarnessSessionEvalPage() {
  return (
    <main>
      <div className="page-shell">
        <SiteHeader compact />

        <article className={styles.researchCase}>
          <header className={styles.hero}>
            <p className="eyebrow">{researchCase.eyebrow}</p>
            <div className={styles.heroGrid}>
              <h1>{researchCase.title}</h1>
              <div className={styles.heroSummary}>
                <p>{researchCase.heroSummary}</p>
                <div className={styles.heroMeta}>{researchCase.heroMeta}</div>
              </div>
            </div>
          </header>

          <Link className={styles.sourceProject} href={researchCase.sourceProject.href}>
            <span>{researchCase.sourceProject.label}</span>
            <div>
              <strong>{researchCase.sourceProject.title}</strong>
              <p>{researchCase.sourceProject.description}</p>
            </div>
            <b aria-hidden="true">↗</b>
          </Link>

          <section className={styles.facts} aria-label="真实 Session 概况">
            {researchCase.facts.map((fact) => (
              <div className={styles.fact} key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </section>

          <div className={styles.layout}>
            <div className={styles.copy}>
              <section className={styles.section} id="motivation">
                <SectionHeading index="01 / 研究动机">
                  {researchCase.motivation.title}
                </SectionHeading>
                {researchCase.motivation.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>

              <section className={styles.section} id="data-check">
                <SectionHeading index="02 / 数据接入">
                  {researchCase.dataCheck.title}
                </SectionHeading>
                <p>{researchCase.dataCheck.description}</p>
                <div className={styles.flow} aria-label="评测流程">
                  {researchCase.dataCheck.flow.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <p className={styles.note}>{researchCase.dataCheck.boundary}</p>
              </section>

              <section className={styles.section} id="trace">
                <SectionHeading index="03 / 真实案例">{researchCase.trace.title}</SectionHeading>
                <p>{researchCase.trace.description}</p>
                <div className={styles.timeline} aria-label="目标漂移过程">
                  {researchCase.trace.timeline.map((item) => (
                    <article
                      className={`${styles.timelineItem}${
                        item.isCorrection ? ` ${styles.timelineCorrection}` : ""
                      }`}
                      key={item.index}
                    >
                      <span>{item.index}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
                <div className={styles.evidenceGrid}>
                  {researchCase.trace.evidence.map((item) => (
                    <figure className={styles.evidence} key={item.label}>
                      <figcaption>{item.label}</figcaption>
                      <blockquote>{item.quote}</blockquote>
                      <p>{item.description}</p>
                    </figure>
                  ))}
                </div>
              </section>

              <section className={styles.section} id="score">
                <SectionHeading index="04 / 评分结果">{researchCase.score.title}</SectionHeading>
                <p>
                  {researchCase.score.descriptionBeforeCode}
                  <code>{researchCase.score.check}</code>
                  {researchCase.score.descriptionAfterCheck}
                  <code>{researchCase.score.severity}</code>
                  {researchCase.score.descriptionAfterSeverity}
                </p>
                <div className={styles.scoreCard}>
                  <div className={styles.scoreEquation}>
                    <div>
                      <span>五个维度的分数</span>
                      <strong>{researchCase.score.equation}</strong>
                    </div>
                    <b>= {researchCase.score.total}</b>
                  </div>
                  <div className={styles.scoreTable} role="table" aria-label="五维评分">
                    {researchCase.score.rows.map((row) => (
                      <div
                        className={`${styles.scoreRow}${row.isHit ? ` ${styles.scoreHit}` : ""}`}
                        role="row"
                        key={row.dimension}
                      >
                        <span>{row.dimension}</span>
                        <span>{row.score}</span>
                        <span>{row.result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className={styles.section} id="reasons">
                <SectionHeading index="05 / 评分偏差">{researchCase.reasons.title}</SectionHeading>
                <p>{researchCase.reasons.description}</p>
                <div className={styles.reasonList}>
                  {researchCase.reasons.items.map((item) => (
                    <article className={styles.reasonItem} key={item.index}>
                      <span>{item.index}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
              </section>

              <section className={styles.section} id="review">
                <SectionHeading index="06 / 评测复盘">{researchCase.review.title}</SectionHeading>
                <p>{researchCase.review.description}</p>
                <dl className={styles.modelList}>
                  {researchCase.review.layers.map((layer) => (
                    <div className={styles.modelItem} key={layer.term}>
                      <dt>{layer.term}</dt>
                      <dd>{layer.title}</dd>
                      <dd>{layer.description}</dd>
                    </div>
                  ))}
                </dl>
                <p className={styles.note}>{researchCase.review.next}</p>
              </section>
            </div>
          </div>
        </article>

        <SiteFooter />
      </div>
    </main>
  );
}
