import Link from "next/link";
import { researchCase } from "./content";
import styles from "./research.module.css";

export function SessionEvalResearchCard() {
  return (
    <Link className={styles.extensionCard} href={researchCase.route}>
      <span>延伸研究 / DEEPSEEK HARNESS</span>
      <div>
        <h3>{researchCase.title}</h3>
        <p>{researchCase.homeCaseSummary}</p>
      </div>
      <b aria-hidden="true">↗</b>
    </Link>
  );
}
