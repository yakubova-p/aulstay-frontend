"use client";

import { useScrollPast } from "../../hooks/useScrollPast.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import { FadeIn } from "../ui/FadeIn.jsx";
import { Nav } from "./Nav.jsx";
import { Footer } from "./Footer.jsx";
import styles from "./Policy.module.css";

const policySections = [
  {
    title: "1. Общие положения",
    items: [
      "1.1. Настоящая Политика обработки персональных данных определяет порядок обработки и защиты персональных данных пользователей сайта [название_сайта.ru] (далее — Сайт).",
      "1.2. Настоящая Политика разработана в соответствии с Федеральным законом №152-ФЗ «О персональных данных» от 27.07.2006 г.",
      "1.3. Использование Сайта и отправка данных через формы на Сайте означает согласие Пользователя с настоящей Политикой обработки персональных данных.",
      "1.4. Оператор принимает необходимые организационные и технические меры для защиты персональных данных от неправомерного доступа, уничтожения, изменения, блокирования, копирования, распространения и иных неправомерных действий.",
    ],
  },
  {
    title: "2. Термины",
    items: [
      "2.1. Персональные данные — любая информация, относящаяся к прямо или косвенно определённому физическому лицу.",
      "2.2. Обработка персональных данных — любое действие с персональными данными, включая сбор, хранение, использование, удаление и уничтожение.",
      "2.3. Оператор — владелец Сайта, осуществляющий обработку персональных данных пользователей.",
    ],
  },
  {
    title: "3. Какие данные собираются",
    items: [
      "3.1. Оператор обрабатывает следующие персональные данные Пользователя:",
    ],
    bullets: ["фамилия, имя, отчество;", "номер телефона."],
    itemsAfterBullets: [
      "3.2. Сайт не обрабатывает специальные категории персональных данных, касающиеся расовой принадлежности, политических взглядов, религиозных убеждений, состояния здоровья и иной чувствительной информации.",
    ],
  },
  {
    title: "4. Цели обработки персональных данных",
    items: [
      "4.1. Персональные данные Пользователя обрабатываются в следующих целях:",
    ],
    bullets: [
      "связь с Пользователем;",
      "обработка заявок, отправленных через формы на Сайте;",
      "консультирование Пользователя;",
      "предоставление информации об услугах.",
    ],
  },
  {
    title: "5. Правовые основания обработки",
    items: ["5.1. Обработка персональных данных осуществляется на основании:"],
    bullets: [
      "Федерального закона №152-ФЗ «О персональных данных»;",
      "согласия Пользователя на обработку персональных данных.",
    ],
  },
  {
    title: "6. Порядок обработки и хранения данных",
    items: [
      "6.1. Персональные данные обрабатываются с использованием средств автоматизации либо без их использования.",
      "6.2. Оператор обеспечивает сохранность персональных данных и принимает меры, исключающие доступ к персональным данным неуполномоченных лиц.",
      "6.3. Персональные данные не передаются третьим лицам, за исключением случаев, предусмотренных законодательством Российской Федерации.",
      "6.4. Персональные данные хранятся не дольше, чем этого требуют цели обработки персональных данных.",
      "6.5. Пользователь вправе отозвать своё согласие на обработку персональных данных, направив запрос Оператору по контактным данным, указанным на Сайте.",
    ],
  },
  {
    title: "7. Cookie-файлы",
    items: [
      "7.1. Сайт может использовать cookie-файлы для корректной работы сайта и улучшения пользовательского опыта.",
      "7.2. Пользователь может отключить cookie в настройках своего браузера.",
    ],
  },
  {
    title: "8. Заключительные положения",
    items: [
      "8.1. Оператор вправе вносить изменения в настоящую Политику без согласия Пользователя.",
      "8.2. Актуальная версия Политики размещается на Сайте в открытом доступе.",
      "8.3. Все вопросы, связанные с обработкой персональных данных, Пользователь может направить через контактные данные, указанные на Сайте.",
    ],
  },
];

export default function Policy() {
  const scrolled = useScrollPast();
  const isMobile = useIsMobile();
  const mainClassName = `${styles.main} ${isMobile ? styles.mainMobile : ""}`;
  const heroCardClassName = `${styles.heroCard} ${isMobile ? styles.heroCardMobile : ""}`;
  const heroBadgeClassName = `${styles.heroBadge} ${isMobile ? styles.heroBadgeMobile : ""}`;
  const heroTitleClassName = `${styles.heroTitle} ${isMobile ? styles.heroTitleMobile : ""}`;
  const heroTextClassName = `${styles.heroText} ${isMobile ? styles.heroTextMobile : ""}`;
  const sectionCardClassName = `${styles.sectionCard} ${isMobile ? styles.sectionCardMobile : ""}`;
  const sectionTitleClassName = `${styles.sectionTitle} ${isMobile ? styles.sectionTitleMobile : ""}`;
  const textClassName = `${styles.text} ${isMobile ? styles.textMobile : ""}`;
  const bulletsClassName = `${styles.bullets} ${isMobile ? styles.bulletsMobile : ""}`;

  return (
    <div className={styles.page}>
      <Nav scrolled={scrolled} />

      <main className={mainClassName}>
        <FadeIn>
          <section className={heroCardClassName}>
            <p className={heroBadgeClassName}>Документы</p>
            <h1 className={heroTitleClassName}>Политика обработки персональных данных</h1>
            <p className={heroTextClassName}>
              Настоящий документ определяет порядок обработки и защиты персональных данных
              пользователей сайта.
            </p>
          </section>
        </FadeIn>

        {policySections.map((section, index) => (
          <FadeIn key={section.title} delay={Math.min(index * 0.04, 0.24)}>
            <section className={sectionCardClassName}>
              <h2 className={sectionTitleClassName}>{section.title}</h2>

              <div className={styles.items}>
                {section.items.map((item) => (
                  <p key={item} className={textClassName}>
                    {item}
                  </p>
                ))}
              </div>

              {section.bullets && (
                <ul className={bulletsClassName}>
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className={textClassName}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              )}

              {section.itemsAfterBullets && (
                <div className={styles.afterBullets}>
                  {section.itemsAfterBullets.map((item) => (
                    <p key={item} className={textClassName}>
                      {item}
                    </p>
                  ))}
                </div>
              )}
            </section>
          </FadeIn>
        ))}
      </main>

      <Footer />
    </div>
  );
}
