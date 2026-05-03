"use client";

import { FadeIn } from "../ui/FadeIn.jsx";
import { images } from "../../constants/images.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import styles from "./About.module.css";

export default function About() {
  const isMobile = useIsMobile();
  const sectionClassName = isMobile ? `${styles.section} ${styles.sectionMobile}` : styles.section;
  const gridClassName = isMobile ? `${styles.grid} ${styles.gridMobile}` : styles.grid;
  const subtitleClassName = isMobile
    ? `${styles.subtitle} ${styles.subtitleMobile}`
    : styles.subtitle;
  const titleClassName = isMobile ? `${styles.title} ${styles.titleMobile}` : styles.title;
  const textClassName = isMobile ? `${styles.text} ${styles.textMobile}` : styles.text;
  const buttonGroupClassName = isMobile
    ? `${styles.buttonGroup} ${styles.buttonGroupMobile}`
    : styles.buttonGroup;
  const imageWrapClassName = isMobile
    ? `${styles.imageWrap} ${styles.imageWrapMobile}`
    : styles.imageWrap;

  return (
    <section className={sectionClassName}>
      <div
        className={gridClassName}
      >
        <FadeIn>
          <div>
            <div className={subtitleClassName}>
              О гиде
            </div>
            <h2 className={titleClassName}>
              ГОРЫ — МОЙ ДОМ,
              <br />
              А ВЫ — МОИ ГОСТИ
            </h2>
            <p className={textClassName}>
              Меня зовут Артём. Уже более 10 лет я провожу людей через самые красивые горные маршруты мира.
              Каждый поход — это история, которую вы будете рассказывать годами.
            </p>
            <p className={`${textClassName} ${styles.textBottom}`}>
              Сертифицированный альпинист, инструктор по йоге и просто человек, влюблённый в горы.
              Безопасность — прежде всего.
            </p>
            <div className={buttonGroupClassName}>
              <button type="button" className={`primary-btn ${isMobile ? styles.buttonMobile : ""}`}>
                Познакомиться
              </button>
              <button type="button" className={`ghost-btn ${isMobile ? styles.buttonMobile : ""}`}>
                Программа
              </button>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={isMobile ? 0 : 0.18}>
          <div className={imageWrapClassName}>
            <img
              src={images.about}
              alt="Гид"
              className={styles.image}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
