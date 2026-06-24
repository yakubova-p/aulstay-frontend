import { FadeIn } from "../ui/FadeIn.jsx";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import styles from "./Stats.module.css";

const STATS = [
  { num: "40+", label: "аулов и горных локаций" },
  { num: "300+", label: "солнечных дней в году" },
  { num: "2000+ м", label: "ГОРНЫЕ ВИДЫ И ЧИСТЫЙ ВОЗДУХ" },
  { num: "100%", label: "АТМОСФЕРА НАСТОЯЩЕГО ДАГЕСТАНА" },
];

export function Stats() {
  const isMobile = useIsMobile();
  const sectionClassName = isMobile ? `${styles.section} ${styles.sectionMobile}` : styles.section;
  const gridClassName = isMobile ? `${styles.grid} ${styles.gridMobile}` : styles.grid;

  return (
    <section className={sectionClassName}>
      <div className={gridClassName}>
        {STATS.map((s, i) => {
          const itemClassName = [
            styles.item,
            isMobile ? styles.itemMobile : "",
            !isMobile && i < 3 ? styles.itemBorderRight : "",
            isMobile && i < 2 ? styles.itemBorderBottom : "",
          ]
            .filter(Boolean)
            .join(" ");

          const numClassName = isMobile ? `${styles.num} ${styles.numMobile}` : styles.num;
          const labelClassName = isMobile ? `${styles.label} ${styles.labelMobile}` : styles.label;

          return (
            <FadeIn key={s.label} delay={i * 0.1}>
              <div className={itemClassName}>
                <div className={numClassName}>{s.num}</div>
                <div className={labelClassName}>{s.label}</div>
              </div>
            </FadeIn>
          );
        })}
      </div>
    </section>
  );
}
