import { daysByDate } from "@/data/trip2027";
import { OSAKA_CENTER, osakaPlaces } from "@/data/osakaMap";
import { KYOTO_CENTER, kyotoPlaces } from "@/data/kyotoMap";
import { TOKYO_2027_CENTER, tokyo2027Places } from "@/data/tokyoMap2027";

export function dayMapForDate(iso) {
  const day = daysByDate[iso];
  if (!day) return null;

  if (day.city === "Osaka") {
    return {
      places: osakaPlaces.filter((place) => place.days.includes(iso)),
      center: OSAKA_CENTER,
      mapTo: "/map-osaka",
      mapLabel: "Osaka map",
    };
  }

  if (day.city === "Kyoto" || iso === "2027-02-05") {
    const places = kyotoPlaces.filter((place) => place.days.includes(iso));
    if (places.length) {
      return {
        places,
        center: KYOTO_CENTER,
        mapTo: "/map-kyoto",
        mapLabel: "Kyoto map",
      };
    }
  }

  const tokyoPlaces = tokyo2027Places.filter((place) => place.days.includes(iso));
  if (!tokyoPlaces.length) return null;

  return {
    places: tokyoPlaces,
    center: TOKYO_2027_CENTER,
    mapTo: "/map-tokyo",
    mapLabel: "Tokyo map",
  };
}
