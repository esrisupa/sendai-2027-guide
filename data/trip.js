// Sample trip structure — replace with your real dates, hotels, flights & bookings anytime!
window.TRIP_HUB_DATA = {
  "isSampleData": false,
  "tripDates": "Dec 29, 2026 – Jan 9, 2027",
  "travelers": "3 Travelers",
  "hotelsBadge": "6 Stays • 10 Nights",
  "itineraryBadge": "All 11 Days Live ✓",
  "bookingsBadge": "Flights • Car • Ski • SOS",
  "documents": {
    "narita-shuttle": {
      "id": "narita-shuttle",
      "title": "Narita Tobu Airport Shuttle",
      "subtitle": "Timetable & Terminal 1 / 2 Bus Stop Map",
      "image": "docs/narita_tobu_shuttle.jpg",
      "pdf": "docs/narita_tobu_shuttle.pdf"
    },
    "zao-ski-pass": {
      "id": "zao-ski-pass",
      "title": "Zao Freizeitskischule Pass",
      "subtitle": "Please show this to our instructors",
      "image": "docs/zao_ski_lesson_pass.jpg"
    }
  },
  "itinerary": [
    {
      "day": 1,
      "date": "Dec 30, 2026",
      "region": "Nikko",
      "title": "Arrival, Car Pickup & Nikko Toshogu",
      "items": [
        {
          "time": "07:00",
          "period": "Morning",
          "title": "Land at Narita International Airport",
          "note": "Clear immigration, pick up luggage, and head toward the rental car shuttle/counter."
        },
        {
          "time": "08:30",
          "period": "Morning",
          "title": "Pick Up Rental Car — ORIX Rent-A-Car",
          "note": "Narita International Airport Rental Site • Confirm winter/studless tires & ETC card."
        },
        {
          "time": "10:00",
          "period": "Morning",
          "title": "Drive to Nikko",
          "note": "Depart Narita for Nikko via expressway (~2.5–3 hrs with a quick rest stop)."
        },
        {
          "time": "13:00",
          "period": "Afternoon",
          "title": "Nikko Toshogu Shrine",
          "note": "Explore the UNESCO World Heritage shrine (note: winter last entry is 15:30).",
          "placeId": "nikko-toshogu"
        },
        {
          "time": "15:30",
          "period": "Afternoon",
          "title": "Shinkyo Bridge Photo Stop",
          "note": "Stop by Nikko's iconic vermilion sacred bridge for photos before heading to the hotel."
        },
        {
          "time": "16:00",
          "period": "Afternoon",
          "title": "Check-in at Nikko Station Hotel II",
          "note": "Check in, park the car, and take a short break before evening shopping."
        },
        {
          "time": "Evening",
          "period": "Evening",
          "title": "Lion d'Or Nikko Store",
          "note": "Stroll around the local supermarket for snacks, drinks, breakfast & winter essentials."
        }
      ]
    },
    {
      "day": 2,
      "date": "Dec 31, 2026 • NYE",
      "region": "Nikko → Ginzan",
      "title": "Kegon Falls & Ginzan Onsen NYE",
      "items": [
        {
          "time": "08:00",
          "period": "Morning",
          "title": "Check-out & Drive to Kegon Falls",
          "note": "Check out from Nikko Station Hotel II and head up Irohazaka Road to Oku-Nikko."
        },
        {
          "time": "09:00",
          "period": "Morning",
          "title": "Kegon Falls",
          "note": "Upper View Deck & 100m bedrock elevator down to the frozen waterfall basin.",
          "placeId": "kegon-falls"
        },
        {
          "time": "10:00",
          "period": "Morning",
          "title": "Drive to Ginzan Onsen",
          "note": "Long scenic winter highway drive north into Yamagata Prefecture."
        },
        {
          "time": "Midday",
          "period": "Afternoon",
          "title": "Lunch at Highway Service Area (SA/PA)",
          "note": "Take a relaxed lunch and warm drink break at a Tohoku Expressway Service Area."
        },
        {
          "time": "15:00",
          "period": "Afternoon",
          "title": "Check-in at Kosekiya Bekkan",
          "note": "Park at the designated guest lot/shuttle, check in & settle into your ryokan."
        },
        {
          "time": "16:00+",
          "period": "Evening",
          "title": "Ginzan Onsen Photo Walk & NYE",
          "note": "Stroll gas-lit Taisho street (~16:30 lights on), Warashi-yu Footbath & Shirogane Bridge.",
          "placeId": "ginzan-onsen"
        }
      ]
    },
    {
      "day": 3,
      "date": "Jan 1, 2027",
      "region": "Ginzan → Zao",
      "title": "Drive to Zao & Afternoon Ski",
      "items": [
        {
          "time": "09:30",
          "period": "Morning",
          "title": "Check-out & Prepare to Depart",
          "note": "Check out from Kosekiya Bekkan in Ginzan Onsen and shuttle back to the car."
        },
        {
          "time": "10:00",
          "period": "Morning",
          "title": "Drive to Zao Onsen Ski Resort",
          "note": "Scenic winter drive south to Mt. Zao (~1.5–2 hrs; stop for a quick lunch along the way)."
        },
        {
          "time": "13:00",
          "period": "Afternoon",
          "title": "Pick Up Ski Gear (Salomon Zao) & Exchange Lift Pass",
          "note": "Pick up pre-booked ski & wear sets at Salomon Station Zao (Central Station) and redeem your WAmazing 2-Day Lift Pass at a Zao ticket counter."
        },
        {
          "time": "14:30",
          "period": "Afternoon",
          "title": "Start Skiing at Zao Onsen Ski Resort",
          "note": "Warm up on the wide gentle slopes (note: upper lifts close around 15:30–16:00).",
          "placeId": "zao-onsen-ski"
        },
        {
          "time": "17:00",
          "period": "Evening",
          "title": "Check-in at Le Vert Zao",
          "note": "Park at the hotel, check in, and relax with dinner & Zao sulfur hot springs."
        }
      ]
    },
    {
      "day": 4,
      "date": "Jan 2, 2027",
      "region": "Zao & Yamagata",
      "title": "Kira's Ski Day & Yamagata Town",
      "items": [
        {
          "time": "09:45",
          "period": "Morning",
          "title": "Drop Off Kira — Meet Ski Instructor",
          "note": "Nakamori Slope, in front of Chuo Ropeway Station (No. 3) • Lessons: 09:50–11:50 & 13:30–15:30 (afternoon meet 13:25; lunch 11:50–13:25 supervised at resort).",
          "placeId": "zao-onsen-ski",
          "docId": "zao-ski-pass",
          "docLabel": "Show to Instructor →",
          "mapsUrl": "https://maps.app.goo.gl/YqPNCid22PoBFUes7",
          "mapsLabel": "Meeting Point ↗"
        },
        {
          "time": "10:00",
          "period": "Morning",
          "title": "Explore Yamagata City",
          "note": "Separate and drive down to Yamagata from 10:00 onward while Kira skis."
        },
        {
          "time": "15:30",
          "period": "Afternoon",
          "title": "Pick Up Kira (Strict 15:30 Cutoff!)",
          "note": "Must arrive by 15:30 sharp to pick up Kira and avoid late-pickup penalty fees."
        },
        {
          "time": "By 17:00",
          "period": "Evening",
          "title": "Return Ski Gear to Salomon Station Zao",
          "note": "Return all rented skis, boots, poles & ski wear to Salomon Station Zao (Central Station) before 17:00."
        },
        {
          "time": "Evening",
          "period": "Evening",
          "title": "Dinner at Le Vert Zao",
          "note": "Enjoy dinner at the hotel at your reserved dining time & unwind in the onsen."
        }
      ]
    },
    {
      "day": 5,
      "date": "Jan 3, 2027",
      "region": "Zao → Sendai",
      "title": "Zuihoden, Aoba Castle & Sendai Station",
      "items": [
        {
          "time": "09:00",
          "period": "Morning",
          "title": "Check-out & Drive to Sendai",
          "note": "Check out from Le Vert Zao and drive east to Sendai (~1.5 hrs)."
        },
        {
          "time": "11:00",
          "period": "Morning",
          "title": "Zuihoden Mausoleum",
          "note": "Explore Date Masamune's Momoyama forest mausoleum, Cedar Stairs & Museum.",
          "placeId": "zuihoden"
        },
        {
          "time": "13:00",
          "period": "Afternoon",
          "title": "Lunch & Aoba Castle (Sendai Castle)",
          "note": "Enjoy lunch, then visit Date Masamune Statue, VR Museum & Gokoku Shrine.",
          "placeId": "aoba-castle"
        },
        {
          "time": "15:00",
          "period": "Afternoon",
          "title": "Check-in at Hotel Keihan Sendai",
          "note": "Park the car, check in, and take a short rest at the hotel."
        },
        {
          "time": "Evening",
          "period": "Evening",
          "title": "Explore Around Sendai Station",
          "note": "Stroll S-PAL Sendai, Clis Road shopping arcade, Mont-bell Sendai & enjoy Sendai Gyutan dinner.",
          "placeId": "sendai-station"
        }
      ]
    },
    {
      "day": 6,
      "date": "Jan 4, 2027",
      "region": "Sendai → Miyagi",
      "title": "Zao Fox Village & Shiroishi Castle",
      "items": [
        {
          "time": "08:00",
          "period": "Morning",
          "title": "Drive to Zao Fox Village",
          "note": "Depart Sendai and head south toward Shiroishi's Mt. Zao foothills (~1 hr)."
        },
        {
          "time": "09:00",
          "period": "Morning",
          "title": "Zao Fox Village",
          "note": "Walk the snowy fox forest, Inari Torii feeding deck & fox holding session.",
          "placeId": "zao-fox-village"
        },
        {
          "time": "11:00",
          "period": "Midday",
          "title": "Drive to Shiroishi & Lunch",
          "note": "Head down to Shiroishi town (~20–25 min) and enjoy lunch (try local Shiroishi Umen!)."
        },
        {
          "time": "13:00",
          "period": "Afternoon",
          "title": "Shiroishi Castle",
          "note": "Explore the Wooden Main Keep, History Museum & Sumaru Samurai House.",
          "placeId": "shiroishi-castle"
        },
        {
          "time": "15:00",
          "period": "Afternoon",
          "title": "Drive Back to Sendai",
          "note": "Return north to Sendai (~50–60 min) and park near the hotel."
        },
        {
          "time": "16:00",
          "period": "Evening",
          "title": "Shopping & Stroll Around Sendai Station",
          "note": "Browse S-PAL Sendai, PARCO, AER, Mont-bell & Clis Road arcade for souvenirs and dinner.",
          "placeId": "sendai-station"
        }
      ]
    },
    {
      "day": 7,
      "date": "Jan 5, 2027",
      "region": "Sendai → Tokyo",
      "title": "Asaichi Market, Drive to Tokyo & Asakusa",
      "items": [
        {
          "time": "07:00",
          "period": "Morning",
          "title": "Breakfast at Sendai Asaichi Market",
          "note": "Enjoy fresh seafood bowls, warm snacks & local produce at Sendai Morning Market (3-min walk from Hotel Keihan).",
          "placeId": "sendai-station"
        },
        {
          "time": "09:00",
          "period": "Morning",
          "title": "Check-out & Drive to Tokyo",
          "note": "Check out from Hotel Keihan Sendai and drive south to Tokyo (~4.5–5 hrs via expressway)."
        },
        {
          "time": "15:00",
          "period": "Afternoon",
          "title": "Return Rental Car & Check-in at Tosei Hotel Cocone Ueno",
          "note": "Drop off ORIX rental car at Akihabara Station Rental Site (booking valid until 20:00), then check in at Ueno."
        },
        {
          "time": "16:00",
          "period": "Evening",
          "title": "Asakusa District & Tokyo Skytree",
          "note": "Evening stroll at illuminated Kaminarimon, Senso-ji, Sumida River & Tokyo Skytree.",
          "placeId": "asakusa"
        }
      ]
    },
    {
      "day": 8,
      "date": "Jan 6, 2027",
      "region": "Tokyo",
      "title": "Cat Street, Shibuya & Shinjuku",
      "items": [
        {
          "time": "10:00–12:30",
          "period": "Morning",
          "title": "Cat Street (Harajuku – Shibuya)",
          "note": "Stroll the trendy pedestrian backstreet for photos, indie boutiques & cozy cafés.",
          "placeId": "cat-street"
        },
        {
          "time": "12:30–16:30",
          "period": "Afternoon",
          "title": "Shibuya Shopping & Stroll",
          "note": "Continue south into Shibuya for lunch, Shibuya Crossing, Scramble Square & Loft.",
          "placeId": "shibuya"
        },
        {
          "time": "16:30+",
          "period": "Evening",
          "title": "Shinjuku Evening Shopping & Dinner",
          "note": "Explore Shinjuku shops & dinner spots (note: most shops close around 21:00–22:00).",
          "placeId": "shinjuku"
        },
        {
          "time": "Night",
          "period": "Night",
          "title": "Return to Tosei Hotel Cocone Ueno",
          "note": "Hop back on the JR Yamanote Line to Ueno once shopping wraps up."
        }
      ]
    },
    {
      "day": 9,
      "date": "Jan 7, 2027",
      "region": "Kamakura → Tokyo",
      "title": "Kamakura Heritage & Akihabara",
      "items": [
        {
          "time": "06:30",
          "period": "Morning",
          "title": "Depart Tokyo for Kamakura",
          "note": "Early morning train from Ueno toward Kamakura & Enoden Line to Hase Station."
        },
        {
          "time": "08:30",
          "period": "Morning",
          "title": "Hasedera Temple",
          "note": "Morning coastal visit to Kannon Hall, Miharashi Ocean View Deck & Benten Cave.",
          "placeId": "hasedera"
        },
        {
          "time": "10:00",
          "period": "Morning",
          "title": "Kotoku-in Great Buddha (Daibutsu)",
          "note": "7-min walk from Hasedera to the iconic 11.35m open-air bronze Great Buddha.",
          "placeId": "kotoku-in"
        },
        {
          "time": "11:00",
          "period": "Morning",
          "title": "Take Enoden to Kamakura Station",
          "note": "Short nostalgic Enoden ride from Hase Station back to Kamakura Station."
        },
        {
          "time": "11:20",
          "period": "Midday",
          "title": "Komachi-dori Street & Lunch",
          "note": "Stroll lively Komachi Street for lunch, shirasu rice bowls & Kamakura snacks."
        },
        {
          "time": "13:30",
          "period": "Afternoon",
          "title": "Tsurugaoka Hachimangu",
          "note": "Walk up to Kamakura's grand Shinto shrine, Genpei Ponds & Hongu Sanctuary.",
          "placeId": "tsurugaoka-hachimangu"
        },
        {
          "time": "15:00",
          "period": "Afternoon",
          "title": "Return to Ueno",
          "note": "Catch the JR train from Kamakura back to Ueno (~1 hr) and drop bags at the hotel."
        },
        {
          "time": "17:00",
          "period": "Evening",
          "title": "Akihabara Electric Town",
          "note": "Evening stroll through anime, retro game, electronics & gachapon shops.",
          "placeId": "akihabara"
        }
      ]
    },
    {
      "day": 10,
      "date": "Jan 8, 2027",
      "region": "Ueno → Ginza → Narita",
      "title": "Takeya Ueno, Ginza & Narita Transfer",
      "items": [
        {
          "time": "08:30",
          "period": "Morning",
          "title": "Check-out, Store Luggage & Walk to Takeya",
          "note": "Check out from Tosei Hotel Cocone Ueno, leave bags at reception, and walk to Takeya (Purple Building)."
        },
        {
          "time": "09:00",
          "period": "Morning",
          "title": "Shopping at Takeya Ueno",
          "note": "Tax-free shopping for snacks, matcha, cosmetics & souvenirs (bring passport!)."
        },
        {
          "time": "11:00",
          "period": "Morning",
          "title": "Drop Purchases at Hotel & Head to Ginza",
          "note": "Return briefly to pack shopping bags, then take the subway down to Ginza."
        },
        {
          "time": "12:00",
          "period": "Afternoon",
          "title": "Lunch & Shopping in Ginza",
          "note": "Enjoy lunch and browse Uniqlo Ginza Flagship, Itoya stationery & Ginza Six.",
          "placeId": "ginza"
        },
        {
          "time": "16:00",
          "period": "Afternoon",
          "title": "Pick Up Luggage & Depart for Narita Airport",
          "note": "Collect luggage at Tosei Hotel Cocone Ueno and take Keisei Skyliner to Narita."
        },
        {
          "time": "18:30",
          "period": "Evening",
          "title": "Arrive at Narita & Shuttle to Hotel",
          "note": "Board the free Narita Tobu Hotel Airport shuttle bus — T1 1F Stop #16 or T2 1F Stop #25 (no T3 service; go via T2).",
          "docId": "narita-shuttle",
          "docLabel": "Shuttle Timetable & Map →"
        }
      ]
    },
    {
      "day": 11,
      "date": "Jan 9, 2027",
      "region": "Narita → BKK",
      "title": "Return Flights (NRT → SGN → BKK)",
      "items": [
        {
          "time": "05:15",
          "period": "Morning",
          "title": "Check-out & Board 05:30 Shuttle to Narita T1",
          "note": "Check out early and take the 05:30 free hotel shuttle from the entrance (~10–15 min to T1, arrives ~05:45; backup bus 06:00).",
          "docId": "narita-shuttle",
          "docLabel": "Shuttle Timetable & Map →"
        },
        {
          "time": "06:00",
          "period": "Morning",
          "title": "Arrive at Narita Terminal 1 (North Wing)",
          "note": "Arrive 3.5 hrs before departure for Vietnam Airlines VN307 check-in, security & breakfast."
        },
        {
          "time": "09:30",
          "period": "Morning",
          "title": "Depart Narita on VN307",
          "note": "Fly NRT (T1 North Wing) → Ho Chi Minh City (SGN T2, arrives 14:05) • 3h layover."
        },
        {
          "time": "17:05",
          "period": "Evening",
          "title": "Depart Ho Chi Minh City on VN607",
          "note": "Fly SGN → Bangkok (BKK), arriving home at 18:30."
        }
      ]
    }
  ],
  "hotels": [
    {
      "city": "Nikko",
      "name": "Nikko Station Hotel II",
      "dates": "Dec 30 – Dec 31 (1 Night)",
      "checkIn": "15:00",
      "checkOut": "10:00",
      "addressEn": "17-4 Matsubaracho, Nikko, Tochigi 321-1406",
      "addressJp": "〒321-1406 栃木県日光市松原町17-4（日光ステーションホテルII番館）",
      "mapsUrl": "https://maps.google.com/?q=Nikko+Station+Hotel+II+17-4+Matsubaracho+Nikko",
      "notes": [
        "Right near Tobu-Nikko & JR Nikko Stations",
        "Easy morning bus access to Nikko Toshogu & Kegon Falls"
      ]
    },
    {
      "city": "Ginzan Onsen",
      "name": "Kosekiya Bekkan",
      "dates": "Dec 31 – Jan 1 (1 Night • NYE)",
      "checkIn": "15:00",
      "checkOut": "10:00",
      "addressEn": "417 Ginzan Shinhata, Obanazawa, Yamagata 999-4333",
      "addressJp": "〒999-4333 山形県尾花沢市大字銀山新畑417（古勢起屋別館）",
      "mapsUrl": "https://maps.google.com/?q=Kosekiya+Bekkan+Ginzan+Onsen+Yamagata",
      "notes": [
        "Historic wooden ryokan right on Ginzan's gas-lit main street",
        "Overnight guests enjoy evening gas lamps without day-trip crowds"
      ]
    },
    {
      "city": "Zao Onsen",
      "name": "Le Vert Zao",
      "dates": "Jan 1 – Jan 3 (2 Nights)",
      "checkIn": "15:00",
      "checkOut": "10:00",
      "addressEn": "878-5 Zaoonsen, Yamagata-shi, Yamagata 990-2301",
      "addressJp": "〒990-2301 山形県山形市蔵王温泉878-5（ル・ベール蔵王）",
      "mapsUrl": "https://maps.google.com/?q=Le+Vert+Zao+878-5+Zaoonsen+Yamagata",
      "notes": [
        "Convenient base for Zao Onsen Ski Resort & Zao Ropeway",
        "Check dinner arrival cutoff if staying on a half-board plan"
      ]
    },
    {
      "city": "Sendai",
      "name": "Hotel Keihan Sendai",
      "dates": "Jan 3 – Jan 5 (2 Nights)",
      "checkIn": "15:00",
      "checkOut": "11:00",
      "addressEn": "3-3-5 Chuo, Aoba-ku, Sendai, Miyagi 980-0021",
      "addressJp": "〒980-0021 宮城県仙台市青葉区中央3-3-5（ホテル京阪 仙台）",
      "mapsUrl": "https://maps.google.com/?q=Hotel+Keihan+Sendai+3-3-5+Chuo+Aoba-ku",
      "notes": [
        "Short walk from JR Sendai Station West Exit & Loople Sendai bus",
        "Great central base for Zuihoden, Aoba Castle, Shiroishi & Fox Village"
      ]
    },
    {
      "city": "Tokyo (Ueno)",
      "name": "Tosei Hotel Cocone Ueno",
      "dates": "Jan 5 – Jan 8 (3 Nights)",
      "checkIn": "15:00",
      "checkOut": "10:00",
      "addressEn": "2-18-5 Higashiueno, Taito-ku, Tokyo 110-0015",
      "addressJp": "〒110-0015 東京都台東区東上野2-18-5（トーセイホテル ココネ上野）",
      "mapsUrl": "https://maps.google.com/?q=Tosei+Hotel+Cocone+Ueno+2-18-5+Higashiueno",
      "notes": [
        "~1–2 min walk from JR Ueno Station Hirokoji Exit & subway lines",
        "Easy Ginza Line hop to Asakusa & Keisei Skyliner access to Narita"
      ]
    },
    {
      "city": "Narita Airport",
      "name": "Narita Tobu Hotel Airport",
      "dates": "Jan 8 – Jan 9 (1 Night)",
      "checkIn": "15:00",
      "checkOut": "11:00",
      "addressEn": "320-1 Tokko, Narita-shi, Chiba 286-0106",
      "addressJp": "〒286-0106 千葉県成田市取香320-1（成田東武ホテルエアポート）",
      "mapsUrl": "https://maps.google.com/?q=Narita+Tobu+Hotel+Airport+320-1+Tokko+Narita",
      "docId": "narita-shuttle",
      "shuttle": {
        "title": "Free Airport Shuttle Bus",
        "toHotel": [
          "Terminal 1: Bus stop #16 on the 1st floor (1F)",
          "Terminal 2: Bus stop #25 on the 1st floor (1F)",
          "Terminal 3: No shuttle bus — take the terminal shuttle or walk to Terminal 2."
        ],
        "toAirport": [
          "Board at the Hotel entrance (early morning: 05:00, 05:30, 06:00, 06:30)",
          "Terminal 1: ~10–15 min • Terminal 2: ~3–5 min",
          "Terminal 3: No shuttle bus — take the terminal shuttle or walk from Terminal 2."
        ]
      },
      "notes": [
        "Relaxed final night right next to Narita Airport before morning departure",
        "After 14:00, hotel buses drop off at the airport arrival floor only"
      ]
    }
  ],
  "flights": [
    {
      "leg": "Outbound 1 • VN618",
      "route": "BKK → HAN (T2)",
      "airline": "Vietnam Airlines • VN618",
      "date": "Dec 29, 2026",
      "depart": "19:00 BKK",
      "arrive": "20:55 HAN",
      "terminal": "Bangkok Suvarnabhumi (Main Terminal, Check-in Row L) → Hanoi Terminal 2 (Intl) • 3h 25m layover"
    },
    {
      "leg": "Outbound 2 • VN310",
      "route": "HAN (T2) → NRT (T1)",
      "airline": "Vietnam Airlines • VN310",
      "date": "Dec 30, 2026",
      "depart": "00:20 HAN",
      "arrive": "07:00 NRT",
      "terminal": "Hanoi Terminal 2 (Intl) → Tokyo Narita Terminal 1 (North Wing) • Head to ORIX Rent-A-Car at 08:30"
    },
    {
      "leg": "Return 1 • VN307",
      "route": "NRT (T1) → SGN (T2)",
      "airline": "Vietnam Airlines • VN307",
      "date": "Jan 9, 2027",
      "depart": "09:30 NRT",
      "arrive": "14:05 SGN",
      "terminal": "Tokyo Narita Terminal 1 (North Wing) → Ho Chi Minh Terminal 2 (Intl) • 3h 00m layover",
      "docId": "narita-shuttle",
      "docLabel": "Hotel Shuttle Timetable →"
    },
    {
      "leg": "Return 2 • VN607",
      "route": "SGN (T2) → BKK",
      "airline": "Vietnam Airlines • VN607",
      "date": "Jan 9, 2027",
      "depart": "17:05 SGN",
      "arrive": "18:30 BKK",
      "terminal": "Ho Chi Minh Terminal 2 (Intl) → Bangkok Suvarnabhumi (Main Terminal)"
    }
  ],
  "bookings": [
    {
      "category": "Car Rental",
      "tab": "Car Rental",
      "title": "ORIX Rent-A-Car (Narita → Akihabara)",
      "date": "Dec 30, 2026 (08:30) – Jan 5, 2027 (20:00)",
      "status": "Ref: W8066845",
      "detail": "RB CLASS Nonsmoking • Studless Snow Tire (RV & Minivan) • 3 Adults",
      "specs": [
        { "label": "Reservation No.", "value": "W8066845" },
        { "label": "Booked On", "value": "2026-10-06 20:30:27" },
        { "label": "Pick-up", "value": "Narita International Airport Rental Site (Dec 30, 08:30)" },
        { "label": "Drop-off", "value": "Akihabara Station Rental Site (Jan 5, by 20:00)" },
        { "label": "Vehicle Class", "value": "RB CLASS • Nonsmoking • Studless Snow Tire (RV & Minivan)" },
        { "label": "Passengers", "value": "3 Adults, 0 Children (No child seats)" },
        { "label": "ETC Card", "value": "Yes (Included)" },
        { "label": "Coverage", "value": "CDW (Joined) • RAP Assistance Pack (Joined)" }
      ],
      "links": [
        { "label": "Pick-up Map (Narita) ↗", "url": "https://maps.google.com/?q=ORIX+Rent-A-Car+Narita+International+Airport" },
        { "label": "Drop-off Map (Akihabara) ↗", "url": "https://maps.google.com/?q=ORIX+Rent-A-Car+Akihabara+Station+Tokyo" }
      ]
    },
    {
      "category": "Ski Lesson",
      "tab": "Ski & Activities",
      "title": "Zao Freizeitskischule — Kira's Ski Lesson",
      "date": "Jan 2, 2027 • 09:50–11:50 & 13:30–15:30",
      "status": "Booked",
      "detail": "Meeting Time: 09:45 AM (Morning) / 1:25 PM (Afternoon) • Meeting Place: Nakamori Slope, in front of Chuo Ropeway Station (No. 3) • Lunch break 11:50–13:25 (supervised at resort).",
      "mapsUrl": "https://maps.app.goo.gl/YqPNCid22PoBFUes7",
      "mapsLabel": "Open Meeting Point ↗",
      "docId": "zao-ski-pass",
      "docLabel": "Show to Instructor"
    },
    {
      "category": "Ski Rental",
      "tab": "Ski & Activities",
      "title": "Salomon Station Zao — Ski & Wear Rental",
      "date": "Jan 1 – Jan 2, 2027 • Central Station",
      "status": "Booked",
      "detail": "Pre-booked ski & wear rental for Guest 1 (keep Booking Ref in Email / Phone Notes).",
      "specs": [
        { "label": "Confirmed Total", "value": "¥18,525 (Ski Set ¥13,100 + Wear Set ¥8,000, discounted)" },
        { "label": "Pickup", "value": "Jan 1, 2027 • Central Station (Salomon Station Zao)" },
        { "label": "Return", "value": "Jan 2, 2027 (by 17:00) • Central Station" },
        { "label": "Ski Set (Adult, Regular)", "value": "Skis: 145 cm • Boots: 27/27.5 cm • Poles: fitted in store" },
        { "label": "Wear Set (Adult)", "value": "Jacket: S • Pants: S" }
      ],
      "mapsUrl": "https://maps.google.com/?q=Salomon+Station+Zao+Central+Station+Yamagata",
      "mapsLabel": "Open Rental Shop Map ↗"
    },
    {
      "category": "Ski Lift Pass",
      "tab": "Ski & Activities",
      "title": "Zao Onsen 2-Day Ski Lift Pass (WAmazing Snow)",
      "date": "Jan 1 – Jan 2, 2027 • 2-Day Pass",
      "status": "Booked",
      "detail": "Pre-booked via WAmazing Snow. Open My Orders while logged in to present your voucher at the exchange counter.",
      "specs": [
        { "label": "Ticket Type", "value": "2-Day Ski Lift Pass (Qty: 1)" },
        { "label": "Valid Dates", "value": "Jan 1 – Jan 2, 2027" },
        { "label": "Redemption", "value": "Redeemable at multiple ticket counters across Zao Onsen Ski Resort (e.g., Chuo / Sanroku / Base stations)" }
      ],
      "links": [
        { "label": "Open WAmazing My Orders ↗", "url": "https://www.wamazing.com/snow/me/orders" }
      ]
    },
    {
      "category": "Insurance & SOS",
      "tab": "Insurance & SOS",
      "title": "MSIG Worldwide Plus (EASY 2) — Emergency Guide",
      "date": "Coverage: Dec 29, 2026 – Jan 9, 2027",
      "status": "24h Assist",
      "detail": "Quick emergency contacts, claim steps & key coverage limits. Keep Policy No. & individual certificates in Phone Notes / LINE Album.",
      "callLinks": [
        { "label": "📞 MSIG Assist 24h: +66 2 039 5704", "tel": "+6620395704", "primary": true },
        { "label": "🚑 Ambulance / Fire: 119", "tel": "119" },
        { "label": "🚓 Police: 110", "tel": "110" }
      ],
      "stepsTitle": "What to Do in an Emergency",
      "steps": [
        "Severe / Medical Emergency: Call 119 first, then call MSIG Assist immediately. Give your name + policy number and request a hospital guarantee of payment.",
        "Minor Illness: Use the MorDee app for a 15-min teleconsultation (1 per trip; prescribed medicine up to ฿5,000/trip). Install MorDee & select MSIG before departure.",
        "Lost / Stolen Items: Report to local police and obtain an official police report.",
        "Baggage / Flight Delay: Request an official written certificate from the airline.",
        "Always Keep: Receipts, medical certificates, boarding passes & photos of any damage."
      ],
      "specsTitle": "Key Coverage Limits (THB)",
      "specs": [
        { "label": "Medical Expenses", "value": "Up to ฿3,000,000* (Follow-up in Thailand max ฿150,000 / 21 days)" },
        { "label": "Emergency Evacuation", "value": "Up to ฿3,000,000 (Pre-existing condition: ฿150,000)" },
        { "label": "Repatriation of Remains", "value": "Up to ฿2,000,000 (Pre-existing condition: ฿100,000)" },
        { "label": "Accidental Death / Disability", "value": "Up to ฿4,000,000*" },
        { "label": "Personal Liability", "value": "Up to ฿3,000,000" },
        { "label": "Trip Cancellation / Curtailment", "value": "Up to ฿300,000 (separate limit each)" },
        { "label": "Flight Delay", "value": "Up to ฿25,000 (฿5,000 per 6 hrs; cancel w/o replacement: ฿5,000)" },
        { "label": "Baggage Delay", "value": "Up to ฿25,000 (฿5,000 per 6 hrs)" },
        { "label": "Missed Connection", "value": "Up to ฿10,000 (฿2,000 per 6 hrs)" },
        { "label": "Baggage / Personal Property", "value": "Up to ฿40,000 (฿5,000 per item/pair; ฿1,000 deductible)" },
        { "label": "Laptop", "value": "Up to ฿25,000 (฿2,000 deductible)" },
        { "label": "Personal Money", "value": "Up to ฿4,000 (฿1,000 deductible)" },
        { "label": "Travel Documents (Passport)", "value": "Up to ฿20,000" },
        { "label": "Rental Car Excess", "value": "Up to ฿20,000" }
      ],
      "footnote": "* Figures marked with * apply to Insured #1; check individual certificates for age-based limits. Summary only — refer to official MSIG policy terms."
    }
  ]
};
