import { forwardRef } from "react";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import { images } from "../../constants/images.js";
import styles from "./Footer.module.css";

// const FOOTER_COLS = [
//   { title: "Туры", items: ["Озеро возле гор", "Ночь в горах", "Йога в горах", "Рассвет"] },
//   { title: "Компания", items: ["Про гида", "Блог", "Отзывы", "Контакты"] },
// ];

export const Footer = forwardRef(function Footer(_props, ref) {
  const isMobile = useIsMobile();
  const footerClassName = `${styles.footer} ${isMobile ? styles.footerMobile : ""}`;
  const innerClassName = `${styles.inner} footer-inner ${isMobile ? styles.innerMobile : ""}`;
  const brandClassName = `${styles.brand} ${isMobile ? styles.brandMobile : ""}`;
  const brandTextClassName = `${styles.brandText} ${isMobile ? styles.brandTextMobile : ""}`;
  const colsClassName = `${styles.cols} footer-cols ${isMobile ? styles.colsMobile : ""}`;
  const colTitleClassName = `${styles.colTitle} ${isMobile ? styles.colTitleMobile : ""}`;
  const bottomClassName = `${styles.bottom} ${isMobile ? styles.bottomMobile : ""}`;

  return (
    <footer ref={ref} className={footerClassName}>
      <div className={innerClassName}>
        <div className={styles.brandWrap}>
          <div className={brandClassName}>
            <img
              src={images.logo}
              alt="Гид"
              className={styles.logo}
            />
            <span className={brandTextClassName}>АУЛСТЕЙ</span>
          </div>
          <p className={styles.description}>
            Приключения для тех, кто хочет большего от жизни. Каждая остановка - это история.
          </p>
        </div>

        {/* <div className={colsClassName}>
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <div className={colTitleClassName}>
                {col.title}
              </div>
              {col.items.map((item) => (
                <div key={item} className="footer-link">
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div> */}
      </div>

      <div className={bottomClassName}>
        <a href="/policy" className={styles.policyLink}>
          Политика обработки персональных данных
        </a>
        <span>© 2026 АУЛСТЕЙ. Все права защищены.</span>
        <span>Сделано с любовью к горам и к Дагестану</span>
      </div>
    </footer>
  );
});
