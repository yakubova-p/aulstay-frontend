"use client";

import { FadeIn } from "../ui/FadeIn.jsx";
import { HousesList } from "./HousesList.jsx";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import styles from "./HousesPage.module.css";

export default function HousesPage() {
  const isMobile = useIsMobile();
  const sectionClassName = isMobile ? `${styles.section} ${styles.sectionMobile}` : styles.section;
  const headClassName = isMobile ? `${styles.head} ${styles.headMobile}` : styles.head;
  const titleClassName = isMobile ? `${styles.title} ${styles.titleMobile}` : styles.title;

  return (
    <section className={sectionClassName}>
      <FadeIn>
        <div className={headClassName}>
          <div className={styles.eyebrow}>Каталог</div>
          <h1 className={titleClassName}>Все домики</h1>
        </div>
      </FadeIn>

      <HousesList />
    </section>
  );
}
