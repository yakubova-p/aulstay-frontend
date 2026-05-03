import "../styles/global.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aulstay.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Aulstay - Горные туры и треккинг",
    template: "%s | Aulstay",
  },
  description:
    "Горные туры, треккинг и походы с опытным гидом. Маршруты для новичков и опытных путешественников.",
  keywords: [
    "горные туры",
    "походы в горы",
    "треккинг",
    "гид в горах",
    "активный отдых",
    "туризм",
    "Aulstay",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Aulstay - Горные туры и треккинг",
    description:
      "Организуем безопасные горные маршруты с опытным гидом: треккинг, йога-туры и походы выходного дня.",
    url: "/",
    siteName: "Aulstay",
    locale: "ru_RU",
    type: "website",
    images: [
      {
        url: "/images/главное.jpeg",
        width: 1200,
        height: 630,
        alt: "Горный тур с Aulstay",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aulstay - Горные туры и треккинг",
    description:
      "Туры в горы с профессиональным сопровождением и продуманной программой маршрута.",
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
      <body>{children}</body>
    </html>
  );
}
