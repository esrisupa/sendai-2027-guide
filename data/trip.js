// Sample trip structure — replace with your real dates, hotels, flights & bookings anytime!
window.TRIP_HUB_DATA = {
  "isSampleData": false,
  "tripDates": "Dec 30, 2026 – Jan 9, 2027",
  "travelers": "3 Travelers",
  "hotelsBadge": "6 Stays • 10 Nights",
  "itineraryBadge": "Dec 30 – Jan 8 Updated",
  "bookingsBadge": "Sample Layout",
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
      "title": "Zao Onsen Ski & Snow Monsters",
      "items": [
        {
          "time": "Morning",
          "period": "Morning",
          "title": "Check-out from Kosekiya Bekkan & Drive to Zao",
          "note": "Placeholder — send your Jan 1 schedule anytime to update exact times."
        },
        {
          "time": "Afternoon",
          "period": "Afternoon",
          "title": "Zao Onsen Ski Resort & Check-in at Le Vert Zao",
          "note": "Ropeway to Jizo Summit, Snow Monsters & Zao Sulfur Onsen.",
          "placeId": "zao-onsen-ski"
        }
      ]
    },
    {
      "day": 4,
      "date": "Jan 2, 2027",
      "region": "Zao Onsen",
      "title": "Zao Ski Resort Full Day",
      "items": [
        {
          "time": "All Day",
          "period": "Daytime",
          "title": "Zao Onsen Ski Resort",
          "note": "Full day on the powder slopes & evening sulfur onsen (send Jan 2 details to customize).",
          "placeId": "zao-onsen-ski"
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
          "note": "Stroll S-PAL Sendai, Clis Road shopping arcade & enjoy Sendai Gyutan dinner."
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
          "note": "Browse S-PAL Sendai, PARCO, AER & Clis Road arcade for souvenirs and dinner."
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
          "note": "Enjoy fresh seafood bowls, warm snacks & local produce at Sendai Morning Market."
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
          "note": "Drop off the ORIX rental car in Tokyo, then check in at Ueno."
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
      "title": "Tokyo Free Day (Placeholder)",
      "items": [
        {
          "time": "All Day",
          "period": "Daytime",
          "title": "Tokyo Sightseeing & Shopping",
          "note": "Placeholder for Jan 6 — send your Jan 6 plan anytime to update."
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
          "title": "Hasedera Temple & Kotoku-in Daibutsu",
          "note": "Morning coastal visit to Hasedera's ocean view & the 11.35m Great Buddha.",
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
          "note": "Evening stroll through anime, retro game, electronics & gachapon shops."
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
          "note": "Enjoy lunch and browse Uniqlo Ginza Flagship, Itoya stationery & Ginza Six."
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
          "note": "Board the free Narita Tobu Hotel Airport shuttle bus and check in for the night."
        }
      ]
    },
    {
      "day": 11,
      "date": "Jan 9, 2027",
      "region": "Narita → BKK",
      "title": "Departure Day (Placeholder)",
      "items": [
        {
          "time": "Morning",
          "period": "Morning",
          "title": "Check-out & Shuttle to Narita Airport",
          "note": "Placeholder for Jan 9 — send your return flight time anytime to update."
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
      "notes": [
        "Free complimentary hotel shuttle bus to Narita Airport terminals (~5–10 min)",
        "Relaxed final night right next to the airport before departure"
      ]
    }
  ],
  "flights": [
    {
      "leg": "Outbound Flight",
      "route": "BKK → NRT / HND",
      "airline": "Sample Airline • TG / JL / NH",
      "date": "Dec 2026 (Sample)",
      "depart": "23:55 BKK",
      "arrive": "07:45 TYO (+1)",
      "terminal": "Terminal 1 / 3 • Check-in 3 hrs prior"
    },
    {
      "leg": "Return Flight",
      "route": "NRT / HND → BKK",
      "airline": "Sample Airline • TG / JL / NH",
      "date": "Jan 2027 (Sample)",
      "depart": "11:00 TYO",
      "arrive": "16:00 BKK",
      "terminal": "Terminal 1 / 3 • Tax-free shopping before gate"
    }
  ],
  "bookings": [
    {
      "category": "Rail & Pass",
      "title": "JR East Tohoku Area Pass / Shinkansen",
      "date": "Active Days: Sample",
      "status": "Planned",
      "detail": "Reserve Tohoku Shinkansen (Hayabusa / Yamabiko) seats via Ekinet or JR counter."
    },
    {
      "category": "Local Access",
      "title": "Ginzan Onsen Winter Evening Shuttle",
      "date": "Yamagata Day",
      "status": "Check Rules",
      "detail": "Confirm winter evening entry & shuttle bus reservation rules in advance."
    },
    {
      "category": "Activity",
      "title": "Zao Ski Rentals & Lift IC Pass",
      "date": "Zao Ski Day",
      "status": "On-site",
      "detail": "Buy half-day / full-day IC lift pass and rent gear near Zao Ropeway base."
    }
  ]
};
