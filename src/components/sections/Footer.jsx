import { useIsMobile } from "../../hooks/useIsMobile.js";
import { images } from "../../constants/images.js";
const FOOTER_COLS = [
  { title: "Туры", items: ["Озеро возле гор", "Ночь в горах", "Йога в горах", "Рассвет"] },
  { title: "Компания", items: ["Про гида", "Блог", "Отзывы", "Контакты"] },
];

export function Footer() {
  const isMobile = useIsMobile();

  return (
    <footer
      style={{
        background: "#0D1C14",
        padding: isMobile ? "44px 20px 24px" : "54px 60px 30px",
      }}
    >
      <div
        className="footer-inner"
        style={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: isMobile ? 32 : 48,
          marginBottom: isMobile ? 40 : 48,
        }}
      >
        <div style={{ maxWidth: 270 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: isMobile ? 10 : 12,
              marginBottom: isMobile ? 14 : 16,
            }}
          >
            <img
              src={images.logo}
              alt="Гид"
              style={{ width: "21%", height: "100%", objectFit: "cover" }}
            /> 
            <span
              style={{
                fontSize: isMobile ? 13 : 14,
                fontWeight: 700,
                color: "#fff",
                letterSpacing: 2.5,
                textTransform: "uppercase",
              }}
            >
              АУЛСТЕЙ
            </span>
          </div>
          <p
            style={{
              fontSize: 13,
              color: "rgba(255,255,255,0.42)",
              lineHeight: 1.85,
            }}
          >
            Приключения для тех, кто хочет большего от жизни. Каждая остановка - это история.
          </p>
        </div>

        <div
          className="footer-cols"
          style={{ display: "flex", gap: isMobile ? 40 : 64 }}
        >
          {FOOTER_COLS.map((col) => (
            <div key={col.title}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.5)",
                  letterSpacing: 2.5,
                  textTransform: "uppercase",
                  marginBottom: isMobile ? 18 : 20,
                }}
              >
                {col.title}
              </div>
              {col.items.map((item) => (
                <div key={item} className="footer-link">
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          borderTop: "1px solid rgba(255,255,255,0.07)",
          paddingTop: isMobile ? 20 : 22,
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: isMobile ? 10 : 12,
          fontSize: 11,
          color: "rgba(255,255,255,0.25)",
          letterSpacing: 0.3,
        }}
      >
        <span>© 2026 АУЛСТЕЙ. Все права защищены.</span>
        <span>Сделано с любовью к горам и к Дагестану</span>
      </div>
    </footer>
  );
}
