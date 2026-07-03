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
              О нас
            </div>
            <h2 className={titleClassName}>
               Все дороги земли приведут к Дагестану,
              <br />
              Все дороги любви мне напомнят о нем…
            </h2>
            <p className={`${textClassName} ${styles.attribution}`}>— Расул Гамзатов</p>
            <p className={textClassName}>
            Мы создали этот проект с любовью к Дагестану - месту силы,
             красоты и настоящего гостеприимства.  </p>
            <p className={`${textClassName} ${styles.textBottom}`}>
            Нам было важно сделать бронирование домиков простым и удобным, чтобы путешествие начиналось с приятных эмоций уже с первых минут.

Мы верим, что отдых - это не только красивые виды, 
но и ощущение уюта, спокойствия и тепла. 
Поэтому этот проект создавался с душой - для людей, 
которые хотят почувствовать настоящий Дагестан.
        
            </p>

            {/* <div className={styles.contacts}>
              <div className={styles.contactsLabel}>Контакты</div>
              <a href="mailto:ypatya00@mail.ru" className={styles.contactLink}>
                ypatya00@mail.ru
              </a>
            </div> */}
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
