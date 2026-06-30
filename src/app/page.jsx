import App from "../App.jsx";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://aulstay.com";

export const metadata = {
  title: "Бронирование домиков в Дагестане",
  description: "Удобное бронирование домов в Дагестане.",
};

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: "Aulstay",
    url: siteUrl,
    description: "Удобное бронирование домов в Дагестане.",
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
