// Sample trip structure — replace with your real dates, hotels, flights & bookings anytime!
window.TRIP_HUB_DATA = {
  "isSampleData": true,
  "tripDates": "Dec 2026 – Jan 2027",
  "travelers": "3 Travelers",
  "itinerary": [
    {
      "day": 1,
      "date": "Day 1 • Sample",
      "region": "Nikko",
      "title": "Nikko Heritage & Waterfall",
      "items": [
        {
          "time": "09:00",
          "period": "Morning",
          "title": "Nikko Toshogu Shrine",
          "note": "Start at Five-Story Pagoda & follow the 6-stop winter route (1.5–2 hrs).",
          "placeId": "nikko-toshogu"
        },
        {
          "time": "13:30",
          "period": "Afternoon",
          "title": "Kegon Falls",
          "note": "Upper free deck first, then 100m bedrock elevator to the frozen basin.",
          "placeId": "kegon-falls"
        },
        {
          "time": "17:30",
          "period": "Evening",
          "title": "Transfer & Check-in",
          "note": "Sample evening transfer — update with your real train/hotel schedule."
        }
      ]
    },
    {
      "day": 2,
      "date": "Day 2 • Sample",
      "region": "Yamagata",
      "title": "Zao Ski & Ginzan Twilight",
      "items": [
        {
          "time": "09:00",
          "period": "Morning",
          "title": "Zao Onsen Ski Resort",
          "note": "Ride Zao Ropeway up to Jizo Summit (1,661m) & enjoy powder slopes.",
          "placeId": "zao-onsen-ski"
        },
        {
          "time": "15:30",
          "period": "Evening",
          "title": "Ginzan Onsen",
          "note": "Arrive pre-dusk for gas lamps (~16:30) & warm up at Warashi-yu Footbath.",
          "placeId": "ginzan-onsen"
        }
      ]
    },
    {
      "day": 3,
      "date": "Day 3 • Sample",
      "region": "Sendai",
      "title": "Sendai History Loop",
      "items": [
        {
          "time": "09:30",
          "period": "Morning",
          "title": "Zuihoden Mausoleum",
          "note": "Loople Sendai bus • Cedar stairs, Main Hall, Museum & Kansenden.",
          "placeId": "zuihoden"
        },
        {
          "time": "11:30",
          "period": "Midday",
          "title": "Aoba Castle (Sendai Castle)",
          "note": "Date Masamune statue, Pacific skyline view, VR Museum & Gokoku Shrine.",
          "placeId": "aoba-castle"
        }
      ]
    },
    {
      "day": 4,
      "date": "Day 4 • Sample",
      "region": "Miyagi",
      "title": "Shiroishi Castle & Fox Village",
      "items": [
        {
          "time": "09:30",
          "period": "Morning",
          "title": "Shiroishi Castle",
          "note": "Authentic wooden keep, History Museum & Sumaru Samurai House.",
          "placeId": "shiroishi-castle"
        },
        {
          "time": "13:00",
          "period": "Afternoon",
          "title": "Zao Fox Village",
          "note": "Taxi from Shiroishi • Fluffy winter foxes, Torii deck & holding session.",
          "placeId": "zao-fox-village"
        }
      ]
    },
    {
      "day": 5,
      "date": "Day 5 • Sample",
      "region": "Tokyo & Kamakura",
      "title": "Kamakura Morning & Asakusa",
      "items": [
        {
          "time": "08:30",
          "period": "Morning",
          "title": "Kotoku-in Daibutsu",
          "note": "Enoden to Hase Station • Bright morning light on the Great Buddha.",
          "placeId": "kotoku-in"
        },
        {
          "time": "14:00",
          "period": "Afternoon",
          "title": "Asakusa District",
          "note": "Kaminarimon, Street Food, Senso-ji, Sumida Skytree view & 8F Sky Deck.",
          "placeId": "asakusa"
        }
      ]
    }
  ],
  "hotels": [
    {
      "city": "Sendai",
      "name": "Sample Sendai Station Hotel",
      "dates": "Dec 28 – Dec 31 (3 Nights)",
      "checkIn": "15:00",
      "checkOut": "11:00",
      "addressEn": "1-1-1 Chuo, Aoba-ku, Sendai, Miyagi (Near JR Sendai West Exit)",
      "addressJp": "〒980-0021 宮城県仙台市青葉区中央1-1-1（仙台駅西口）",
      "mapsUrl": "https://maps.google.com/?q=Sendai+Station+Miyagi+Japan",
      "notes": [
        "3-min walk from JR Sendai Shinkansen exit",
        "Luggage storage available before check-in"
      ]
    },
    {
      "city": "Tokyo",
      "name": "Sample Tokyo City Hotel",
      "dates": "Dec 31 – Jan 3 (3 Nights)",
      "checkIn": "15:00",
      "checkOut": "11:00",
      "addressEn": "Asakusa / Ueno Area, Taito-ku, Tokyo",
      "addressJp": "〒111-0032 東京都台東区浅草（サンプル住所）",
      "mapsUrl": "https://maps.google.com/?q=Asakusa+Station+Tokyo+Japan",
      "notes": [
        "Direct subway access to Narita / Haneda airport",
        "Replace this sample with your actual hotel details"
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
