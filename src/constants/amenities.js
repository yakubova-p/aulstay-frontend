export const AMENITY_LABELS = {
  wifi: "Wi-Fi",
  kitchen: "Кухня",
  heating: "Отопление",
  parking: "Парковка",
  bathroom: "Санузел",
  shower: "Душ",
  fireplace: "Камин",
  terrace: "Терраса",
  mountain_view: "Вид на горы",
  pets: "Можно с питомцами",
};

export function getAmenityLabel(key) {
  return AMENITY_LABELS[key] ?? key;
}
