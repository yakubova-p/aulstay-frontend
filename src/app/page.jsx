import App from "../App.jsx";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aulstay.com";

export const metadata = {
  title: "Бронирование домиков и туры в Дагестане",
  description:
    "Aulstay — уютные домики в горах Дагестана и атмосферные туры по живописным местам. Бронируйте отдых среди природы, аулов и гор.",
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TravelAgency",
        name: "Aulstay",
        url: siteUrl,
        description:
          "Горные туры и треккинг с профессиональным гидом для новичков и опытных путешественников.",
      },
      {
        "@type": "TouristTrip",
        name: "Горные маршруты Aulstay",
        provider: {
          "@type": "Organization",
          name: "Aulstay",
          url: siteUrl,
        },
        touristType: ["Новички", "Опытные путешественники"],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <App />
    </>
  );
}
