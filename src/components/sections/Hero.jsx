import { images } from "../../constants/images.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import styles from "./Hero.module.css";

export function Hero() {
  const isMobile = useIsMobile();
  const sectionClassName = isMobile ? `${styles.section} ${styles.sectionMobile}` : styles.section;
  const textClassName = isMobile ? `${styles.text} ${styles.textMobile}` : styles.text;
  const titleClassName = isMobile ? `${styles.title} ${styles.titleMobile}` : styles.title;

  return (
    <section className={sectionClassName}>
      <div
        className={styles.bg}
        style={{ backgroundImage: `url(${images.hero})` }}
      />
      <div className={styles.overlay} />
      <div className={textClassName}>
        <h1 className={titleClassName}>
          УЮТНЫЕ ДОМИКИ ПО ВСЕМУ ДАГЕСТАНУ
        </h1>
      </div>
    </section>
  );
}
