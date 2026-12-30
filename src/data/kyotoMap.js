// Kyoto pins for Japan 2.0. Positions are for orientation.
// Days are the 2027 dates when that stop is already the plan.

const FEB3 = "2027-02-03";
const FEB4 = "2027-02-04";
const FEB5 = "2027-02-05";

const whenFor = {
  [FEB3]: "Feb 3",
  [FEB4]: "Feb 4",
  [FEB5]: "Feb 5",
};

function place(entry) {
  return {
    ...entry,
    when: entry.days.map((day) => whenFor[day]).join(", "),
  };
}

export const KYOTO_CENTER = { lat: 35.0116, lng: 135.7681 };

export const kyotoDayOptions = [
  { value: "all", label: "All days" },
  { value: FEB3, label: "Feb 3" },
  { value: FEB4, label: "Feb 4" },
  { value: FEB5, label: "Feb 5" },
];

export const kyotoPlaces = [
  place({
    id: "fushimi-inari",
    name: "Fushimi Inari Taisha",
    area: "Fushimi",
    kind: "shrine",
    days: [FEB3],
    lat: 34.96722,
    lng: 135.77278,
    note: "68 Fukakusa Yabunouchicho. Grounds and the torii path are open 24 hours. JR Inari Station is beside the shrine.",
  }),
  place({
    id: "heian-jingu",
    name: "Heian-jingu",
    area: "Okazaki",
    kind: "shrine",
    days: [FEB3, FEB5],
    lat: 35.01667,
    lng: 135.78222,
    note: "97 Okazaki Nishitennocho. Optional on Feb 3 if energy permits; better as a Friday morning detour before the Nozomi. From November through February the shrine closes at 17:00.",
  }),
  place({
    id: "kiyomizu-dera",
    name: "Kiyomizu-dera",
    area: "Higashiyama",
    kind: "temple",
    days: [FEB3],
    lat: 34.995,
    lng: 135.785,
    note: "1-294 Kiyomizu. Opens 06:00, closes 18:00 outside night-viewing dates. Wooden stage over the city.",
  }),
  place({
    id: "sannenzaka",
    name: "Sannenzaka",
    area: "Higashiyama",
    kind: "sight",
    days: [FEB3],
    lat: 34.9975294,
    lng: 135.7810621,
    note: "Stone lane downhill from Kiyomizu-dera toward Yasaka.",
  }),
  place({
    id: "ninenzaka",
    name: "Ninenzaka",
    area: "Higashiyama",
    kind: "sight",
    days: [FEB3],
    lat: 34.9984479,
    lng: 135.7808398,
    note: "The next lane after Sannenzaka, still on the walk toward Yasaka.",
  }),
  place({
    id: "yasaka",
    name: "Yasaka Shrine",
    area: "Gion",
    kind: "shrine",
    days: [FEB3],
    lat: 35.00361,
    lng: 135.77861,
    note: "625 Gionmachi Kitagawa, at the east end of Shijo. Grounds open 24 hours. Lanterns lit at dusk.",
  }),
  place({
    id: "gion",
    name: "Gion",
    area: "Gion",
    kind: "food",
    days: [FEB3],
    lat: 35.003496,
    lng: 135.775051,
    note: "Dinner and an evening walk in Gion after Yasaka.",
  }),
  place({
    id: "pokemon-center-kyoto",
    name: "Pokémon Center KYOTO",
    area: "Shijo Muromachi",
    kind: "poke",
    days: [FEB4],
    lat: 35.0033675,
    lng: 135.7583695,
    note: "SUINA Muromachi 2F, 78 Higashi-iru Hakoyahokomachi. Hankyu Karasuma Exit 26. 10:00–20:00.",
  }),
  place({
    id: "nishiki",
    name: "Nishiki Market",
    area: "Nishiki",
    kind: "food",
    days: [FEB4],
    lat: 35.0050244,
    lng: 135.7655699,
    note: "Nishikikoji-dori, one block north of Shijo, between Takakura and Teramachi. Lunch and grazing.",
  }),
  place({
    id: "surugaya-teramachi",
    name: "SURUGA-YA Kyoto Teramachi Store",
    area: "Teramachi",
    kind: "shop",
    days: [FEB4],
    lat: 35.00103,
    lng: 135.76701,
    note: "534-2 Ebisunocho, Teramachi Shopping Arcade. Pre-owned figures, books, and retro goods. Weekdays 12:00–22:00, weekends 10:00–22:00.",
  }),
  place({
    id: "treca-capital",
    name: "Treca Capital EDION 6F",
    area: "Kawaramachi",
    kind: "shop",
    days: [FEB4],
    lat: 35.0033069,
    lng: 135.7696339,
    note: "EDION Kyoto Kawaramachi 6F, 68 Higashi-iru Shincho. Hankyu Kyoto-Kawaramachi Exit 2. Weekdays 10:30–21:00.",
  }),
  place({
    id: "card-mixx",
    name: "TCG SHOP CARD MIXX KYOTO",
    area: "Shinkyogoku",
    kind: "shop",
    days: [FEB4],
    lat: 35.005539,
    lng: 135.767062,
    note: "520-1 Higashigawacho, Shinkyogoku, just south of Takoyakushi. About 3–4 minutes from Hankyu Kyoto-Kawaramachi Exit 9.",
  }),
  place({
    id: "magi-kawaramachi",
    name: "magi Kawaramachi 5F",
    area: "Kawaramachi",
    kind: "shop",
    days: [FEB4],
    lat: 35.003959,
    lng: 135.769042,
    note: "Kawaramachi New Tokyo Building 5F, 391 Yoneya-cho. About 1 minute from Hankyu Kyoto-Kawaramachi. Daily 14:00–19:30.",
  }),
  place({
    id: "kinkaku-ji",
    name: "Kinkaku-ji",
    area: "Kita",
    kind: "temple",
    days: [FEB4],
    lat: 35.0395,
    lng: 135.7285,
    note: "Rokuon-ji, 1 Kinkakuji-cho. Hours 9:00–17:00. Taxi north from Kawaramachi.",
  }),
  place({
    id: "arashiyama-bamboo",
    name: "Arashiyama Bamboo Grove",
    area: "Arashiyama",
    kind: "nature",
    days: [FEB4],
    lat: 35.01667,
    lng: 135.67167,
    note: "竹林の小径, Sagatenryuji Susukinobabacho. Path from Nonomiya Shrine past Tenryu-ji toward Okochi Sanso.",
  }),
  place({
    id: "kyoto-station",
    name: "Kyoto Station",
    area: "Kyoto Station",
    kind: "sight",
    days: [FEB5],
    lat: 34.985444,
    lng: 135.757778,
    note: "Breakfast and a short wander, optional Heian-jingu, then the Nozomi from Kyoto Station to Tokyo. No breakfast shop is named.",
  }),
];
