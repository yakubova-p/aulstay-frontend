import HousesPage from "../../components/sections/HousesPage";

export const metadata = {
  title: "Все домики",
  description:
    "Каталог уютных домиков Aulstay в Дагестане — выберите место для отдыха в горах и забронируйте онлайн.",
  alternates: {
    canonical: "/houses",
  },
};

export default function HousesRoutePage() {
  return <HousesPage />;
}
