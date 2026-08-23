import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter, SiteHeader } from "../../components";
import { ChartFigure, GapBars, GrowthChart, LayerStack, ScopeBars, ScoreStack } from "./charts";
import { hubCase } from "./content";
import chartStyles from "./charts.module.css";
import styles from "../deepseek-harness-session-eval/research.module.css";

export const metadata: Metadata = {
  title: hubCase.title,
  description:
    "DeepSeek Harness 插件生态的发现层重建：全量普查、质量分层与可解释推荐的个人开源探索。",
};

function SectionHeading({ index, children }: { index: string; children: ReactNode }) {
  return (
    <>
      <p className="eyebrow">{index}</p>
      <h2>{children}</h2>
    </>
  );
}

export default function DshPluginHubResearchPage() {
  return (
    <main>
      <div className="page-shell">
        <SiteHeader compact />

        <article className={styles.researchCase}>
          <header className={styles.hero}>
            <p className="eyebrow">{hubCase.eyebrow}</p>
            <div className={styles.heroGrid}>
              <h1>{hubCase.title}</h1>
              <div className={styles.heroSummary}>
                <p>{hubCase.heroSummary}</p>
                <div className={styles.heroMeta}>{hubCase.heroMeta}</div>
              </div>
            </div>
          </header>

          <a
            className={styles.sourceProject}
            href={hubCase.product.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{hubCase.product.label}</span>
            <div>
              <strong>{hubCase.product.title}</strong>
              <p>{hubCase.product.description}</p>
            </div>
            <b aria-hidden="true">↗</b>
          </a>

          <section className={styles.facts} aria-label="生态普查概况">
            {hubCase.facts.map((fact) => (
              <div className={styles.fact} key={fact.label}>
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </div>
            ))}
          </section>

          <div className={styles.layout}>
            <div className={styles.copy}>
              <section className={styles.section} id="problem">
                <SectionHeading index="01 / 问题">{hubCase.problem.title}</SectionHeading>
                {hubCase.problem.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <GrowthChart
                  title={hubCase.problem.growth.title}
                  caption={hubCase.problem.growth.caption}
                  points={hubCase.problem.growth.points}
                />
                <div className={styles.evidenceGrid}>
                  {hubCase.problem.evidence.map((item) => (
                    <figure className={styles.evidence} key={item.label}>
                      <figcaption>{item.label}</figcaption>
                      <blockquote>{item.quote}</blockquote>
                      <p>{item.description}</p>
                    </figure>
                  ))}
                </div>
                <GapBars
                  title={hubCase.problem.gaps.title}
                  caption={hubCase.problem.gaps.caption}
                  crowded={hubCase.problem.gaps.crowded}
                  empty={hubCase.problem.gaps.empty}
                />
              </section>

              <section className={styles.section} id="judgment">
                <SectionHeading index="02 / 判断">{hubCase.judgment.title}</SectionHeading>
                {hubCase.judgment.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <LayerStack
                  title={hubCase.judgment.layers.title}
                  caption={hubCase.judgment.layers.caption}
                  stages={hubCase.judgment.layers.stages}
                />
                <p className={styles.note}>{hubCase.judgment.conclusion}</p>
              </section>

              <section className={styles.section} id="decisions">
                <SectionHeading index="03 / 方案取舍">{hubCase.decisions.title}</SectionHeading>
                <p>{hubCase.decisions.description}</p>
                <div className={styles.reasonList}>
                  {hubCase.decisions.items.map((item) => (
                    <article className={styles.reasonItem} key={item.index}>
                      <span>{item.index}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
                <ScoreStack
                  title={hubCase.decisions.scoreSegments.title}
                  caption={hubCase.decisions.scoreSegments.caption}
                  segments={hubCase.decisions.scoreSegments.segments}
                />
              </section>

              <section className={styles.section} id="evidence">
                <SectionHeading index="04 / 证据">{hubCase.evidence.title}</SectionHeading>
                <p>{hubCase.evidence.description}</p>
                <ScopeBars
                  title={hubCase.evidence.scope.title}
                  caption={hubCase.evidence.scope.caption}
                  steps={hubCase.evidence.scope.steps}
                />
                <div className={styles.flow} aria-label="证据链外链">
                  {hubCase.evidence.links.map((link) => (
                    <span key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </span>
                  ))}
                </div>
              </section>

              <section className={styles.section} id="validation">
                <SectionHeading index="05 / 验证与结果">
                  {hubCase.validation.title}
                </SectionHeading>
                <p>{hubCase.validation.description}</p>
                <div className={styles.scoreCard}>
                  <div className={styles.scoreEquation}>
                    <div>
                      <span>{hubCase.validation.score.label}</span>
                      <strong>{hubCase.validation.score.equation}</strong>
                    </div>
                    <b>{hubCase.validation.score.total}</b>
                  </div>
                  <div className={styles.scoreTable} role="table" aria-label="功能位命中实测">
                    {hubCase.validation.score.rows.map((row) => (
                      <div className={styles.scoreRow} role="row" key={row.dimension}>
                        <span>{row.dimension}</span>
                        <span>{row.score}</span>
                        <span>{row.result}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className={styles.timeline} aria-label="工程与社区验证">
                  {hubCase.validation.milestones.map((item) => (
                    <article className={styles.timelineItem} key={item.index}>
                      <span>{item.index}</span>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </article>
                  ))}
                </div>
                <ChartFigure
                  title={hubCase.validation.roadmap.title}
                  caption={hubCase.validation.roadmap.caption}
                >
                  <div className={styles.reasonList + " " + chartStyles.roadmapList}>
                    {hubCase.validation.roadmap.items.map((item) => (
                      <article className={styles.reasonItem} key={item.index}>
                        <span>{item.index}</span>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </article>
                    ))}
                  </div>
                </ChartFigure>
              </section>
            </div>
          </div>
        </article>

        <SiteFooter />
      </div>
    </main>
  );
}
