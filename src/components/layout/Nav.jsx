import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "../../data/navigation.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import { images } from "../../constants/images.js";
import Link from "next/link";
import styles from "./Nav.module.css";

export function Nav({ scrolled }) {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isHomePage = pathname === "/";
  const barSolid = !isHomePage || scrolled || menuOpen;
  const barClassName = `${styles.bar} ${isMobile ? styles.barMobile : ""} ${barSolid ? styles.barSolid : ""} ${scrolled && !menuOpen ? styles.barBordered : ""}`;
  const brandClassName = `${styles.brand} ${isMobile ? styles.brandMobile : ""}`;
  const brandTextClassName = `${styles.brandText} ${isMobile ? styles.brandTextMobile : ""}`;
  const hamburgerClassName = `${styles.hamburger} ${menuOpen ? styles.hamburgerOpen : ""}`;

  useEffect(() => {
    if (!isMobile) setMenuOpen(false);
  }, [isMobile]);

  useEffect(() => {
    if (!isMobile || !menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMobile, menuOpen]);

  return (
    <nav className={styles.nav}>
      <div className={barClassName}>
        <a href="/" className={brandClassName}>
          <img
            src={images.logo}
            alt="Гид"
            className={styles.logo}
          />
          <span className={brandTextClassName}>aulstay</span>
        </a>

        {!isMobile && (
          <div className={styles.navLinks}>
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className={styles.navBtn}>
                {item.name}
              </Link>
            ))}
          </div>
        )}

        {isMobile ? (
          <button
            type="button"
            className={hamburgerClassName}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        ) : ( null
          // <button type="button" className={`primary-btn ${styles.bookBtnDesktop}`}>
          //   Забронировать
          // </button>
        )}
      </div>

      {isMobile && menuOpen && (
        <div className={styles.mobileMenu}>
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.mobileNavLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          {/* <div className={styles.mobileMenuActions}>
            <button type="button" className={`primary-btn ${styles.bookBtnMobile}`}>
              Забронировать
            </button>
          </div> */}
        </div>
      )}
    </nav>
  );
}
