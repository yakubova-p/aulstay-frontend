import App from "../App.jsx";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aulstay.com";

export const metadata = {
  title: "Бронирование домиков в Дагестане",
  description:
    "Aulstay — уютные домики в горах Дагестана. Бронируйте отдых среди природы, аулов и гор.",
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Aulstay",
    url: siteUrl,
    description:
      "Бронирование уютных домиков в горах Дагестана для отдыха среди природы и аулов.",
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
