export const trip2027 = {
  name: "Japan 2.0",
  range: "Jan 27 — Feb 14",
  year: 2027,
};

export const cityTone = {
  Tokyo: { wash: "rgba(228, 87, 61, 0.24)", ink: "#E4573D" },
  Osaka: { wash: "rgba(76, 127, 209, 0.3)", ink: "#8FB0EA" },
  Kyoto: { wash: "rgba(72, 168, 112, 0.32)", ink: "#7DCEA0" },
};

// One keyword per day. Empty means the day is still open.
// Jan 27–28 Tokyo, Jan 29–Feb 2 Osaka, Feb 3–4 Kyoto, Feb 5–14 Tokyo.
// Feb 3–4 are the Kyoto stay. Feb 5 is the train from Kyoto back to Tokyo. Feb 9 is the Mount Fuji day trip.
export const days2027 = [
  {
    date: "2027-01-27",
    city: "Tokyo",
    keyword: "Fly",
    title: "Fly out",
    note: "Fly out Wednesday. You land Thursday night.",
    summary: "The goal is flying out Wednesday and landing Thursday night. There are no bonus stops on this travel day. Look for the Shinjuku landing plan the next night.\nFOOD: No planned food stop. This is the fly-out day.",
    stops: [],
  },
  {
    date: "2027-01-28",
    city: "Tokyo",
    keyword: "Shinjuku",
    title: "Shinjuku",
    note: "Landing night. Sushiro, then the shrine walk.",
    summary: "The goal is a small landing night in Shinjuku. Dinner at Sushiro Shinjuku Higashiguchi is the bonus, then the Hanazono Shrine walk, and Kagaya Shinjuku for The Peace tin cigarette. Look for the vermilion gate behind Golden Gai. Kagaya closes at 19:00.\nFOOD: Dinner is Sushiro Shinjuku Higashiguchi.",
    stops: [
      {
        time: "Night",
        title: "Land and get to Shinjuku",
        kind: "transit",
        detail: "Keep the evening small. Dinner, then the shrine, then done.",
      },
      {
        time: "Before dinner",
        title: "Kagaya Shinjuku",
        kind: "shop",
        detail:
          "kagaya 新宿店. The Peace tin cigarette (ザ・ピース). Kinokuniya Building 1F, 3-17-7 Shinjuku, Shinjuku-ku. Official hours 12:00–19:00. This Thursday is a regular day after the New Year reopening, so go before 19:00. 03-3352-3689.",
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
          "The Shinjuku shrine from last trip. Vermilion gate directly behind Golden Gai. Walk over from the east side through Kabukicho, loop the grounds, and head back. Bars stay off this night.",
      },
    ],
  },
  {
    date: "2027-02-06",
    city: "Tokyo",
    keyword: "Todoroki",
    title: "Meiji & Shibuya",
    note: "Meiji Shrine, then the Shibuya walk. Todoroki Valley is the forest hop from this Shibuya day.",
    summary: "The goal is Meiji Shrine, Yoyogi Park, Harajuku, and the Shibuya walk. Bonus stops are Todoroki Valley, the record walk, and the optional Shimokitazawa hop. Look for Tower Records vinyl, the scramble, and Saturday-only Discland Jaro.\nFOOD: Harajuku street food — Le Shiner, Totti Candy Factory, Marion Crêpes. If hungry, TsuruTonTan or Hirokatsu. No dinner restaurant is named.",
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
        title: "Todoroki Valley",
        kind: "nature",
        detail:
          "Todoroki Valley (等々力渓谷), 1-1-22 Todoroki, Setagaya-ku. Tokyo's only valley: about a kilometer of forest, the Yazawa River, small waterfalls, shrines, and a temple. Tokyu Oimachi Line to Todoroki Station, then a short walk and steps down into the ravine. About a 20-minute ride from central Tokyo. This Saturday is the Shibuya day, so the hop leaves from here. The Japan National Tourism Organization page does not list hours. https://www.japan.travel/en/spot/1658/",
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
    date: "2027-02-11",
    city: "Tokyo",
    keyword: "Korakuen",
    keyword2: "Myojin",
    chef: "Michiba",
    title: "Akihabara",
    reserved: ["Hibiya Rokusantei — booked at 7:00 PM for 1 person"],
    note: "Koishikawa Korakuen in the morning, Akihabara through the afternoon, then Kanda Myojin. Dinner is Michiba at Hibiya Rokusantei, booked at 7:00 PM for 1 person.",
    summary: "The goal is Koishikawa Korakuen in the morning, then Akihabara. Mandarake Complex is already on the afternoon hunt, with Kanda Myojin after. Look for vintage mecha figures, art books, and soundtrack CDs on the upper floors, then booked dinner with Michiba at Hibiya Rokusantei at 7:00 PM for 1 person.\nFOOD: Sasamaki Kenuki Sushi if they have not sold out, Dashiya if nearby, booked dinner at Hibiya Rokusantei at 7:00 PM for 1 person.",
    stops: [
      {
        time: "Morning",
        title: "Koishikawa Korakuen",
        kind: "sight",
        detail:
          "Edo-period garden next to Tokyo Dome, in Iidabashi. Built at the Tokyo residence of the Mito branch of the Tokugawa family. Paths around the ponds, with Tokyo Dome and the nearby buildings in the distance. East entrance is a 3-minute walk from Suidobashi Station on the JR Chuo Line. West entrance is a 5–10 minute walk from Iidabashi. Hours 9:00–17:00, entry until 16:30. Closed December 29 to January 1, so this Thursday is open. Admission ¥300. https://www.japan-guide.com/e/e3034_003.html",
      },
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
          "Culture & solo spot — Hanabusa Inari Shrine, Dashiya (solo dashi / ochazuke)",
        ],
      },
      {
        time: "After Akihabara",
        title: "Kanda Myojin",
        kind: "sight",
        detail:
          "Kanda Shrine (Kanda Myojin), 16-2 Sotokanda 2-chome, Chiyoda-ku. Next to Akihabara and Ochanomizu. About 15 minutes on foot from Akihabara Station, about 10 minutes from Ochanomizu Station. The shrine page does not list hours. https://japan-shrine.info/en/kanda-shrine-kanda-myojin-tokyo/",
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
        time: "7:00 PM",
        title: "Hibiya Rokusantei (日比谷ろくさん亭) — booked",
        kind: "food",
        detail:
          "Booked Thursday Feb 11 at 7:00 PM for 1 person. Michiba Rokusan’s soba kaiseki, same dinner as the first trip. Tokyo Midtown Hibiya 3F, 1-1-2 Yurakucho, connected to Hibiya Station. Leave Akihabara around 6:00 — Hibiya Line, one stop. About 25 seats. Dinner 17:30–21:00, last order 20:30. Closed Wednesday, so this Thursday is an open night. Rokuzan Tasting Course ¥13,000. Drinks about ¥1,500. Service ¥1,450 (10%). About ¥15,950. 03-6812-7123.",
      },
    ],
  },
  {
    date: "2027-02-07",
    city: "Tokyo",
    keyword: "Odaiba",
    title: "Toyosu / Tsukiji & Odaiba",
    note: "Market breakfast by the bay, then a waterfront day. Toyosu Market is closed this Sunday.",
    summary: "The goal is a bay day from Tsukiji to Odaiba, because Toyosu Market is closed this Sunday. Bonus stops are teamLab Planets, the Unicorn Gundam, and Tokyo Tower at night. Look for open Tsukiji counters, and skip Nomura and New Myondon because they close Sunday.\nFOOD: Tsukiji Outer Market breakfast. Nomura and New Myondon are closed this Sunday, so no dinner restaurant is planned.",
    stops: [
      {
        time: "9:00 AM",
        title: "Market breakfast",
        kind: "food",
        detail:
          "Toyosu Market is closed on Sunday, so start at Tsukiji Outer Market. Many shops close on Sunday, so eat at the counters that are open. Namiyoke Inari is in the stalls and Tsukiji Hongan-ji is the temple across the street.",
      },
      {
        time: "Daytime",
        title: "Toyosu Bay + Odaiba (keep the bay together)",
        kind: "sight",
        detail: "Yurikamome links Toyosu → Shin-Toyosu (teamLab Planets) → Odaiba — avoid criss-crossing the city. teamLab Planets is open this Sunday.",
        items: [
          "teamLab Planets TOKYO (Shin-Toyosu) — book timed tickets ahead",
          "Odaiba Seaside Park (Odaiba Kaihin Koen)",
          "DiverCity Tokyo Plaza — life-sized Unicorn Gundam Statue · THE GUNDAM BASE TOKYO on 7F (official EG & HG + exclusives, MSRP)",
          "Panasonic Center Tokyo & Miraikan — National Museum of Emerging Science and Innovation",
          "Fuji TV Building",
          "Tokyo Joypolis — indoor arcade and amusement park",
        ],
      },
      {
        time: "Optional Poke!",
        title: "Pokémon Center TOKYO-BAY",
        kind: "shop",
        detail:
          "LaLaport TOKYO-BAY West Wing 2F (Funabashi) — full official Center across the bay if you want a detour from Toyosu / Odaiba (~30–40 min).",
      },
      {
        time: "Lunch / if nearby",
        title: "Tempura Kakiage Nomura (Shinbashi)",
        kind: "food",
        detail:
          "6-13-13 Shinbashi 1F — ~4 min from Onarimon. Michelin Bib Gourmand kakiage don (shrimp, ¥1,600 / special ¥2,100). Closed Sunday, so this stop does not work today.",
      },
      {
        time: "Dinner",
        title: "Shinbashi Yakiniku New Myondon",
        kind: "food",
        detail:
          "6-22-7 Shinbashi — Korean BBQ house near Onarimon (Exit A3b, ~3 min), right by Tokyo Tower. Miyazaki wagyu skirt steak + secret sauce · dinner course ¥5,000–7,000 · AYCE drinks +¥2,000. Closed Monday, Sunday, and holidays, so this Sunday dinner does not work.",
      },
      {
        time: "Evening",
        title: "Tokyo Tower",
        kind: "sight",
        detail: "Nighttime views over the city — short hop from Onarimon. Zojo-ji is the temple at the foot of the tower.",
      },
      {
        time: "If nearby",
        title: "Skin — Roppongi & Motoazabu",
        kind: "note",
        detail:
          "One stop from Kamiyacho. Azabu Beauty Clinic — AXALL ROPPONGI 6F, 7-8-6 Roppongi, closed Sunday. Motoazabu Skin Clinic — Cadre 2F, 3-10-5 Motoazabu, ~2 min from Roppongi Hills (reception 9:00–18:00).",
      },
    ],
  },
  {
    date: "2027-02-12",
    city: "Tokyo",
    keyword: "Asakusa",
    chef: "Chen",
    title: "Tokyo on foot",
    reserved: ["Akasaka Shisen Hanten — booked at 7:00 PM"],
    note: "Cody's 12-stop walk, about 7.6 km, from Kaminarimon to Yanaka Ginza. Dinner is Chen at Shisen Hanten, booked at 7:00 PM.",
    summary: "The goal is Cody's walk from Kaminarimon to Yanaka Ginza. The bonus is the numbered stops through Asakusa, Ueno, and Yanaka. Look for Nakamise, Senso-ji, and booked dinner with Chen at Shisen Hanten at 7:00 PM.\nFOOD: Nakamise and Ameyoko snacks on the walk, booked dinner at Akasaka Shisen Hanten at 7:00 PM.",
    image: "tokyo-on-foot.jpg",
    imageAlt: "Illustrated Tokyo on foot map of the 12 stops from Kaminarimon Gate to Yanaka Ginza",
    stops: [
      {
        time: "Start",
        title: "Ride to Asakusa",
        kind: "train",
        detail: "From the hotel, ride to Asakusa and start at Kaminarimon. The walk runs north through Ueno and ends in Yanaka.",
      },
      {
        time: "1",
        title: "Kaminarimon Gate",
        kind: "sight",
        detail: "The Thunder Gate at the south entrance to Senso-ji. Start the walk here.",
      },
      {
        time: "2",
        title: "Nakamise Street",
        kind: "shop",
        detail: "The shopping street from Kaminarimon to the temple. Snacks and souvenirs on the way in.",
      },
      {
        time: "3",
        title: "Senso-ji Temple",
        kind: "sight",
        detail: "Asakusa's main temple. The grounds sit at the north end of Nakamise.",
      },
      {
        time: "4",
        title: "Asakusa Shrine",
        kind: "sight",
        detail: "The Shinto shrine beside the main hall. This is the one where you clap.",
      },
      {
        time: "5",
        title: "Kappabashi Kitchenware Street",
        kind: "shop",
        detail: "Professional knives and kitchen goods, west of Asakusa on the way toward Ueno.",
      },
      {
        time: "6",
        title: "Ameyoko Shopping Street",
        kind: "shop",
        detail: "Market street under the tracks between Okachimachi and Ueno. Street food along the walk.",
      },
      {
        time: "7",
        title: "Shinobazu Pond",
        kind: "sight",
        detail: "The pond on the south side of Ueno Park. The Benten hall sits on the island.",
      },
      {
        time: "8",
        title: "Ueno Park",
        kind: "sight",
        detail: "Walk the park north from Shinobazu Pond toward the shrine and the museum.",
      },
      {
        time: "9",
        title: "Ueno Toshogu Shrine",
        kind: "sight",
        detail: "The shrine inside Ueno Park, on the path toward the Tokyo National Museum.",
      },
      {
        time: "10",
        title: "Tokyo National Museum",
        kind: "sight",
        detail: "At the north end of Ueno Park. Go in if the galleries fit the afternoon, then continue to Yanaka.",
      },
      {
        time: "11",
        title: "Yanaka Cemetery",
        kind: "sight",
        detail: "The cemetery walk north of Ueno. Tenno-ji is the temple beside it.",
      },
      {
        time: "12",
        title: "Yanaka Ginza",
        kind: "shop",
        detail:
          "The shopping street at the end of this walk. Yanaka Ginza, 3-13-1 Yanaka, Taito City. A traditional shotengai of small independent shops. About 3 minutes on foot from Sendagi Station, Chiyoda Line, Dokan Exit. No fixed opening hours; they vary by shop. https://www.gotokyo.org/en/spot/170/index.html",
      },
      {
        time: "Then west",
        title: "Ride to Nagatacho",
        kind: "train",
        detail: "After Yanaka Ginza, ride to Nagatacho for booked dinner at 7:00 PM. Chen is about 3 minutes from Exit 4. Dinner opens at 17:00, last order 21:00.",
      },
      {
        time: "7:00 PM",
        title: "Akasaka Shisen Hanten (赤坂四川飯店) — booked",
        kind: "food",
        detail:
          "Booked Friday Feb 12 at 7:00 PM. Chen Kenichi’s family restaurant, now run by his son Chen Kentaro. Order Chen’s mapo tofu. Zenkoku Ryokan Kaikan 5F/6F, 2-5-5 Hirakawacho — about 3 minutes from Nagatacho Station Exit 4. Dinner 17:00–22:00, last order 21:00. Closed Mondays, so this Friday works. Standard Multi-Course ¥11,000. Drinks about ¥1,400. Service ¥1,240 (10%). About ¥13,640. 03-3263-9371.",
      },
    ],
  },
  {
    date: "2027-01-29",
    city: "Osaka",
    keyword: "Train",
    title: "Train to Osaka",
    note: "Travel day. After check-in, the short card walk from the hotel, then Shikō next to MAGIC PLANET. The card shops close around 20:00. Shikō stays open until 22:00.",
    summary: "The goal is the Shinkansen to Osaka and hotel check-in. After check-in, the bonus is the short card walk from Pokémon Center OSAKA DX through NastyDog, Toreca no Mori, and MAGIC PLANET, then Shikō next door to ask for The Peace tin. Look for card shops that close around 20:00. Shikō is open until 22:00 this Friday.\nFOOD: Tokyo Station ekiben from Precious Deli Tokyo or Daimaru Tokyo. Check in, then the card walk.",
    planStops: [
      {
        time: "Plan",
        title: "Tokyo to Shin-Osaka Shinkansen Game Plan (10:30 AM Departure)",
        kind: "train",
        detail:
          "Route: Tokyo Metro Subway (Higashi-Shinjuku -> Shinjuku-sanchome -> Tokyo Station). Goal: Leave hotel at 9:00 AM, allow a 15-min tourist buffer, buy an ekiben, and board the Green Car stress-free.",
      },
      {
        time: "09:00 AM",
        title: "Hotel Checkout & Walk to Subway",
        kind: "transit",
        items: [
          "Check out of APA Hotel Higashi-Shinjuku Kabukicho Higashi (ahead of the 10:00 AM rush).",
          "Walk ~2 minutes to Higashi-Shinjuku Station and tap in with your Suica card.",
        ],
      },
      {
        time: "09:08 AM",
        title: "Subway Ride to Tokyo Station (~25 mins total)",
        kind: "train",
        items: [
          "Board the brown Tokyo Metro Fukutoshin Line (bound for Motomachi-Chukagai / Shibuya) for 1 stop (~2 mins) to Shinjuku-sanchome Station.",
          "Follow signs to transfer to the red Tokyo Metro Marunouchi Line (bound for Ikebukuro).",
          "Ride 8 stops (~17 mins) to Tokyo Station.",
        ],
      },
      {
        time: "09:33 AM",
        title: "Arrive at Tokyo Station & Cross to Yaesu Side (15-Min Buffer)",
        kind: "train",
        items: [
          "Tap out of the Marunouchi Line subway gates with your Suica card (you are on the Marunouchi / West side of the station).",
          "Look up and follow the blue signs for Tokaido Shinkansen and Yaesu Exit (East Side).",
          "Walk through the underground free passageway (such as the Northern Free Passage / 北自由通路) across to the Yaesu side (~8–10 mins).",
        ],
      },
      {
        time: "09:45 AM",
        title: "Grab Bento & Drinks (Before Scanning QR Code)",
        kind: "food",
        detail:
          "Once on the Yaesu side (outside the ticket gates), grab your bento and drinks before entering the Shinkansen gates:",
        items: [
          "Precious Deli Tokyo (near Yaesu North Exit, 1F) – great curated ekiben, sandwiches, and drinks right before the gates.",
          "Daimaru Tokyo (B1F Hoppetown Food Hall) – massive gourmet bento selection directly connected to the Yaesu North side (opens at 10:00 AM, so better if you want to wait a few minutes).",
          "Backup option: Scan your Shinkansen QR code first and buy a quick bento inside at PLUSTA Bento or Delica Station in the Shinkansen concourse/platforms.",
        ],
      },
      {
        time: "10:05 AM",
        title: "Enter Blue Shinkansen Gates",
        kind: "train",
        items: [
          "Walk to the Yaesu Central Gate or Yaesu South Gate (look for the blue Tokaido Shinkansen signage).",
          "Scan your SmartEX QR code at a gate marked with the QR symbol (or tap your linked Suica card).",
          "Check the electronic departure board for your Nozomi train number and platform (Platforms 14–19).",
        ],
      },
      {
        time: "10:15 AM",
        title: "Line Up at Green Car Platform",
        kind: "train",
        items: [
          "Head up to your assigned platform (Platforms 14–19).",
          "Walk to the boarding markers for the Green Car (Cars 8, 9, or 10 — look for the green four-leaf clover symbol).",
          "Line up in your car's lane with your bags ready.",
        ],
      },
      {
        time: "10:30 AM",
        title: "Departure!",
        kind: "train",
        items: [
          "Board promptly (doors only stay open ~1–2 minutes).",
          "Settle into your seat and enjoy your bento.",
        ],
      },
    ],
    stops: [
      {
        time: "Day",
        title: "Shinkansen to Shin-Osaka",
        kind: "train",
        detail:
          "Leave Tokyo and ride to Shin-Osaka, then check in at Osaka Teikoku Hotel, 2-8-17 Nishishinsaibashi. Check-in is 15:00. The Osaka stay runs through the night of Feb 2. Checkout is the morning of Feb 3, for the train to Kyoto. The walk below starts from the hotel.",
      },
      {
        time: "After check-in",
        title: "Pokémon Center OSAKA DX",
        kind: "shop",
        detail:
          "Daimaru Shinsaibashi main building 9F, 1-7-1 Shinsaibashisuji. About 3–5 minutes from the hotel. Official hours 10:00–20:00, so take it before close. The café and MINT are on this floor. The same floor is on the Feb 1 afternoon if tonight runs short.",
      },
      {
        time: "Same neighborhood",
        title: "TCG shop by NastyDog",
        kind: "tcg",
        detail:
          "TRN Shinsaibashi 1F, 2-10-32 Nishishinsaibashi. About 4 minutes from the hotel, on the way back from Daimaru. Daily 11:00–20:00.",
      },
      {
        time: "Next door",
        title: "Toreca no Mori (トレカの森)",
        kind: "tcg",
        detail:
          "Preview Building 2F, inside the Grizzly vintage shop, 2-10-24 Nishishinsaibashi. Next to NastyDog. Daily 12:00–20:00. 06-6241-0070.",
      },
      {
        time: "Until 22:00",
        title: "TCG Shop MAGIC PLANET Sennichimae",
        kind: "tcg",
        detail:
          "1-2-3 Namba. About 9 minutes south of the hotel, so it is the far end of this walk. Daily 12:00–22:00. Do it last among the card shops if the train gets in late.",
      },
      {
        time: "Next door",
        title: "Shikō (司光)",
        kind: "shop",
        detail:
          "Tobacco shop at 1-2-1 Namba, Chuo-ku, next door to MAGIC PLANET at 1-2-3. Sennichimae listing: Monday–Saturday 10:00–22:00, Sunday 10:00–21:30. This Friday is 10:00–22:00, so it still fits after check-in and the card walk. Ask for The Peace tin. Listings do not confirm they stock it. Tobacco is cash only. 06-6211-4891.",
      },
    ],
  },
  {
    date: "2027-02-01",
    city: "Osaka",
    keyword: "Pokemon",
    title: "Pokémon Centers",
    note: "Umeda in the morning, including the One Piece Mugiwara Store and the RX-78F00/E Gundam Head on LUCUA South, then Shinsaibashi in the afternoon, jazz in that neighborhood after.",
    summary: "The goal is the Pokémon Centers: OSAKA in Umeda, then OSAKA DX in Shinsaibashi. Bonus stops are the Mugiwara Store, the Gundam Head, Ohatsu Tenjin, and the Shinsaibashi shrines. Look for jazz at bird, Milk, and Bar JAZZ after.\nFOOD: Evening jazz at bird, Milk Bar, and Bar JAZZ. No dinner restaurant is named.",
    stops: [
      {
        time: "Late morning",
        title: "Pokémon Center OSAKA",
        kind: "shop",
        detail:
          "LUCUA SOUTH 13F, 3-1-1 Umeda, Kita-ku. About 5 minutes from JR Osaka Station central exit. Official hours 10:00–20:00 daily — confirm before you go. Start in Umeda, then ride the Midosuji Line south.",
      },
      {
        time: "Same morning",
        title: "One Piece Mugiwara Store (Umeda)",
        kind: "shop",
        detail:
          "Located in the Daimaru Umeda building right at Osaka Station, this is an official, standalone One Piece flagship store packed with exclusives you won't find anywhere else. The store is now on LUCUA SOUTH 13F, 3-1-1 Umeda, the same floor as Pokémon Center OSAKA. Official hours 10:00–20:00, following LUCUA SOUTH.",
      },
      {
        time: "Same morning",
        title: "RX-78F00/E Gundam Head",
        kind: "sight",
        detail:
          "GUNDAM HEAD LAB, LUCUA South 10F, LUCUA Characters World, 3-1-1 Umeda. The Expo 2025 life-size Gundam head, about 2.2 m tall. Opened December 4, 2026, with no closing date. Expected to stay at least through the February 2027 grand opening of THE GUNDAM BASE OSAKA one floor above, on 11F. Hours 10:00–20:00. Same building as the Pokémon Center, three floors down.",
      },
      {
        time: "Same morning",
        title: "Ohatsu Tenjin",
        kind: "sight",
        detail:
          "Tsuyuten Shrine, 2-5-4 Sonezaki. About 5 minutes from JR Osaka, so take it with the Umeda Pokémon Center before you ride south.",
      },
      {
        time: "Afternoon",
        title: "Pokémon Center OSAKA DX",
        kind: "shop",
        detail:
          "Daimaru Shinsaibashi main building 9F, 1-7-1 Shinsaibashisuji, Chuo-ku. Osaka Metro Midosuji Line, Shinsaibashi Station Exit 4, underground passage. Official hours 10:00–20:00 daily. Pokémon Cafe OSAKA is on the same floor. MINT is on that floor too. MINT Games is a short walk west, Big Step B1F, 1-6-14 Nishishinsaibashi.",
      },
      {
        time: "Around the store",
        title: "Shinsaibashi shrines",
        kind: "sight",
        detail: "Ikasuri is on the ride down from Umeda. The other two are a walk from Daimaru.",
        items: [
          "Ikasuri Shrine — 4-1-3 Kyutaromachi, just north of Shinsaibashi, so it is on the way",
          "Nanba Shrine — 4-1-3 Bakurocho, off Midosuji between Shinsaibashi and Nagahoribashi",
          "Samuhara Shrine — 2-5-26 Itachibori, about 15 minutes west",
        ],
      },
      {
        time: "Evening",
        title: "Shinsaibashi and Namba jazz",
        kind: "food",
        detail: "bird, Milk, and Bar JAZZ are open this Monday. Proust takes Monday off.",
        items: [
          "bird/56 — 1-6-18 Namba 3F. Vinyl only, 8-seat counter, open until 2:00",
          "Milk Bar — 1-6-23 Higashishinsaibashi 4F. Daily 19:00–24:00",
          "Bar JAZZ — 1-17-27 Higashishinsaibashi. Closed Wednesday, so Monday works",
          "Closed this Monday — Live Jazz & Bar Proust, 1-19-6 Higashishinsaibashi 1F. Music charge about ¥2,500. Closed Monday",
        ],
      },
    ],
  },
  {
    date: "2027-02-02",
    city: "Osaka",
    keyword: "USJ",
    title: "Universal Studios",
    reserved: ["Universal Studios Japan — ticket booked"],
    note: "Park day. Harry Potter first, then the coasters and Super Nintendo World.",
    summary: "The goal is Universal Studios Japan, starting with Super Nintendo World at rope drop. Bonus stops are The Flying Dinosaur, Harry Potter and the Forbidden Journey, the other coasters, and the shows. Look for Mine-Cart Madness and Mario Kart first, then Forbidden Journey in the midday rush.\nFOOD: Early lunch at Kinopio's Café or Three Broomsticks, then park snacks. After the park, dinner at Yakiniku King Namba HIPS, then Dotonbori.",
    mapImage: "usj-park-map.jpg",
    mapImageAlt: "Universal Studios Japan park map",
    stops: [
      {
        time: "Plan",
        title: "Rope Drop (First ~60–90 min): Super Nintendo World",
        kind: "sight",
        items: [
          "Scan in, immediately grab an Area Timed Entry eTicket (if needed), and ride Mine-Cart Madness first.",
          "Follow with Mario Kart: Koopa's Challenge.",
        ],
      },
      {
        time: "Plan",
        title: "Mid-Morning: The Flying Dinosaur",
        kind: "sight",
        detail: "Head straight out of Nintendo World while wait times are still manageable; use Single Rider if open.",
      },
      {
        time: "Plan",
        title: "Early Lunch (10:45–11:30 AM): Kinopio's Café or Three Broomsticks",
        kind: "food",
        detail: "Eat before the midday rush.",
      },
      {
        time: "Plan",
        title: "Midday to Early Afternoon: Harry Potter and the Forbidden Journey",
        kind: "sight",
        detail:
          "Ride inside the castle during peak crowd hours (Single Rider when available), then take a snack/coffee break.",
      },
      {
        time: "Plan",
        title: "Late Afternoon to Close: Re-ride & Backup",
        kind: "sight",
        detail: "Re-ride your #1 from the morning, or swap in JAWS only if lines are short.",
      },
      {
        time: "All day",
        title: "Universal Studios Japan",
        kind: "sight",
        detail:
          "2-1-33 Sakurajima, Konohana-ku. From Osaka Station, take the JR Loop Line to Nishikujo, then the Yumesaki Line one stop to Universal City. The entrance is a short walk from the station. Super Nintendo World is an area inside the park, not a separate ticket. A Studio Pass gets you into the park. On a busy day you also need an Area Timed Entry from the official app after you are inside, or an Express Pass that includes the area. Park hours change by date, so check the schedule for the booked ticket.",
      },
      {
        time: "Start here",
        title: "Harry Potter and the Forbidden Journey",
        kind: "sight",
        detail:
          "Robotic-arm dark ride through Hogwarts: Dementors, a dragon, and Quidditch. It has a single-rider line. Do this early.",
      },
      {
        time: "Evening",
        title: "Hogsmeade and Hogwarts Castle",
        kind: "sight",
        detail:
          "Snow-capped village, non-alcoholic Butterbeer, and the evening projection on the castle. Flight of the Hippogriff is the small outdoor coaster with the castle view.",
      },
      {
        time: "Wands",
        title: "Hogsmeade wand spots",
        kind: "sight",
        detail: "Interactive wand spots around the village. Each one is a named spell.",
        items: [
          "Cistem Aperio — beside the Hogwarts Express, pops open stacked trunks",
          "Alohomora — stone wall near Hogsmeade Station, unlocks a village door",
          "Incendio — beside that door, flames from a chimney",
          "Arresto Momentum — Dervish and Banges window, freezes a music box",
          "Aguamenti — in front of Dervish and Banges, water pours from a jar",
          "Meteolojinx — behind Honeydukes, makes it snow",
          "Wingardium Leviosa — Spintwitches window, levitates a Quaffle",
          "Ventus — past Hogwarts Castle, wind on the Quidditch flags",
        ],
      },
      {
        time: "Also ride",
        title: "Coasters, Nintendo, and shows",
        kind: "sight",
        detail:
          "The rest of the day, in whatever order the app gives you. Check Jurassic Park – The Ride that morning. It sometimes closes for maintenance.",
        items: [
          "The Flying Dinosaur — face-down flying coaster in Jurassic Park",
          "Mine Cart Madness — Donkey Kong coaster in Super Nintendo World. The cart looks like it jumps a broken rail",
          "Mario Kart: Koopa’s Challenge — Bowser’s Castle. Steer, drift, and throw shells",
          "Hollywood Dream – The Ride — outdoor coaster with onboard music. Backdrop is the same ride in reverse",
          "Jurassic Park – The Ride — river raft, with an 85-foot drop at the end",
          "WaterWorld — jet skis, fire, and a crashing seaplane. A seat between coasters",
          "Universal Cool Japan — rotating 4D and walkthroughs. Check the 2027 lineup for Detective Conan, Resident Evil, and Frieren",
          "Despicable Me: Minion Mayhem — 3D motion simulator, or spend the extra time in Super Nintendo World",
        ],
      },
    ],
    listStops: [
      {
        time: "Notes",
        title: "Best Rides",
        kind: "sight",
        items: [
          "Mine-Cart Madness (Donkey Kong Country): The headliner addition to Super Nintendo World—a fast, bounce-style mine-cart coaster with track-illusion drops and big wait times.",
          "Mario Kart: Koopa's Challenge: An indoor AR-goggle dark ride through Bowser's Castle where you steer, aim shells, and chase scores rather than just sit through a screen ride.",
          "The Flying Dinosaur (Jurassic Park): Easily the most intense coaster in the park, flipping you face-down into a flying position for big drops and inversions.",
          "Hollywood Dream – The Ride (and Backdrop): A smooth, crowd-pleasing coaster with onboard audio selection—and the backwards Backdrop run is a fan favorite (note: scheduled maintenance windows in early 2027 can affect availability, so double-check the app before you go).",
          "Harry Potter and the Forbidden Journey: Still one of the best castle-queue-to-ride pairings anywhere, combining motion-base thrills with practical sets.",
          "JAWS: Worth hitting for pure retro charm and practical fire/boat effects that are harder to find at newer parks.",
        ],
      },
      {
        time: "Notes",
        title: "Best Things to Eat & Drink",
        kind: "food",
        items: [
          "Kinopio's Café (Super Nintendo World): Best for sit-down theming and photo ops; Mario's Bacon Cheeseburger (mushroom-themed bun, pecorino, souvenir pick) is one of the most reliable picks.",
          "Jungle Beat Shakes / DK Crush Sundae: Banana-chocolate treat territory with salty/crunchy contrast—great if you want a souvenir mug without committing to a full meal.",
          "Butterbeer & Three Broomsticks fare (Wizarding World): Classic cold/frozen/hot Butterbeer (try carts deeper toward the castle if the entrance wagon is slammed), plus hearty pub plates when you need a break from walking.",
          "Handheld & Cart Snacks: Look for specialty turkey/chicken legs, seasonal anime/collaboration plates (which rotate often), and hot drinks in winter—USJ's cart food is a big part of pacing a long day.",
        ],
      },
      {
        time: "Notes",
        title: "Quick Planning Notes",
        kind: "note",
        items: [
          "Timed Entry & Express: Super Nintendo World access and peak rides move fast; grab an Area Timed Entry eTicket in the USJ app as soon as you scan in (or bundle via Express Pass if your schedule is tight).",
        ],
      },
      {
        time: "Dinner",
        title: "Yakiniku King Namba HIPS",
        kind: "food",
        detail:
          "After Universal. namBa HIPS 7F, 1-chōme-8-16 Namba, Chuo Ward. About 12–15 min walk west from the Airbnb. https://www.airbnb.com.sg/osaka-japan/stays Open until 11:00 PM. Aim to arrive or book for 8:15 PM or 8:30 PM.",
        items: [
          "King Course (きんぐコース) — ¥4,158 tax included. 100 mins total. Last order at 80 mins.",
          "Water is free. Optional Soft Drink Bar: +¥429.",
          "Tabletop touchscreen tablet, English available, plus express delivery lane.",
          "Order 2–3 plates at a time and avoid leftovers.",
          "Thin beef/wagyu: light sear 10–20 sec per side, keep pink inside.",
          "Pork/chicken/offal: cook all the way through on the outer edges.",
          "Tap Change Grill Net (網交換) on the tablet when the grate chars.",
          "Top cuts to tap first: King Kalbi (きんぐカルビ), 23cm Dragon Harami (ドラゴンハラミ), Garlic Butter Soy Sauce Thick Harami, Seared Sukiyaki Kalbi (炙りすき焼カルビ).",
          "Reset sides: Kimchi, crisp cabbage, or lettuce wraps (sanchu).",
        ],
      },
      {
        time: "10:00 PM",
        title: "Dotonbori, Hozenji, and late bars",
        kind: "sight",
        detail: "Post-dinner wander, about 10:00 PM – 11:00 PM.",
        items: [
          "Dotonbori Canal and Ebisubashi Bridge — right outside Namba HIPS for neon lights.",
          "Hozenji Yokocho — 1 block south of Dotonbori, quiet lantern-lit stone alley.",
          "Optional: Milk Bar, record bar — 1-6-23-4F Higashishinsaibashi. Open until 12:00 AM. ¥1,000 cover. 4 min from Airbnb. https://tabelog.com/en/osaka/A2701/A270201/27103546/",
          "Optional: bird/56 — 1-6-18 Namba. Open until 2:00 AM. 7 min from Airbnb. https://www.tripadvisor.com/Restaurant_Review-g14134988-d9965327-Reviews-Bird_56-Namba_Chuo_Osaka_Osaka_Prefecture_Kinki.html",
        ],
      },
    ],
  },
  {
    date: "2027-01-30",
    city: "Osaka",
    keyword: "Dotonbori",
    title: "Osaka on foot",
    note: "Merged Minami walk from the 8-spot graphic and the 15-spot list. Optional early start: Hinomaru Market at Osaka Gokoku Shrine, 7:00–15:00, then back to Namba. Start at Namba Yasaka Shrine, finish in American Village, then ride north for Fuku no Ne.",
    summary: "The goal is the Osaka on foot walk from Namba Yasaka Shrine to American Village. Hinomaru Market is the optional early bonus, and dinner is Fuku no Ne with Kafka after. Look for Kuromon, Dotonbori, and the Glico sign from Ebisu Bridge.\nFOOD: Kuromon Market, Naruto Taiyaki, Hozenji Yokocho, then dinner at Fuku no Ne Kitashinchi and Kafka after.",
    image: "dotonbori-route.jpg",
    imageAlt: "Dotonbori walking route photos and numbered map of the 15 stops",
    image2: "osaka-on-foot.png",
    imageAlt2: "Illustrated Osaka on foot map of 8 places from Namba Yasaka Shrine to Amerikamura",
    stops: [
      {
        time: "Optional",
        title: "Hinomaru Market",
        kind: "shop",
        detail:
          "Optional Phase 0, not a required stop. Osaka Gokoku Shrine, 1-1-77 Minami-Kagaya, Suminoe-ku. Second-to-last day of the month, so this Saturday. About 40 stalls, 7:00–15:00, free. Antiques, ceramics, vintage tools, kimono. Outside Suminoekoen Station on the Yotsubashi Line, about 15–20 minutes south of Namba. Go early if you want it, then return to Namba by subway before starting the walk. The market stays open until 15:00.",
      },
      {
        time: "1",
        title: "Namba Yasaka Shrine",
        kind: "sight",
        detail:
          "Lion-head stage shrine at 2-9-19 Motomachi, south/southwest of central Namba, about 6 minutes from Namba. Quick stop before heading east into the main corridor. On the 8-spot graphic.",
      },
      {
        time: "2",
        title: "Sennichimae Doguyasuji Shopping Street",
        kind: "shop",
        detail:
          "Covered kitchenware arcade from 1882. Sakai Ichimonji Mitsuhide knives with engraving and flight packing. Cast-iron takoyaki plates, Nambu ironware, copper pans. Osaka Shikki tableware. Design Pocket food replicas. Stainless knives travel easier than high-carbon steel. On both lists.",
      },
      {
        time: "3",
        title: "Kuromon Market",
        kind: "food",
        detail:
          "Osaka's Kitchen, about 150 stalls. Maguroya Kurogin tuna, Kuromon Sanpei uni, crab, and scallops, wagyu, tamagoyaki, fruit, winter pufferfish. Eat at stall seating, not while walking. Keep cameras small. On both lists.",
      },
      {
        time: "4",
        title: "Naruto Taiyaki Hompo",
        kind: "food",
        detail:
          "Sennichimae / Aiaibashi. Single-mold baked taiyaki: azuki, Naruto Kintoki sweet potato, egg-yolk custard. On the 15-spot list.",
      },
      {
        time: "5",
        title: "Sennichimae (Nipponbashi) Street",
        kind: "sight",
        detail:
          "Connects Den Den Town and Namba. Kinryu Ramen, est. 1982, arcades, pachinko, Namba Grand Kagetsu, takoyaki. On the 15-spot list.",
      },
      {
        time: "6",
        title: "Hozenji Temple",
        kind: "sight",
        detail:
          "Founded 1637. Mizukake Fudo survived 1945. Pour water with a ladle, bow, no flash, and do not photograph people praying. On the 15-spot list.",
      },
      {
        time: "7",
        title: "Hozenji Yokocho",
        kind: "food",
        detail: "Stone alleys. Meoto Zenzai, est. 1883, kappo, yakitori, Yakizen modanyaki. No tripods. On both lists.",
      },
      {
        time: "8",
        title: "Ukiyo Koji",
        kind: "sight",
        detail:
          "Narrow lantern alley between Hozenji Yokocho and Dotonbori, next to Dotonbori Imai. Dioramas, lanterns, Issun-boshi shrine. On the 15-spot list.",
      },
      {
        time: "9",
        title: "Dotonbori",
        kind: "sight",
        detail:
          "Canal from 1612. Glico sign, Kani Doraku crab, Kuidaore Taro, Shochikuza, Takoya Dotonbori Kukuru, okonomiyaki, kushikatsu. On both lists.",
      },
      {
        time: "10",
        title: "Ebisu Bashi-Suji Shopping Street",
        kind: "shop",
        detail: "Otora Kamaboko, est. 1876, 551 Horai. Look up for old plasterwork. On the 15-spot list.",
      },
      {
        time: "11",
        title: "Ebisu Bridge",
        kind: "sight",
        detail: "Best Glico sign photo from the eastern railing facing northwest after dark. On both lists.",
      },
      {
        time: "12",
        title: "Tombori River Walk",
        kind: "sight",
        detail: "Canal promenade, opened 2004. Neon reflections and cruise boats. South side is quieter, best in the evening. On the 15-spot list.",
      },
      {
        time: "13",
        title: "Soemoncho",
        kind: "sight",
        detail: "North of the canal. Neon nightlife, yakitori, ramen, izakaya, Acchichi Honpo. Skip street touts. On the 15-spot list.",
      },
      {
        time: "14",
        title: "Shinsaibashi-Suji Shopping Street",
        kind: "shop",
        detail: "Daimaru Shinsaibashi, cosmetics, fashion, tea, lacquerware. Bring a passport for tax-free shopping, and save heavy bags for here. On both lists.",
      },
      {
        time: "15",
        title: "Mido-Suji",
        kind: "sight",
        detail: "44m-wide boulevard, ginkgo trees, 29 sculptures, luxury shops. On the 15-spot list.",
      },
      {
        time: "16",
        title: "American Village (Amerikamura)",
        kind: "sight",
        detail:
          "Triangle Park, Peace on Earth mural, street lamps, vintage shops, Time Bomb Records, Big Step, Kogaryu takoyaki. Afternoons are liveliest. Optional finish if feet are tired. On both lists.",
      },
      {
        time: "Then north",
        title: "Ride to Kitashinchi",
        kind: "train",
        detail:
          "Fuku no Ne is in Kitashinchi, north of Umeda. From Shinsaibashi or Namba, ride the Midosuji Line toward Umeda. Dinner opens at 17:00, food last order 22:00. Saturday is an open night.",
      },
      {
        time: "Dinner",
        title: "Fuku no Ne Kitashinchi Annex (福の根 別館)",
        kind: "food",
        detail:
          "Canon Plaza Building 1F, 1-2-10 Sonezakishinchi, Kita-ku. Order the anago chawanmushi — conger eel, the dish from his Iron Chef win. Dinner only: the official site lists 17:00–23:00, food last order 22:00, drinks 22:30. Tabelog lists a 17:30 open as of April 2026, so confirm when you book. Closed Sunday and holidays, and lunch service has ended. Saturday is an open night. About 3 minutes from JR Tozai Kitashinchi Station, or a short walk from Nishi-Umeda on the Yotsubashi Line. Reserve at 06-6347-4580.",
      },
      {
        time: "After dinner",
        title: "Kafka the Listening & BAR",
        kind: "food",
        detail: "3-3-4 Nakazakinishi 1F. Hi-fi Japanese jazz and vinyl, a short walk north of Umeda from Kitashinchi.",
      },
    ],
  },
  {
    date: "2027-01-31",
    city: "Osaka",
    keyword: "Nipponbashi",
    keyword2: "Castle",
    title: "Den Den Town",
    note: "Optional early start: Koshin-do Early Morning Fair at Shitenno-ji, 7:00–9:00. Osaka Castle is the morning, then Otaroad card shops, the shrines around Namba, jazz toward Tanimachi, and dinner east at Imazato.",
    summary: "The goal is Osaka Castle in the morning, then Den Den Town. Bonus stops are Koshin-do Early Morning Fair, SURUGA-YA Osaka Nipponbashi, Mandarake Grand Chaos, the Namba shrines, and SUB Jazz Cafe. Look for older Sunrise titles, figures, and Yoko Kanno / Seatbelts CDs, then dinner at Ittouya Oimazato.\nFOOD: SUB Jazz Cafe, then dinner at Ittouya Oimazato.",
    stops: [
      {
        time: "Optional",
        title: "Koshin-do Early Morning Fair",
        kind: "shop",
        detail:
          "Optional, not a required stop. Shitenno-ji Koshin-do, 2-15 Horikoshicho, Tennoji-ku, just south of the temple. Every Sunday 7:00–9:00, about 30 antique and pottery dealers. Just south of Nipponbashi and Den Den Town. About 5 minutes from Shitennoji-mae Yuhigaoka on the Tanimachi Line. If you go, ride north to Osaka Castle after 9:00.",
      },
      {
        time: "Morning",
        title: "Ride to Tanimachi 4-chome",
        kind: "train",
        detail:
          "From the hotel in Nishishinsaibashi, or from Shitennoji-mae Yuhigaoka if you did the fair. Ride to Tanimachi 4-chome. The park entrance is about 18 minutes on foot from the station. Enter by Otemon Gate. The card shops come after the castle.",
      },
      {
        time: "Late morning",
        title: "Osaka Castle Park",
        kind: "sight",
        detail:
          "Osaka Castle, Chuo-ku. The park is open all day and free. Walk the moat and stone walls toward the keep.",
      },
      {
        time: "Midday",
        title: "Osaka Castle keep",
        kind: "sight",
        detail:
          "The main tower. Open 9:00–18:00, last entry 17:30. Closed Dec 28–Jan 1, so this Sunday is open. Adult ticket ¥1,200, including the Toyotomi stone wall exhibit.",
      },
      {
        time: "Before the shops",
        title: "Nishinomaru Garden",
        kind: "sight",
        detail:
          "Garden on the west side of the park, with the keep view across the lawn. February hours 9:00–16:30, last entry 16:00. Closed Mondays, so this Sunday is open. Adult ¥300. Then ride south to Namba for the card shops.",
      },
      {
        time: "Afternoon",
        title: "Otaroad card shops",
        kind: "tcg",
        detail:
          "Start at Namba and walk north into Otaroad. Sunday hours are the longer ones. Nin-Nin opens at 11:00. Yellow Submarine closes at 19:00 on Sunday.",
        items: [
          "Furuichi Toreka Park — 2-4-9 Namba-naka, about 100 meters up from Nankai Namba. 10:00–21:00. ¥500 bulk packs",
          "Yellow Submarine Namba — 2-1-3 Namba-naka. Sunday 11:00–19:00",
          "Hareruya Nipponbashi — 2-2-15 Namba-naka, Takasago Building 2F",
          "Hareruya 2 Namba — COCONAMBA 5F, 7-10 Namba-sennichimae",
          "Dragon Star main — 2-5-12 Namba-naka, and the Otaroad store next door at 2-5-10",
          "Champion Collectibles — 1-21-20 Nipponbashi 4F, about 2 minutes from Kintetsu Nipponbashi. 11:00–21:00",
          "Play'z — 3-7-6 Nipponbashi. Weekends 10:00–22:00",
          "Nin-Nin main — 3-8-26 Nipponbashi 1F, and the second store at 1-2-25 Nipponbashi-nishi 2F. Sunday 11:00–20:00",
          "C-Labo — Animate building 5F and 7F, 1-1-3 Nipponbashi-nishi. Weekends 10:00–20:00",
        ],
      },
      {
        time: "After the cards",
        title: "SURUGA-YA Osaka Nipponbashi Main Building",
        kind: "shop",
        detail:
          "Cowboy Bebop merch hunt. 4-11-3 Nipponbashi, Naniwa-ku, in Den Den Town. Multi-floor secondhand anime: pre-owned figures, clear files, and Yoko Kanno / Seatbelts CDs. Daily 10:00–21:00, so this Sunday afternoon works. About 7 minutes from Nankai Namba. 06-6641-2500.",
      },
      {
        time: "Same stretch",
        title: "Mandarake Grand Chaos",
        kind: "shop",
        detail:
          "Cowboy Bebop merch hunt. 4-12-6 Nipponbashi, Naniwa-ku, in Den Den Town. Best Kansai stop for older Sunrise titles, figures, manga and art books, and out-of-print goods. Daily 12:00–20:00, buy-back until 19:30. About 6 minutes from Ebisucho Station. 06-6636-7077.",
      },
      {
        time: "Between shops",
        title: "Namba and Nipponbashi shrines",
        kind: "sight",
        detail: "These ring the card walk. Sumiyoshi is the one that needs a train.",
        items: [
          "Namba Yasaka Shrine — 2-9-19 Motomachi, the lion-head stage, about 6 minutes from Namba",
          "Imamiya Ebisu Shrine — 1-6-10 Ebisunishi, just south of Den Den Town",
          "Ikukunitama Shrine — 13-9 Ikutamacho, about 10 minutes east of Nipponbashi",
          "Yasui Shrine — 1-3-24 Ōsaka, Tennoji, the hill by Shinsekai",
          "Sumiyoshi Taisha — Nankai from Namba, about 15 minutes, then a short walk. 2-9-89 Sumiyoshi",
        ],
      },
      {
        time: "Evening",
        title: "SUB Jazz Cafe",
        kind: "food",
        detail: "2-4-6 Ueshio B1F. Underground jazz kissa near Tanimachi 9-chome, on the east side of this walk by Ikukunitama.",
      },
      {
        time: "Dinner",
        title: "Ittouya Oimazato (一燈屋 大今里店)",
        kind: "food",
        detail:
          "Domestic beef offal yakiniku, with motsu-nabe and chiritori nabe. 1-37-15 Oimazato, Higashinari-ku, in the Imazato Shindo shopping street. About 2 minutes from Imazato Station Exit 7. From Tanimachi 9-chome, two stops east on the Sennichimae Line. Sunday 16:00–23:00, food last order 22:30. No regular closing day. 06-6976-6855.",
      },
    ],
  },
  {
    date: "2027-02-03",
    city: "Kyoto",
    keyword: "Fushimi",
    keyword2: "Kiyomizu",
    title: "Kyoto",
    note: "Wednesday. Check out of Osaka Teikoku Hotel, train to Kyoto, drop bags and lunch, then Fushimi Inari, Higashiyama, and a Gion evening walk. Heian-jingu moved to Friday morning.",
    summary: "The goal is the Kyoto south-to-east spine: Fushimi Inari, then Kiyomizu-dera and the walk through Matsubara, Sannenzaka, Yasaka Pagoda, Ninenzaka, and Yasaka. Bonus is the Gion evening walk via Hanamikoji, with an optional Pontocho loop. Look for the torii path, the wooden stage, and clearing Yasaka before dusk, about 17:25–17:28.\nFOOD: Lunch after dropping bags, then dinner TBD. No restaurant is named.",
    stops: [
      {
        time: "Morning",
        title: "Train from Osaka to Kyoto",
        kind: "train",
        detail:
          "Check out of Osaka Teikoku Hotel, 2-8-17 Nishishinsaibashi, Chuo-ku. The Osaka stay ends this morning. Take the train from Osaka to Kyoto. A departure clock time is not set in this plan.",
      },
      {
        time: "11:30–12:30",
        title: "Drop bags and lunch",
        kind: "rest",
        detail:
          "Drop bags at the Kyoto hotel or in coin lockers, then have lunch. No restaurant is named. No Kyoto hotel is named in this plan.",
      },
      {
        time: "12:30–14:00",
        title: "Fushimi Inari Taisha",
        kind: "sight",
        detail:
          "68 Fukakusa Yabunouchicho, Fushimi-ku. The grounds and the torii path are open 24 hours, and entry is free. JR Inari Station is beside the shrine. Keihan Fushimi-Inari is about 5 minutes east. If arrival is after 13:00, skip the upper climb and go on to Higashiyama.",
      },
      {
        time: "14:00–14:45",
        title: "Transit buffer to Higashiyama",
        kind: "train",
        detail:
          "JR or Keihan from Fushimi, then a walk or taxi into Higashiyama. This buffer keeps Kiyomizu-dera at 14:45.",
      },
      {
        time: "14:45–16:00",
        title: "Kiyomizu-dera",
        kind: "sight",
        detail:
          "1-294 Kiyomizu, Higashiyama-ku. Opens at 06:00 and closes at 18:00 outside the night-viewing dates. Adults ¥500 at the gate. The wooden stage looks over the city. Include Otowa Waterfall and Tainai Meguri if time allows.",
      },
      {
        time: "16:00–17:30",
        title: "Matsubara, Sannenzaka, Yasaka Pagoda, Ninenzaka, and Yasaka Shrine",
        kind: "sight",
        detail:
          "Walk Matsubara Street as a pass-through, then Sannenzaka, a quick photo stop at Yasaka Pagoda, Ninenzaka, and Yasaka Shrine, 625 Gionmachi Kitagawa, Higashiyama-ku, at the east end of Shijo. Aim to clear this walk before dusk. Early-February sunset is about 17:25–17:28. The shrine grounds are open 24 hours, and entry is free. The lanterns are lit at dusk.",
      },
      {
        time: "18:00+",
        title: "Gion evening walk",
        kind: "sight",
        detail:
          "Evening walk in Gion via Hanamikoji Street. Respect geiko and maiko restrictions: do not stop, follow, touch, or photograph them without permission, and stay off private roads. Optional Pontocho Alley loop. Dinner TBD. No restaurant is named. Stay in Kyoto tonight. No hotel is named in this plan.",
      },
    ],
  },
  {
    date: "2027-02-04",
    city: "Kyoto",
    keyword: "Arashiyama",
    keyword2: "Kinkaku",
    title: "Arashiyama",
    note: "Thursday. Morning Arashiyama Bamboo Grove, then Kinkaku-ji, then the Kawaramachi TCG and hobby run. Stay in Kyoto. Late-night ramen after 18:30; verify hours before walking.",
    summary: "The goal is morning Arashiyama Bamboo Grove, then Kinkaku-ji, then the Kawaramachi shops. Bonus is SURUGA-YA Kyoto Teramachi, Treca Capital, CARD MIXX, and magi, with coffee and arcade time after. Look for morning canopy light on the bamboo path, an unrushed Golden Pavilion visit, and magi closer to its 14:00 open.\nFOOD: Konbini chicken katsu on the way to Arashiyama. Nishiki Market is a walk-through with no sit-down meal. Late-night ramen after 18:30; Ichiran or a nearby backup is an example only, and Kyoto branch hours need a check before walking.",
    stops: [
      {
        time: "07:45–08:30",
        title: "Taxi or transit to Arashiyama",
        kind: "train",
        detail:
          "Leave early to beat commuter congestion. Grab a konbini chicken katsu item beforehand for on-the-go fuel. No konbini is named.",
      },
      {
        time: "08:30–09:30",
        title: "Arashiyama Bamboo Grove",
        kind: "nature",
        detail:
          "竹林の小径, Sagatenryuji Susukinobabacho, Ukyo-ku. The path runs about 400 meters from Nonomiya Shrine past the north gate of Tenryu-ji toward Okochi Sanso. This morning window is for peak canopy light and lower crowds before tour groups stack up. JR Saga-Arashiyama is about a 13-minute walk, Randen Arashiyama about 10 minutes, and Hankyu Arashiyama about 21 minutes. The Kyoto City tourism page does not list hours. https://ja.kyoto.travel/tourism/single01.php?category_id=8&tourism_id=2683",
      },
      {
        time: "09:30–10:05",
        title: "Taxi to Kinkaku-ji",
        kind: "train",
        detail: "Cross-town hop north and east from Arashiyama to Kinkaku-ji while traffic is still manageable.",
      },
      {
        time: "10:05–10:55",
        title: "Kinkaku-ji",
        kind: "sight",
        detail:
          "Rokuon-ji, 1 Kinkakuji-cho, Kita-ku. Hours 9:00–17:00, open all year. Hours may change for special exhibitions. General admission ¥500. City buses stop at Kinkakuji-michi. This morning visit is unrushed, with no pressure from the 17:00 close. https://www.shokoku-ji.jp/en/kinkakuji/access/",
      },
      {
        time: "10:55–11:40",
        title: "Taxi or transit to Kawaramachi",
        kind: "train",
        detail: "Head back downtown from Kinkaku-ji with a real cushion before the afternoon hobby run.",
      },
      {
        time: "11:40–12:25",
        title: "Pokémon Center KYOTO",
        kind: "shop",
        detail:
          "Kyoto Economy Center SUINA Muromachi 2F, 78 Higashi-iru Hakoyahokomachi, Muromachi, Shijo-dori. Hankyu Karasuma Exit 26 connects to the building. Subway Shijo Station is the other way in. Official hours Monday–Sunday 10:00–20:00. This Thursday is an open day. Plenty of time to browse without clock-watching. https://shop.pokemon.co.jp/en/shop/pokemoncenter-kyoto/",
      },
      {
        time: "12:25–13:05",
        title: "Nishiki Market walk-through",
        kind: "food",
        detail:
          "Nishikikoji-dori, one block north of Shijo, between Takakura and Teramachi. Quick pass-through for atmosphere. Skip sit-down meals. The market has no closing day as a whole; each shop sets its own hours. The official FAQ notes that many shops close on Wednesday. This day is Thursday. The market asks visitors not to walk and eat. https://www.kyoto-nishiki.or.jp/en/contact/",
      },
      {
        time: "13:05–15:30",
        title: "SURUGA-YA Kyoto Teramachi Store",
        kind: "shop",
        detail:
          "Kawaramachi TCG and hobby run. Cowboy Bebop merch hunt. Teramachi Shopping Arcade, 534-2 Ebisunocho, Shimogyo-ku. Pre-owned figures, books, and retro goods. This Thursday is a weekday, so hours are 12:00–22:00. About 3 minutes from Hankyu Kawaramachi. Nishiki ends between Takakura and Teramachi, so this is the next arcade over. 075-361-5553.",
      },
      {
        time: "13:05–15:30",
        title: "Treca Capital EDION 6F",
        kind: "tcg",
        detail:
          "Kawaramachi TCG and hobby run. EDION Kyoto Kawaramachi 6F, 68 Higashi-iru Shincho, Kawaramachi, Shijo-dori. Hankyu Kyoto-Kawaramachi Exit 2 connects to the store. Weekdays 10:30–21:00. About 80 duel seats, plus new packs, singles, and buyback.",
      },
      {
        time: "13:05–15:30",
        title: "TCG SHOP CARD MIXX KYOTO",
        kind: "tcg",
        detail:
          "Kawaramachi TCG and hobby run. Shinkyogoku-dori, 520-1 Higashigawacho, Nakagyo-ku, just south of Takoyakushi. About 3–4 minutes from Hankyu Kyoto-Kawaramachi Exit 9. The plan uses a 12:00 open. Pokémon and One Piece boxes, singles, and PSA cards.",
      },
      {
        time: "13:05–15:30",
        title: "magi Kawaramachi 5F",
        kind: "tcg",
        detail:
          "Kawaramachi TCG and hobby run. Kawaramachi New Tokyo Building 5F, 391 Yoneya-cho, Kawaramachi-dori, Shijo-agaru. About 1 minute from Hankyu Kyoto-Kawaramachi. Daily 14:00–19:30. This window is closer to that 14:00 open, so do not burn the buffer waiting. Do the other shops first if magi is still closed. Pokémon, Yu-Gi-Oh!, and One Piece. No duel space.",
      },
      {
        time: "15:30–16:30",
        title: "Coffee and arcade buffer",
        kind: "rest",
        detail: "Extra breathing room before evening, and margin if any shop line runs long.",
      },
      {
        time: "18:30+",
        title: "Late-night ramen",
        kind: "food",
        detail:
          "After dark. Verify Kyoto branch hours before walking. Ichiran or a nearby backup is an example only, and this stop is not booked. Official Ichiran pages currently list Kyoto Kawaramachi, 598 Uraderacho, Nakagyo-ku, Monday–Thursday 9:00–22:00 with last order 21:45, and Kyoto Karasuma, Muse 389 2F, daily 10:00–22:00 with last order 21:45. Hours can change. Stay in Kyoto tonight. No hotel is named in this plan. Tomorrow's train to Tokyo leaves from Kyoto Station. https://ichiran.com/shop/kinki/kyoto-kawaramachi/",
      },
    ],
  },
  {
    date: "2027-02-05",
    city: "Tokyo",
    keyword: "Tokyo",
    title: "Back to Tokyo",
    note: "Friday. Breakfast and a short wander in Kyoto. Spillover options, picked by train time: Kodai-ji, Nene no Michi, Ishibe-koji, and Heian-jingu. Then the Nozomi from Kyoto Station to Tokyo. Tokyo stay starts today.",
    summary: "The goal is the Nozomi from Kyoto Station back to Tokyo. Bonus is breakfast, a short wander, and spillover options picked by train time: Kodai-ji, Nene no Michi, Ishibe-koji, and Heian-jingu. Look for a departure that leaves about 2 hours 15 minutes for the ride, then the Tokyo stay starts.\nFOOD: Breakfast in Kyoto. No shop is named, and no dinner is planned.",
    stops: [
      {
        time: "Morning",
        title: "Breakfast and a wander",
        kind: "food",
        detail: "Breakfast in Kyoto, then a short wander before the train. No breakfast shop is named in this plan.",
      },
      {
        time: "Optional",
        title: "Kodai-ji Temple",
        kind: "sight",
        detail:
          "Spillover option. Pick by train time. 526 Shimogawara-cho, Kodaiji, Higashiyama-ku. Hours 9:00–17:00, gates close at 17:30, last entry 17:00. Adults ¥800. https://www.kodaiji.com/e_fee.html",
      },
      {
        time: "Optional",
        title: "Nene no Michi",
        kind: "sight",
        detail: "Spillover option. Pick by train time. Stone lane near Kodai-ji in Higashiyama.",
      },
      {
        time: "Optional",
        title: "Ishibe-koji",
        kind: "sight",
        detail: "Spillover option. Pick by train time. Alley in Higashiyama.",
      },
      {
        time: "Optional",
        title: "Heian-jingu Shrine",
        kind: "sight",
        detail:
          "Spillover option, moved here from Wednesday. Pick by train time. 97 Okazaki Nishitennocho, Sakyo-ku. From November through the end of February the shrine closes at 17:00. The garden reception ends at 16:30. This stop is the shrine grounds.",
      },
      {
        time: "Day",
        title: "Nozomi from Kyoto Station",
        kind: "train",
        detail:
          "Leave Kyoto Station for Tokyo on the Nozomi. JR Central describes the Tokyo–Kyoto Shinkansen as about 130 minutes, and a JR Central travel note gives about 2 hours 15 minutes on the Nozomi. A departure clock time is not set in this plan. The Tokyo stay starts on arrival. https://global.jr-central.co.jp/en/onlinebooking/contents/kyoto/",
      },
    ],
  },
  {
    date: "2027-02-09",
    city: "Tokyo",
    keyword: "Fuji",
    title: "Mount Fuji",
    note: "Winter day trip from Shinjuku. Chureito Pagoda, the Fujiyoshida streets, then Kawaguchiko, Tenku no Torii, Oishi Park, and the Lawson.",
    summary: "The goal is the Mount Fuji day trip from Shinjuku. Bonus stops are Gekkouji 7-Eleven, Honcho Street, Kanadorii Torii, Tenku no Torii, Oishi Park, and the Lawson. Look for the pagoda view in the morning and the Fuji shot from the Lawson pavement.\nFOOD: Lunch at Kawaguchiko Station, optional Gekkouji 7-Eleven, and Lawson Kawaguchiko Ekimae. No dinner restaurant is named.",
    stops: [
      {
        time: "07:30–09:13",
        title: "Shinjuku Station — limited express",
        kind: "train",
        detail:
          "Leave early. Fuji Excursion 3 leaves Shinjuku at 07:30 and reaches Shimoyoshida at 09:13. Sit in cars 1–3; the train splits at Otsuki. Reserved seats only. Shinjuku to Shimoyoshida is ¥4,010 one way. Tickets go on sale at 10:00, one month ahead.",
      },
      {
        time: "09:20–10:40",
        title: "Chureito Pagoda",
        kind: "sight",
        detail:
          "Iconic Fuji viewpoint. Arakurayama Sengen Park, 2-4-1 Asama, Fujiyoshida. About 20 minutes on foot from Shimoyoshida Station, then 398 steps to the observation deck. The park is open 24 hours and entry is free. Go in the morning for the Fuji view.",
      },
      {
        time: "Optional",
        title: "Gekkouji 7-Eleven",
        kind: "shop",
        detail:
          "Optional swap on the way from Chureito Pagoda. 7-Eleven Fujiyoshida Gekkoji, 1-4-12 Midorigaoka, about 2 minutes from Gekkouji Station. Fuji sits behind the store. Open 24 hours.",
      },
      {
        time: "Late morning",
        title: "Honcho Street",
        kind: "sight",
        detail:
          "Retro street with Fuji at the end. About 20 minutes on foot from Chureito Pagoda. Stay on the sidewalk and follow the crossing guards at the Honcho intersection. Stepping into the road for a photo is illegal.",
      },
      {
        time: "Before lunch",
        title: "Kanadorii Torii Gate",
        kind: "sight",
        detail:
          "Torii gate framing Fuji. About 15–20 minutes on foot from Honcho Street. Near 1-10 Kamiyoshida, about 5 minutes from Fujisan Station. The gate stands over the road, so wait for a gap in traffic and stay out of the lane.",
      },
      {
        time: "Lunch",
        title: "Kawaguchiko Station",
        kind: "food",
        detail:
          "Transit hub, lunch, and rest. From Fujisan Station, one stop on the Fujikyu Line. The red sightseeing bus, the Kofu bus for Tenku no Torii, and the Fuji Excursion home all leave from here.",
      },
      {
        time: "Afternoon",
        title: "Tenku no Torii",
        kind: "sight",
        detail:
          "Uphill viewpoint overlooking the lake and Fuji. About a 30-minute hike from Kawaguchi Asama Shrine. Kofu-bound bus from Kawaguchiko Station stop 5 to Kawaguchi-kyokumae, about 10 minutes, ¥350, then a short walk to the shrine. Adult contribution ¥200, cash. The operator publishes no hours. The path above the torii toward Haha no Shirataki has been closed since the June 2026 earthquake.",
      },
      {
        time: "Late afternoon",
        title: "Oishi Park",
        kind: "sight",
        detail:
          "Lakeside view of Fuji. Red Line sightseeing bus from Kawaguchiko Station to the Natural Living Center stop, about 27 minutes. The park is always open and free. No flower season in January or February.",
      },
      {
        time: "Before the train",
        title: "Lawson Kawaguchiko Ekimae",
        kind: "shop",
        detail:
          "The famous Mt. Fuji Lawson. 3495-2 Funatsu, about 2–3 minutes on foot west of Kawaguchiko Station. The Fuji shot is from the pavement across the road. Cross at the signal, and stay behind the low barrier.",
      },
      {
        time: "16:48–18:48",
        title: "Fuji Excursion back to Shinjuku",
        kind: "train",
        detail:
          "Fuji Excursion 44 leaves Kawaguchiko at 16:48 and reaches Shinjuku at 18:48. This Tuesday also has the extra 15:39 train, Fuji Excursion 94, into Shinjuku at 17:45. The last Fuji Excursion leaves Kawaguchiko at 17:41 and reaches Shinjuku at 19:48.",
      },
    ],
  },
  {
    date: "2027-02-10",
    city: "Tokyo",
    keyword: "Setagaya",
    chef: "Kobe",
    title: "Setagaya walk",
    reserved: ["Cantina degli Amici — booked at 7:00 PM"],
    note: "Gotokuji, Shimokitazawa, and Sangenjaya. Dinner is Kobe at Cantina degli Amici, booked at 7:00 PM. Hours are not posted, so confirm before you go.",
    summary: "The goal is the Setagaya walk from Gotokuji through Shimokitazawa. Bonus stops are Sky Carrot and Sangenjaya Sankaku Chitai. Look for Totoro cream puffs, Disk Union, and booked dinner at Cantina degli Amici at 7:00 PM.\nFOOD: Shiro-Hige's cream puffs, lunch at Rojiura Curry SAMURAI, booked dinner at Cantina degli Amici at 7:00 PM.",
    stops: [
      {
        time: "9:00 AM",
        title: "Gotokuji Station",
        kind: "train",
        detail:
          "1-chome-43 Gotokuji, Setagaya City, Tokyo 154-0021. Odakyu Line, about 15 minutes from Shinjuku. See the bronze maneki-neko outside the station, then walk 10–12 minutes south.",
      },
      {
        time: "9:15–10:15 AM",
        title: "Gōtoku-ji Temple",
        kind: "sight",
        detail:
          "2 Chome-24-7 Gotokuji, Setagaya City, Tokyo 154-0021. Grounds are free, 6:00 AM–5:00 PM. The office opens at 8:00 AM for figurines or goshuin. Shofuku-den lucky cats and the pagoda cat carvings.",
      },
      {
        time: "10:30–11:15 AM",
        title: "Shiro-Hige's Cream Puff Factory",
        kind: "food",
        detail:
          "5 Chome-3-1 Daita, Setagaya City, Tokyo 155-0033. Opens 10:30. Closed Tuesdays, so this Wednesday works. Cash or PayPay, no Suica. Totoro cream puffs.",
      },
      {
        time: "11:30 AM–1:00 PM",
        title: "Rojiura Curry SAMURAI Shimokitazawa",
        kind: "food",
        detail:
          "3 Chome-31-14 Kitazawa, Setagaya City, Tokyo 155-0031. Walk-ins. Cash or PayPay. Chicken and 20 vegetables.",
      },
      {
        time: "1:00–3:30 PM",
        title: "Disk Union Shimokitazawa",
        kind: "shop",
        detail:
          "1 Chome-40-6 Kitazawa, Setagaya City, Tokyo 155-0031. Then Shimokita Senrogai.",
      },
      {
        time: "4:00–4:45 PM",
        title: "Sky Carrot",
        kind: "sight",
        detail:
          "Carrot Tower 26F, 4 Chome-1-1 Taishido, Setagaya City, Tokyo 154-0004. Free. Open 9:30 AM–9:00 PM.",
      },
      {
        time: "4:45–6:00 PM",
        title: "Sangenjaya Sankaku Chitai",
        kind: "sight",
        detail:
          "2 Chome-13-9 Sangenjaya, Setagaya City, Tokyo 154-0024. Then booked dinner at Cantina degli Amici at 7:00 PM.",
      },
      {
        time: "7:00 PM",
        title: "Cantina degli Amici Ebisu — booked",
        kind: "food",
        detail:
          "Chef Yohei Yoshida (吉田 洋平). He trained alongside Masahiko Kobe for about twenty years, took over as head chef of Ristorante Massa in 2019, and now leads this wine cantina in the same Ebisu room. Kobayashi Tekko Building 1F, 1-23-22 Ebisu. From JR Ebisu East Exit, walk straight on Ebisu-dori, turn left at the Ebisu 4-chome crossing, and it is on the right. One Yamanote stop from Shibuya. A la carte Italian. The shop page has no hours posted, and the previous restaurant in this room was closed on Wednesday, so confirm this Wednesday night before you go. Book at ristorantemassaclub@gmail.com. Chef's Omakase Prix Fixe ¥10,780. Non-alc about ¥1,500. Service ¥0–¥1,228. About ¥12,280–¥13,508. Booked.",
      },
    ],
  },
  {
    date: "2027-02-08",
    city: "Tokyo",
    keyword: "Yokohama",
    title: "Yokohama",
    note: "Pokémon Center Yokohama first, then Surugaya Yokohama. MINT is on the same 7th floor. magi, Card Box, and Full Comp are across the station on the West Exit side, then Minato Mirai and the waterfront. Toreca Top is closed this Monday.",
    summary: "The goal is Pokémon Center Yokohama, then Surugaya Yokohama. Bonus stops are MINT, magi, Card Box, Full Comp, and the Minato Mirai waterfront. Look for Surugaya one floor below the Center, and skip Toreca Top because it is closed Monday.\nFOOD: Yokohama Chinatown is on the waterfront list. No dinner restaurant is named.",
    stops: [
      {
        time: "First",
        title: "Pokémon Center Yokohama",
        kind: "shop",
        detail:
          "From Tokyo or Shinjuku to Yokohama. Come out the East exit, Minami-East side. Sky Building is a few minutes toward Takashima. Yokohama Sky Building 8F, 2-19-12 Takashima, Nishi-ku. Hours 10:30–20:30. This is the official store. Do this side first: the Center opens at 10:30, and the West Exit card shops open later. You only cross the station once.",
      },
      {
        time: "Next",
        title: "Surugaya Yokohama",
        kind: "shop",
        detail:
          "The used store. Sky Building 7F, 2-19-12 Takashima — one floor below the Center, so take it on the way down. The big used floor: Pokémon, games, and other secondhand goods. Hours follow the building, about 10:30–20:30, so Monday morning works. 045-534-3212.",
      },
      {
        time: "Bonus",
        title: "West Exit singles",
        kind: "note",
        detail:
          "One quick bonus for your route: since you're looking for singles, MINT Yokohama is right on the 7th floor of the Yokohama Sky Building alongside Surugaya (and one floor below Pokémon Center Yokohama on 8F), and there are a few more TCG shops like magi, Card Box, and Full Comp just across the station on the West Exit side if you want to browse singles before heading down toward Minato Mirai and the waterfront.",
      },
      {
        time: "Same floor",
        title: "MINT Yokohama",
        kind: "tcg",
        detail:
          "Right on the 7th floor of the Yokohama Sky Building alongside Surugaya, one floor below Pokémon Center Yokohama on 8F. Curated high-end singles. Hours are not listed here, so confirm before you count on a morning visit.",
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
        title: "magi",
        kind: "tcg",
        detail:
          "Just across the station on the West Exit side, if you want to browse singles before heading down toward Minato Mirai and the waterfront.",
      },
      {
        time: "West Exit",
        title: "Card Box",
        kind: "tcg",
        detail:
          "Just across the station on the West Exit side, if you want to browse singles before heading down toward Minato Mirai and the waterfront.",
      },
      {
        time: "West Exit",
        title: "Full Comp",
        kind: "tcg",
        detail:
          "Just across the station on the West Exit side, if you want to browse singles before heading down toward Minato Mirai and the waterfront.",
      },
      {
        time: "West Exit",
        title: "Card Shop Assist Yokohama",
        kind: "tcg",
        detail:
          "1-5-30 Minamisaiwai B1F, Nishi-ku. West Exit side. Singles, slabs, and oripa.",
      },
      {
        time: "From 12:00",
        title: "Toreca Camp Yokohama",
        kind: "tcg",
        detail:
          "Yokohama ST Building B105, 1-11-15 Kitasaiwai, Nishi-ku. Pokémon specialty. About 3 minutes from JOINUS underground south exit 10, on the northwest side of the station, so it is the stop between Assist and the Okano cluster. 12:00–22:00. Closed Thursday, so this Monday works. 045-577-4810.",
      },
      {
        time: "5–7 min",
        title: "Okano cluster",
        kind: "tcg",
        detail:
          "From the West Exit, about 5–7 minutes to Okano. Keep going the same direction afterward — Hiranumabashi is a few minutes past these shops. Three shops are open today: Traca Park Yokohama Nishiguchi, 1-12-14 Okano 3F (modern singles and sealed, tax-free), Toreca Doraku Yokohama West Exit, 1-13-3 Okano 4F (PSA 10 slabs and playable singles), and Toreca Soul Yokohama, 1-12-18 Okano 1F (vintage and modern, cash only, closed Tuesdays).",
        items: [
          "Closed this Monday — Toreca Top Yokohama, 1-1-20 Okano 2F. Vintage old back, e-Series, and promos. Wed–Sun 13:00–18:30.",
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
    listImage: "yokohama-day-map.jpg",
    listImageAlt: "Numbered map of 12 Yokohama stops from Minato Mirai to Yamate",
    listStops: [
      {
        time: "List",
        title: "Waterfront & Landmarks",
        kind: "note",
      },
      {
        time: "1",
        title: "Minato Mirai 21",
        kind: "sight",
        detail:
          "Harborfront district; Air Cabin ropeway, Kishamichi Promenade, Queen's Square, Pokemon Center, Art Museum, Manyo Club baths.",
      },
      {
        time: "2",
        title: "Yokohama Landmark Tower",
        kind: "sight",
        detail:
          "296.3m tower; Landmark Plaza & Dockyard Garden. (Note: Sky Garden closed from Dec 31, 2025 for renovations; expected 2028+.)",
      },
      {
        time: "3",
        title: "Sail Training Ship Nippon Maru",
        kind: "sight",
        detail: "1930 training ship + Yokohama Port Museum.",
      },
      {
        time: "4",
        title: "Yokohama Cosmo World",
        kind: "sight",
        detail: "Free entry amusement park; Cosmo Clock 21 Ferris wheel, Vanish coaster, Ice World.",
      },
      {
        time: "5",
        title: "Cup Noodles Museum",
        kind: "sight",
        detail: "My CUPNOODLES Factory, Chicken Ramen workshop (reserve ahead), Noodles Bazaar.",
      },
      {
        time: "6",
        title: "Yokohama Red Brick Warehouse",
        kind: "shop",
        detail: "Restored warehouses; shopping, glass-crafting, bills, Red Brick Park.",
      },
      {
        time: "7",
        title: "Osanbashi Pier",
        kind: "sight",
        detail: "Free 24/7 pier; Whale's Back deck, harbor views, Subzero dining.",
      },
      {
        time: "8",
        title: "Yamashita Park",
        kind: "nature",
        detail: "Seaside park; rose gardens, NYK Hikawamaru ship, Sea Bass water bus.",
      },
      {
        time: "9",
        title: "Yokohama Marine Tower",
        kind: "sight",
        detail: "106m tower; 30th-floor views, Media Art Gallery after 6 PM.",
      },
      {
        time: "List",
        title: "Food, Shopping & Historic Streets",
        kind: "note",
      },
      {
        time: "10",
        title: "Yokohama Chinatown",
        kind: "food",
        detail: "600+ shops/restaurants; nikuman, xiao long bao, Kanteibyo Temple.",
      },
      {
        time: "11",
        title: "Yokohama Motomachi Shopping Street",
        kind: "shop",
        detail: "Fashion street; Kitamura, Mihama, Uchiki Pan bakery.",
      },
      {
        time: "12",
        title: "Yamatecho",
        kind: "sight",
        detail: "Former foreign settlement; Western-style houses, Harbor View Park, cafes.",
      },
      {
        time: "List",
        title: "Transit Notes",
        kind: "note",
      },
      {
        time: "From Tokyo",
        title: "From Tokyo",
        kind: "train",
        detail:
          "JR Tokaido Line (Tokyo Stn, ~25m, ¥490), Tokyu Toyoko Line (Shibuya, ~28m, ¥310), JR Ueno-Tokyo Line (Ueno, ~32m, ¥580).",
      },
      {
        time: "Local",
        title: "Local",
        kind: "train",
        detail: "Minatomirai Line, JR Negishi Line, Akai Kutsu Loop Bus (¥220), Suica/PASMO.",
      },
    ],
  },
  {
    date: "2027-02-13",
    city: "Tokyo",
    keyword: "Akasaka",
    keyword2: "Nogi",
    chef: "Sakai",
    title: "Akasaka",
    reserved: ["La Rochelle Sanno — booked at 7:00 PM"],
    note: "Walk from Nogi Shrine and Akasaka Ōji Inari to Hikawa, Harry Potter Exit 3B, Toyokawa Inari, and Hie Shrine, then booked dinner at Sakai at La Rochelle at 7:00 PM.",
    summary: "The goal is the Akasaka walk from Nogi Shrine to Hie Shrine. Bonus is Harry Potter Exit 3B, the café, and Mahou Dokoro. Look for the red torii at Hie, then booked dinner with Sakai at La Rochelle Sanno at 7:00 PM.\nFOOD: Harry Potter Café if you stop, booked dinner at La Rochelle Sanno at 7:00 PM.",
    stops: [
      {
        time: "1",
        title: "Nogi Shrine",
        kind: "sight",
        detail:
          "Quieter residential precinct, founded 1923 and restored after WWII. 8-11-27 Akasaka, about 1 minute from Nogizaka Station Exit 1. Open Monday–Sunday, 6:00–17:00. Phone 03-3478-3001.",
      },
      {
        time: "2",
        title: "Akasaka Ōji Inari Shrine",
        kind: "sight",
        detail:
          "Same precinct block as Nogi Shrine, 8 Chome-11-27 Akasaka. Hours are not confirmed — check the on-site signage.",
      },
      {
        time: "3",
        title: "Akasaka Hikawa Shrine",
        kind: "sight",
        detail:
          "Historic site from 1730, with red-brown architecture and an ancient ginkgo. 6-10-12 Akasaka, on the walk between central Akasaka and Midtown. Gates 6:00–17:30. Office 9:00–17:00. Phone 03-3583-1935.",
      },
      {
        time: "4",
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
        time: "5",
        title: "Toyokawa Inari Betsuin",
        kind: "sight",
        detail:
          "Lantern-lined temple complex in Motoakasaka with hundreds of fox statues, a different feel from Hie Shrine. 1-4-7 Motoakasaka, Minato-ku. About 5 minutes from Akasaka-mitsuke Exit B (Ginza or Marunouchi) or Nagatacho Exit 7. Phone 03-3408-3414.",
      },
      {
        time: "6",
        title: "Hie Shrine",
        kind: "sight",
        detail:
          "Akasaka — striking red torii staircase up the hill. Short walk from Tameike-Sanno / Kokkai-gijomae before dinner at Sakai.",
      },
      {
        time: "7:00 PM",
        title: "La Rochelle Sanno — booked",
        kind: "food",
        detail:
          "Booked Saturday Feb 13 at 7:00 PM. Iron Chef Hiroyuki Sakai. Tokyu Capitol Tower 1F, 2-10-3 Nagatacho — the entrance faces the street, not the hotel lobby. Tameike-Sanno Exit 5 (Ginza or Namboku) or Kokkai-gijidomae Exit 5 (Marunouchi or Chiyoda). Dinner from 18:00, last order 20:00. Closed Monday and Tuesday except national holidays, so this Saturday is an open night. The February calendar is not posted yet. Standard Seasonal Dinner ¥16,500. Drinks about ¥1,800. Service ¥1,830 (10%). About ¥20,130. Reservations open 60 days ahead. Call 03-3500-1031.",
      },
    ],
  },
  {
    date: "2027-02-14",
    city: "Tokyo",
    keyword: "Home",
    title: "Fly home",
    note: "Fly home.",
    summary: "The goal is flying home. There are no bonus stops on this last day. Look for the airport transfer and keep the morning clear.\nFOOD: No planned food stop. Fly home.",
    stops: [],
  },
];

export const daysByDate = Object.fromEntries(days2027.map((day) => [day.date, day]));

export const legs = [
  { city: "Tokyo", start: "2027-01-27", end: "2027-01-28" },
  { city: "Osaka", start: "2027-01-29", end: "2027-02-03" },
  { city: "Kyoto", start: "2027-02-03", end: "2027-02-05" },
  { city: "Tokyo", start: "2027-02-05", end: "2027-02-14" },
];

export function parseTripDate(iso) {
  return new Date(`${iso}T00:00:00Z`);
}

export function formatTripDate(iso, options) {
  return new Intl.DateTimeFormat("en-US", { timeZone: "UTC", ...options }).format(parseTripDate(iso));
}

export function monthCells(year, monthIndex) {
  const firstWeekday = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const leading = firstWeekday;
  const count = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const cells = Array.from({ length: leading }, () => null);
  for (let day = 1; day <= count; day += 1) cells.push(day);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

export function tripMonthCells(year, monthIndex) {
  const cells = monthCells(year, monthIndex);
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const weekHasTripDay = (week) =>
    week.some((day) => day != null && daysByDate[isoDate(year, monthIndex, day)]);

  let start = 0;
  while (start < weeks.length && !weekHasTripDay(weeks[start])) start += 1;

  let end = weeks.length - 1;
  while (end >= start && !weekHasTripDay(weeks[end])) end -= 1;

  if (start > end) return [];
  return weeks.slice(start, end + 1).flat();
}

export function isoDate(year, monthIndex, day) {
  const month = String(monthIndex + 1).padStart(2, "0");
  const date = String(day).padStart(2, "0");
  return `${year}-${month}-${date}`;
}
