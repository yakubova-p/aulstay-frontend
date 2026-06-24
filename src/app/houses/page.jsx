import HousesPage from "../../components/sections/HousesPage";
import { getHomes, normalizeHomesList } from "../../lib/api.js";

const fallbackMetadata = {
  title: "Все домики",
  description:
    "Каталог уютных домиков Aulstay в Дагестане — выберите место для отдыха в горах и забронируйте онлайн.",
  alternates: {
    canonical: "/houses",
  },
};

function buildHousesMetadata(homes) {
  const titles = homes.map((home) => home.title).filter(Boolean);

  if (titles.length === 0) {
    return fallbackMetadata;
  }

  const namesList = titles.join(", ");
  const description = `Каталог домиков Aulstay в Дагестане: ${namesList}. Выберите место для отдыха в горах и забронируйте онлайн.`;

  return {
    title: "Все домики",
    description,
    keywords: [
      "домики в дагестане",
      "бронирование домиков",
      "отдых в дагестане",
      ...titles,
    ],
    alternates: {
      canonical: "/houses",
    },
    openGraph: {
      title: `Все домики — ${titles.slice(0, 3).join(", ")}${titles.length > 3 ? " и другие" : ""}`,
      description,
      url: "/houses",
      type: "website",
    },
  };
}

export async function generateMetadata() {
  try {
    const data = await getHomes();
    return buildHousesMetadata(normalizeHomesList(data));
  } catch {
    return fallbackMetadata;
  }
}

export default function HousesRoutePage() {
  return <HousesPage />;
}
