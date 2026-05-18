import "../styles/global.css";
import { SiteShell } from "../components/layout/SiteShell.jsx";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aulstay.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aulstay — Бронирование домиков и туры в Дагестане",
    template: "%s | Aulstay",
  },
  description:
    "Aulstay — бронирование уютных домиков в Дагестане и туры по живописным местам. Отдых в горах, аутентичные аулы, природа и атмосфера настоящего Дагестана.",
  keywords: [
    "домики в дагестане",
    "бронирование домиков",
    "отдых в дагестане",
    "домики в горах",
    "туры в дагестан",
    "аул stay",
    "дагестан горы",
    "отдых в аулах",
    "глэмпинг дагестан",
    "путешествие в дагестан",
    "Aulstay",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aulstay — Домики и туры в Дагестане",
    description:
      "Бронируйте уютные домики в горах Дагестана и открывайте регион через атмосферные туры, природу и традиции.",
    url: "/",
    siteName: "Aulstay",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/главное.jpeg",
        width: 1200,
        height: 630,
        alt: "Домики и отдых в Дагестане от Aulstay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aulstay — Домики и отдых в Дагестане",
    description:
      "Уютные домики, горы, аулы и туры по Дагестану. Отдых с атмосферой и любовью к региону.",
    images: ["/images/главное.jpeg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}