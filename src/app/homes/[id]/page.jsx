import { BookingPage } from "../../../components/booking/BookingPage.jsx";

export async function generateMetadata({ params }) {
  const { id } = await params;
  return {
    title: `Бронирование домика`,
    description: `Забронируйте домик на Aulstay — выберите даты и оставьте заявку.`,
    alternates: {
      canonical: `/homes/${id}`,
    },
  };
}

export default async function HomeBookingPage({ params }) {
  const { id } = await params;
  return <BookingPage homeId={id} />;
}
