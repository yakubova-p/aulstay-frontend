"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FadeIn } from "../ui/FadeIn.jsx";
import { getHomes, normalizeHomesList } from "../../lib/api.js";
import { images } from "../../constants/images.js";
import { useIsMobile } from "../../hooks/useIsMobile.js";
import styles from "./HousesList.module.css";

function formatPrice(value) {
  return new Intl.NumberFormat("ru-RU").format(value);
}

function homeLocation(home) {
  const parts = [home.village, home.district].filter(Boolean);
  return parts.join(" · ") || "Дагестан";
}

function homeImage(home) {
  return home.photos?.[0] ?? images.tour1;
}

export function HousesList({ limit }) {
  const [homes, setHomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const isMobile = useIsMobile();

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await getHomes();
        if (!cancelled) setHomes(normalizeHomesList(data));
      } catch (err) {
        if (!cancelled) {
          setError(err.message ?? "Не удалось загрузить домики");
          setHomes([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const visibleHomes = limit != null ? homes.slice(0, limit) : homes;
  const gridClassName = isMobile ? `${styles.grid} ${styles.gridMobile}` : styles.grid;
  const cardClassName = isMobile ? `${styles.card} ${styles.cardMobile}` : styles.card;
  const overlayClassName = isMobile
    ? `${styles.cardOverlay} ${styles.cardOverlayMobile}`
    : styles.cardOverlay;
  const titleClassName = isMobile
    ? `${styles.cardTitle} ${styles.cardTitleMobile}`
    : styles.cardTitle;
  const locationClassName = isMobile
    ? `${styles.cardLocation} ${styles.cardLocationMobile}`
    : styles.cardLocation;
  const priceClassName = isMobile
    ? `${styles.cardPrice} ${styles.cardPriceMobile}`
    : styles.cardPrice;

  return (
    <>
      {loading && <p className={styles.status}>Загрузка…</p>}

      {error && !loading && <p className={styles.error}>{error}</p>}

      {!loading && !error && visibleHomes.length === 0 && (
        <p className={styles.status}>Пока нет доступных домиков</p>
      )}

      <div className={gridClassName}>
        {visibleHomes.map((home, i) => (
          <FadeIn key={home.id} delay={isMobile ? 0 : i * 0.08} className={styles.gridItem}>
            <Link href={`/homes/${home.id}`} className={cardClassName}>
              <img className={styles.cardImg} src={homeImage(home)} alt={home.title} />

              <div className={overlayClassName}>
                <div className={styles.cardInfo}>
                  <div className={titleClassName}>{home.title}</div>
                  <div className={locationClassName}>{homeLocation(home)}</div>
                </div>

                <div className={priceClassName}>
                  {formatPrice(home.price_per_night)} ₽
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </>
  );
}
