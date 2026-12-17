export const trip2027 = {
  name: "Japan 2.0",
  range: "Feb 25 — Mar 10",
  year: 2027,
};

export const cityTone = {
  Tokyo: { wash: "rgba(228, 87, 61, 0.24)", ink: "#E4573D" },
  Osaka: { wash: "rgba(76, 127, 209, 0.3)", ink: "#8FB0EA" },
};

// One keyword per day. Empty means the day is still open.
// Feb 25–Mar 2 Tokyo, Mar 3–6 Osaka, Mar 7–10 Tokyo.
export const days2027 = [
  {
    date: "2027-02-25",
    city: "Tokyo",
    keyword: "Fly",
    title: "Fly out",
    note: "Fly out Thursday. You land Friday night.",
    stops: [],
  },
  {
    date: "2027-02-26",
    city: "Tokyo",
    keyword: "Shinjuku",
    title: "Shinjuku",
    note: "Landing night. Sushiro, then the shrine walk.",
    stops: [
      {
        time: "Night",
        title: "Land and get to Shinjuku",
        kind: "transit",
        detail: "Keep the evening small. Dinner, then the shrine, then done.",
      },
      {
        time: "Dinner",
        title: "Sushiro Shinjuku Higashiguchi",
        kind: "food",
        detail:
          "Conveyor-belt sushi. Shinjuku NOWA Building 3F, 3-37-12 Shinjuku — 1 minute from Shinjuku Station East Exit. Weeknights 11:00–23:00, last order 30 minutes before close.",
      },
      {
        time: "After dinner",
        title: "Hanazono Shrine walk",
        kind: "sight",
        detail:
          "The Shinjuku shrine from last trip. Vermilion gate directly behind Golden Gai. Walk over from the east side through Kabukicho, loop the grounds, and head back. Shopping and bars stay off this night.",
      },
    ],
  },
  {
    date: "2027-02-27",
    city: "Tokyo",
    keyword: "Shibuya",
    chef: "Kobe",
    title: "Meiji & Shibuya",
    note: "Meiji Shrine, the Shibuya walk, then dinner in Ebisu.",
    stops: [
      {
        time: "Morning",
        title: "Meiji Shrine & Yoyogi Park",
        kind: "sight",
        detail: "Stroll the quiet shrine grounds, then walk south through Yoyogi Park toward Harajuku.",
      },
      {
        time: "Midday",
        title: "Harajuku & Cat Street",
        kind: "shop",
        detail: "Takeshita Street and the boutique-lined Cat Street. Togo Shrine is the gate at the top of Takeshita.",
        items: [
          "Street food — Le Shiner: rainbow cheese sandwich (Takeshita Street)",
          "Street food — Totti Candy Factory: rainbow cotton candy (Takeshita Street)",
          "Street food — Marion Crêpes (Takeshita Street)",
        ],
      },
      {
        time: "Early afternoon",
        title: "Omotesando walk",
        kind: "shop",
        detail: "Tree-lined boulevard from Harajuku toward Shibuya — architecture, boutiques, cafés. Mostly on foot.",
      },
      {
        time: "If you book",
        title: "Skin — Omotesando & Shibuya",
        kind: "note",
        detail:
          "Both clinics sit on this walk, and this day is Saturday. Omotesando Skin Clinic (Kitajyu 4F, 5-9-13 Jingumae) is Sat 11:00–19:00, closed Wed. Shibuya International Skin Clinic (Tokai 1F, Higashi 1-27-10) is Saturday mornings only, 10:00–13:00.",
      },
      {
        time: "Afternoon",
        title: "Shibuya highlights",
        kind: "sight",
        items: [
          "Views & parks — Shibuya Sky, Miyashita Park",
          "Icons — Shibuya Scramble Crossing, Hachiko Statue",
          "Shrine — Konno Hachimangu, about 5 minutes up the slope behind the scramble",
          "Shopping & culture — Tower Records (vinyl on 6F), d47 Museum, Shibuya 109",
          "Book Off — Rehello Kamiyama, ~10 min from Hachiko toward the park, 11:00–19:30",
          "Poke! — Pokémon Center SHIBUYA (Shibuya PARCO 6F)",
          "Watch spot — Shellman (Shibuya)",
        ],
      },
      {
        time: "While it's light",
        title: "Shibuya record walk",
        kind: "shop",
        detail:
          "All in Udagawa / Jinnan. Smaller shops prefer cash, and an intact OBI strip is the collector copy. Disk Union Jazz 5F & Club 4F (Antenna 21, 30-7). Tower Records vinyl is on 6F. HMV record shop (Noah, 36-2). Face Records (10-2, 3F). Next Records (11-11, 2F) — 12-inch singles, listening decks. Discland Jaro (26-6) is the tiny jazz basement, Saturday only, 13:30–18:00, so it is open today.",
      },
      {
        time: "If you hop",
        title: "Shimokitazawa & Sangenjaya records",
        kind: "shop",
        detail:
          "Inokashira Line, one stop from Shibuya. These hours match a Saturday. Jazzy Sport (2-19-17 3F). Flash Disc Ranch (2-12-16 2F), closed Wed. City Country City (2-12-13 4F) cafe + bins, closed Wed. Pianola in Bonus Track (Daita 2-36-13), closed Thu. Rehello Book Off is at the north exit. Kankyō Records is the other way — Den-en-toshi to Sangenjaya, then ~10 min to Kamiuma 1-35-13, irregular days off.",
      },
      {
        time: "If hungry earlier",
        title: "TsuruTonTan UDON — Scramble Square 13F",
        kind: "food",
        detail:
          "Udon with a Shibuya view — same building as Shibuya Sky. Daily 11:00–23:00 (LO 22:00). Grab a north-facing counter seat if you can.",
      },
      {
        time: "If nearby",
        title: "Hirokatsu — Dogenzaka (massive tendon)",
        kind: "food",
        detail:
          "Shoriki Bldg B1F, 1-5-4 Dogenzaka — giant shrimp + king crab tempura + Wagyu sukiyaki piled in one bowl (Wagyu Sukiyaki Chanko Tendon ¥4,980). Daily 12:00–23:00 · Sun until 22:30.",
      },
      {
        time: "Dinner",
        title: "Cantina degli Amici Ebisu",
        kind: "food",
        detail:
          "Chef Yohei Yoshida (吉田 洋平). He trained alongside Masahiko Kobe for about twenty years, took over as head chef of Ristorante Massa in 2019, and now leads this wine cantina in the same Ebisu room. Kobayashi Tekko Building 1F, 1-23-22 Ebisu. From JR Ebisu East Exit, walk straight on Ebisu-dori, turn left at the Ebisu 4-chome crossing, and it is on the right. One Yamanote stop from Shibuya. A la carte Italian. The shop page has no hours posted — book at ristorantemassaclub@gmail.com. Chef's Omakase Prix Fixe ¥10,780. Non-alc about ¥1,500. Service ¥0–¥1,228. About ¥12,280–¥13,508. Not booked yet.",
      },
      {
        time: "After, if you stay",
        title: "PASS — hi-fi listening bar (Shibuya)",
        kind: "food",
        detail:
          "F93 Shibuya II 3F, 3-15-2 Shibuya — minimalist listening bar with vintage JBL and a rotating “sweet spot” seat. Cover ¥1,000 · cocktails ¥1,100–1,980 · Tue–Sun 18:00–24:00 (closed Mon). Photos OK, no flash.",
      },
      {
        time: "If you stay",
        title: "More Shibuya vinyl bars",
        kind: "food",
        detail:
          "JBS (Dogenzaka 1-17-10 2F) — jazz/blues/soul, cash, drinks ¥500. record bar 33 1/3rpm (Dogenzaka 1-6-2 B1) — overseas travelers OK. CAVE (1-15-12 Shibuya B1) — music charge ¥1,000. Hours were checked for a Saturday night last trip.",
      },
      {
        time: "If you hunt doors",
        title: "Speak Easy — Shibuya & Ebisu",
        kind: "food",
        detail:
          "LOST BAR (Grand Tokyo Shibuya 2F, Udagawa 33-1) — elevator to 2F, slide the wooden gacha bank to the right. Bar Trench (Ebisu-nishi 1-5-8 DIS 102) — tiny botanical cocktail den, daily 18:00–2:00, no reservations, one Yamanote stop or a walk from Shibuya.",
      },
    ],
  },
  {
    date: "2027-03-01",
    city: "Tokyo",
    keyword: "Akiba",
    chef: "Michiba",
    title: "Akihabara",
    note: "Akihabara through the afternoon. Dinner is Michiba at Hibiya Rokusantei.",
    stops: [
      {
        time: "Afternoon",
        title: "Akihabara: otaku, TCG & watch hunt",
        kind: "tcg",
        items: [
          "Retro & pop culture — Mandarake Complex, Animate, Super Potato, Radio Kaikan, Radio Center (1-14-2 Sotokanda — electronics under the tracks), Don Quijote, Yodobashi Camera, BOOKOFF Akihabara Station (1 min from the central gate, 10:00–22:00)",
          "Gunpla gifts — EG & HG: Yodobashi Akiba 6F first (MSRP + tax-free), then Bic Camera AKIBA 7F if shelves look thin. Yellow Submarine Radio Kaikan 6F and VOLKS Hobby Tengoku 2 for kits + nippers. Suruga-ya Plamodel (Chuo-dori) for sealed used HG bargains.",
          "Figures — Animate, Mandarake, and the prize-figure floors for a Goku statue",
          "Model cars — Chaser / Mark II JZX100 on the hobby floors at Yodobashi, Bic, and Radio Kaikan",
          "TCG shops — Hareruya 2, Magi Akihabara, Fukufuku, Taro, Card Secret, Valuable Card Tokyo, Trading Card Shop YK",
          "Watch shop — Mizutani Camera (Akihabara). VIN Time is in Ginza if you hop.",
          "Culture & solo spot — Hanabusa Inari Shrine, Kanda Myojin (the big shrine 5 min north), Dashiya (solo dashi / ochazuke)",
        ],
      },
      {
        time: "Before they sell out",
        title: "Sasamaki Kenuki Sushi (笹巻けぬきすし総本店)",
        kind: "food",
        detail:
          "Udagawa Bldg 1F, 2-12 Kanda Ogawacho — Edo-era (1702) bamboo-leaf sushi, takeout classic (best ~3 hrs after making). Mon–Sat ~10:00 until sold out · closed Sun/holidays · cash · ~3 min from Ogawamachi.",
      },
      {
        time: "Before dinner",
        title: "mAach ecute & 2k540 Aki-Oka Artisan",
        kind: "shop",
        detail: "Kanda Manseibashi, plus artisan shops under the train tracks between Akihabara and Okachimachi.",
      },
      {
        time: "If you hop",
        title: "Pokémon Center TOKYO DX & Café",
        kind: "shop",
        detail:
          "Not in Akihabara — Nihombashi Takashimaya East 5F, the flagship from this day last trip. Reserve the café if you want it. Station Master Pikachu is a different shop, on Tokyo Station Character Street.",
      },
      {
        time: "Dinner",
        title: "Hibiya Rokusantei (日比谷ろくさん亭)",
        kind: "food",
        detail:
          "Michiba Rokusan’s soba kaiseki, same dinner as the first trip. Tokyo Midtown Hibiya 3F, 1-1-2 Yurakucho, connected to Hibiya Station. Leave Akihabara around 6:00 — Hibiya Line, one stop. About 25 seats. Dinner 17:30–21:00, last order 20:30. Closed Wednesday, so this Monday is an open night. Rokuzan Tasting Course ¥13,000. Drinks about ¥1,500. Service ¥1,450 (10%). About ¥15,950. Not booked yet. Call 03-6812-7123.",
      },
    ],
  },
  {
    date: "2027-02-28",
    city: "Tokyo",
    keyword: "Akasaka",
    chef: "Sakai",
    title: "Akasaka",
    note: "Harry Potter exit, Hie Shrine, then Sakai at La Rochelle.",
    stops: [
      {
        time: "Afternoon",
        title: "Akasaka Station — Harry Potter Exit 3B",
        kind: "sight",
        detail:
          "Tokyo Metro Chiyoda Line. Exit 3B has a wizarding-themed red staircase, Hogwarts-style portraits, magical creature shadows, a large Time-Turner sculpture, and Harry Potter theme music.",
        items: [
          "TBS Akasaka ACT Theater — Harry Potter and the Cursed Child",
          "Official Harry Potter Café — just outside the station",
          "Harry Potter Mahou Dokoro — official merchandise shop",
        ],
      },
      {
        time: "Nearby",
        title: "Hie Shrine",
        kind: "sight",
        detail: "Striking red torii staircase up the hill. Short walk from Tameike-Sanno / Kokkai-gijomae.",
      },
      {
        time: "Dinner",
        title: "La Rochelle Sanno",
        kind: "food",
        detail:
          "Iron Chef Hiroyuki Sakai. Tokyu Capitol Tower 1F, 2-10-3 Nagatacho — the entrance faces the street, not the hotel lobby. Tameike-Sanno Exit 5 (Ginza or Namboku) or Kokkai-gijidomae Exit 5 (Marunouchi or Chiyoda). Dinner from 18:00, last order 20:00. Closed Monday and Tuesday except national holidays, so this Sunday is an open night. Standard Seasonal Dinner ¥16,500. Drinks about ¥1,800. Service ¥1,830 (10%). About ¥20,130. Reservations open 60 days ahead. Not booked yet. Call 03-3500-1031.",
      },
    ],
  },
  {
    date: "2027-03-02",
    city: "Tokyo",
    keyword: "Akasaka",
    chef: "Chen",
    title: "Shisen Hanten",
    note: "Dinner is Chen at Shisen Hanten. Daytime is still open.",
    stops: [
      {
        time: "Dinner",
        title: "Akasaka Shisen Hanten (赤坂四川飯店)",
        kind: "food",
        detail:
          "Chen Kenichi’s family restaurant, now run by his son Chen Kentaro. Order Chen’s mapo tofu. Zenkoku Ryokan Kaikan 5F/6F, 2-5-5 Hirakawacho — about 3 minutes from Nagatacho Station Exit 4. Dinner 17:00–22:00, last order 21:00. Closed Mondays, so this Tuesday works. Standard Multi-Course ¥11,000. Drinks about ¥1,400. Service ¥1,240 (10%). About ¥13,640. Not booked yet. Call 03-3263-9371.",
      },
    ],
  },
  {
    date: "2027-03-03",
    city: "Osaka",
    keyword: "Train",
    title: "Train to Osaka",
    note: "Travel day. First night in Osaka stays light.",
    stops: [
      {
        time: "Day",
        title: "Shinkansen to Shin-Osaka",
        kind: "train",
        detail: "Leave Tokyo and ride to Shin-Osaka, then check in. Nothing else planned on the train day.",
      },
    ],
  },
  {
    date: "2027-03-04",
    city: "Osaka",
    keyword: "Pokemon",
    title: "Pokémon Centers",
    note: "Day 2 in Osaka. The two official stores.",
    stops: [
      {
        time: "Late morning",
        title: "Pokémon Center OSAKA",
        kind: "shop",
        detail:
          "LUCUA SOUTH 13F, 3-1-1 Umeda, Kita-ku. About 5 minutes from JR Osaka Station central exit. Official hours 10:00–20:00 daily — confirm before you go. Start in Umeda, then ride the Midosuji Line south.",
      },
      {
        time: "Afternoon",
        title: "Pokémon Center OSAKA DX",
        kind: "shop",
        detail:
          "Daimaru Shinsaibashi main building 9F, 1-7-1 Shinsaibashisuji, Chuo-ku. Osaka Metro Midosuji Line, Shinsaibashi Station Exit 4, underground passage. Official hours 10:00–20:00 daily. Pokémon Cafe OSAKA is on the same floor if you want to reserve it. The cafe is not a third store.",
      },
    ],
  },
  {
    date: "2027-03-05",
    city: "Osaka",
    keyword: "USJ",
    title: "Universal Studios",
    note: "Park day. Super Nintendo World is inside Universal Studios Japan.",
    stops: [
      {
        time: "All day",
        title: "Universal Studios Japan",
        kind: "sight",
        detail:
          "2-1-33 Sakurajima, Konohana-ku. From Osaka Station, take the JR Loop Line to Nishikujo, then the Yumesaki Line one stop to Universal City. The entrance is a short walk from the station. Super Nintendo World is an area inside the park, not a separate ticket. A Studio Pass gets you into the park. On a busy day you also need an Area Timed Entry from the official app after you are inside, or an Express Pass that includes the area. Park hours change by date, so check the schedule when you buy the ticket.",
      },
    ],
  },
  {
    date: "2027-03-06",
    city: "Osaka",
    keyword: "Fuku",
    title: "Fuku no Ne",
    note: "Dinner at the Kitashinchi annex. Daytime is still open.",
    stops: [
      {
        time: "Dinner",
        title: "Fuku no Ne Kitashinchi Annex (福の根 別館)",
        kind: "food",
        detail:
          "Canon Plaza Building 1F, 1-2-10 Sonezakishinchi, Kita-ku. Order the anago chawanmushi — conger eel, the dish from his Iron Chef win. Dinner only: the official site lists 17:00–23:00, food last order 22:00, drinks 22:30. Tabelog lists a 17:30 open as of April 2026, so confirm when you book. Closed Sunday and holidays, and lunch service has ended. Saturday is an open night. About 3 minutes from JR Tozai Kitashinchi Station, or a short walk from Nishi-Umeda on the Yotsubashi Line. Reserve at 06-6347-4580.",
      },
    ],
  },
  {
    date: "2027-03-07",
    city: "Tokyo",
    keyword: "Tokyo",
    title: "Back to Tokyo",
    note: "Return from Osaka. The finisher days are still open.",
    stops: [],
  },
  { date: "2027-03-08", city: "Tokyo", keyword: "", title: "", note: "", stops: [] },
  {
    date: "2027-03-09",
    city: "Tokyo",
    keyword: "Yokohama",
    title: "Yokohama",
    note: "Pokémon Center, then the card shops. East side first, then west through Okano to the shrines at Hiranumabashi, and back through 2-chome after 1:00. Two Okano shops are closed this Tuesday.",
    stops: [
      {
        time: "Morning",
        title: "JR to Yokohama, East exit",
        kind: "train",
        detail:
          "From Tokyo or Shinjuku to Yokohama. Come out the East exit, Minami-East side. Sky Building is a few minutes toward Takashima. Do this side first: the Center opens at 10:30, and the West Exit card shops open later. You only cross the station once.",
      },
      {
        time: "Late morning",
        title: "Pokémon Center YOKOHAMA",
        kind: "shop",
        detail:
          "Yokohama Sky Building 8F, 2-19-12 Takashima, Nishi-ku. Hours 10:30–20:30. This is the official store.",
      },
      {
        time: "Same building",
        title: "MINT Yokohama",
        kind: "tcg",
        detail:
          "Sky Building 7F, same address, one floor below the Center — take it on the way down. Curated high-end singles. Hours are not listed here, so confirm before you count on a morning visit.",
      },
      {
        time: "Then",
        title: "Cross to the West Exit",
        kind: "transit",
        detail:
          "Walk back through the station. The rest of the shops are on the west side. Pokémon Center YOKOHAMA SATELLITE is JOINUS 2F, 1-5-1 Minamisaiwai, 10:00–21:00, if you want the smaller official counter on the way out.",
      },
      {
        time: "West Exit",
        title: "Card Shop Assist Yokohama",
        kind: "tcg",
        detail:
          "1-5-30 Minamisaiwai B1F, Nishi-ku. First stop out of the West Exit. Singles, slabs, and oripa.",
      },
      {
        time: "5–7 min",
        title: "Okano cluster",
        kind: "tcg",
        detail:
          "From the West Exit, about 5–7 minutes to Okano. Keep going the same direction afterward — Hiranumabashi is a few minutes past these shops. The two you can walk into today are next to each other: Traca Park Yokohama Nishiguchi, 1-12-14 Okano 3F (modern singles and sealed, tax-free), then Toreca Doraku Yokohama West Exit, 1-13-3 Okano 4F (PSA 10 slabs and playable singles).",
        items: [
          "Closed this Tuesday — Toreca Top Yokohama, 1-1-20 Okano 2F. Vintage old back, e-Series, and promos. Wed–Sun 13:00–18:30.",
          "Closed this Tuesday — Toreca Soul Yokohama, 1-12-18 Okano 1F. Vintage and modern, cash only, closed Tuesdays.",
        ],
      },
      {
        time: "A few minutes on",
        title: "Suitengu Hiranuma, then Okano Shrine",
        kind: "sight",
        detail:
          "The same walk ends at Sotetsu Hiranumabashi, one stop from Yokohama. Suitengu Hiranuma (水天宮平沼神社) is in front of the station, 2-8-20 Hiranuma. Okano Shrine (岡野神社) is a few minutes from there, 2-4-15 Okanomachi.",
      },
      {
        time: "10–15 min",
        title: "Sengen Shrine",
        kind: "sight",
        detail:
          "Yokohama Sengen Shrine (横濱浅間神社), 1-19-10 Sengencho. About 13 minutes from Hiranumabashi, so this is the longer shrine stop. Walk it from here, then head back toward Yokohama Station.",
      },
      {
        time: "After 1:00",
        title: "TCG Force, then Natadecoco",
        kind: "tcg",
        detail:
          "On the way back toward Yokohama Station, through Minamisaiwai 2-chome. TCG Force is 2-9-9 Minamisaiwai — PSA and BGS slabs, mint vintage, 13:00–19:00, no QR pay. Natadecoco Yokohama is a little farther, Vivre 3F, 2-15-13 Minamisaiwai — Pokémon only, retro, modern, and sealed. The station is a short walk from here.",
      },
      {
        time: "If you hop",
        title: "Iseyama Kotai Shrine",
        kind: "sight",
        detail:
          "The other direction from the card walk, up the hill by Sakuragicho. JR Negishi Line one stop from Yokohama to Sakuragicho, then about 10 minutes on foot. 64 Miyazakicho. Grounds 6:00–20:00. This is Yokohama's main shrine.",
      },
    ],
  },
  {
    date: "2027-03-10",
    city: "Tokyo",
    keyword: "Home",
    title: "Fly home",
    note: "Fly home.",
    stops: [],
  },
];

export const daysByDate = Object.fromEntries(days2027.map((day) => [day.date, day]));

export const legs = [
  { city: "Tokyo", start: "2027-02-25", end: "2027-03-02" },
  { city: "Osaka", start: "2027-03-03", end: "2027-03-06" },
  { city: "Tokyo", start: "2027-03-07", end: "2027-03-10" },
];

export function parseTripDate(iso) {
  return new Date(`${iso}T00:00:00Z`);
}

export function formatTripDate(iso, options) {
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(parseTripDate(iso));
}

export function monthCells(year, monthIndex) {
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const leading = (firstWeekday + 6) % 7;
  const count = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const cells = Array.from({ length: leading }, () => null);
  for (let day = 1; day <= count; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function isoDate(year, monthIndex, day) {
  const month = String(monthIndex + 1).padStart(2, "0");
  const date = String(day).padStart(2, "0");
  return `${year}-${month}-${date}`;
}
