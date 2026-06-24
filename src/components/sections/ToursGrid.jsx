"use client";

import Link from "next/link";
import { FadeIn } from "../ui/FadeIn.jsx";
import { HousesList } from "./HousesList.jsx";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import styles from "./ToursGrid.module.css";

const PREVIEW_LIMIT = 6;

export function ToursGrid() {
  const isMobile = useIsMobile();
  const sectionClassName = isMobile ? `${styles.section} ${styles.sectionMobile}` : styles.section;
  const headClassName = isMobile ? `${styles.head} ${styles.headMobile}` : styles.head;
  const titleClassName = isMobile ? `${styles.title} ${styles.titleMobile}` : styles.title;
  const moreBtnClassName = isMobile
    ? `${styles.moreBtn} ${styles.moreBtnMobile}`
    : styles.moreBtn;

  return (
    <section className={sectionClassName}>
      <FadeIn>
        <div className={headClassName}>
          <div className={styles.eyebrow}>Домики</div>
          <h2 className={titleClassName}>ПОПУЛЯРНЫЕ ДОМИКИ</h2>
        </div>
      </FadeIn>

      <div className={styles.listWrap}>
        <HousesList limit={PREVIEW_LIMIT} />
      </div>

      <FadeIn delay={0.2}>
        <div className={styles.actions}>
          <Link href="/houses" className={`primary-btn ${moreBtnClassName}`}>
            смотреть больше
          </Link>
        </div>
      </FadeIn>
    </section>
  );
}
