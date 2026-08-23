import Link from "next/link";
import { moreWorkProjects } from "./content";
import styles from "./more-work.module.css";

export function MoreWorkHomeSection() {
  return (
    <section className={styles.homeSection} aria-labelledby="more-work-title">
      <div className={styles.homeContent}>
        <div className={styles.homeHeading}>
          <p className="eyebrow">MORE WORK / 03</p>
          <h2 id="more-work-title">个人项目与研究</h2>
        </div>

        <div className={styles.projectList}>
          {moreWorkProjects.map((project) => (
            <Link className={styles.projectCard} href={project.route} key={project.slug}>
              <span className={styles.cardIndex}>{project.index}</span>
              <span className={styles.cardCategory}>{project.category}</span>
              <div className={styles.cardCopy}>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <span className={styles.cardArrow} aria-hidden="true">
                ↗
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
