import { FadeIn } from "../ui/FadeIn.jsx";
import { PROGRAM_DAYS } from "../../data/program.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import styles from "./Program.module.css";

export function Program() {
  const isMobile = useIsMobile();
  const sectionClassName = `${styles.section} section-pad ${isMobile ? styles.sectionMobile : ""}`;
  const headClassName = `${styles.head} ${isMobile ? styles.headMobile : ""}`;
  const subtitleClassName = `${styles.subtitle} ${isMobile ? styles.subtitleMobile : ""}`;
  const titleClassName = `${styles.title} ${isMobile ? styles.titleMobile : ""}`;
  const gridClassName = `${styles.grid} program-grid ${isMobile ? styles.gridMobile : ""}`;
  const dayClassName = `${styles.day} ${isMobile ? styles.dayMobile : ""}`;
  const cardTitleClassName = `${styles.cardTitle} ${isMobile ? styles.cardTitleMobile : ""}`;

  return (
    <section className={sectionClassName}>
      <div className={styles.container}>
        <FadeIn>
          <div className={headClassName}>
            <div className={subtitleClassName}>Программа</div>
            <h2 className={titleClassName}>КАК ПРОХОДИТ ТУР</h2>
          </div>
        </FadeIn>

        <div className={gridClassName}>
          {PROGRAM_DAYS.map((p, i) => (
            <FadeIn key={p.day} delay={isMobile ? 0 : i * 0.12}>
              <div className="program-card">
                <div className={dayClassName}>{p.day}</div>
                <h3 className={cardTitleClassName}>{p.title}</h3>
                <p className={styles.cardText}>{p.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
