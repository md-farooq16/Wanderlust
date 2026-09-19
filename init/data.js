const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views, direct sandy beach access, and peaceful coastal sunsets.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4500,
    location: "Malibu",
    country: "United States",
    category: "beachfront",
    geometry: {
      type: "Point",
      coordinates: [-118.7798, 34.0259]
    }
  },
  {
    title: "Modern Loft in Downtown Manhattan",
    description:
      "Stay in the heart of New York City in this stylish loft apartment with soaring ceilings, exposed brick walls, and floor-to-ceiling skyline views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 7800,
    location: "New York City",
    country: "United States",
    category: "iconic cities",
    geometry: {
      type: "Point",
      coordinates: [-74.0060, 40.7128]
    }
  },
  {
    title: "Serene Alpine Mountain Retreat",
    description:
      "Unplug and unwind in this peaceful mountain timber lodge. Surrounded by pine forests and snow-capped peaks, it is the ideal sanctuary to recharge.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 6200,
    location: "Aspen",
    country: "United States",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [-106.8175, 39.1911]
    }
  },
  {
    title: "Historic Sunlit Villa in Tuscany",
    description:
      "Experience timeless Italian elegance in this restored 16th-century stone villa surrounded by rolling vineyards and olive groves in Florence.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 9400,
    location: "Florence",
    country: "Italy",
    category: "luxury",
    geometry: {
      type: "Point",
      coordinates: [11.2558, 43.7696]
    }
  },
  {
    title: "Secluded Rainforest Treehouse",
    description:
      "Live among the lush emerald canopy in this handcrafted bamboo treehouse. Enjoy birdsong, open-air rainforest showers, and star-filled night skies.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 3800,
    location: "Portland",
    country: "United States",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [-122.6765, 45.5152]
    }
  },
  {
    title: "Tropical Beachfront Oasis",
    description:
      "Step directly from your private patio onto pristine powdery white sands. Features private dip pool, hammocks, and turquoise waters.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 8900,
    location: "Cancun",
    country: "Mexico",
    category: "beachfront",
    geometry: {
      type: "Point",
      coordinates: [-86.8515, 21.1619]
    }
  },
  {
    title: "Rustic Lakefront Pine Chalet",
    description:
      "Spend tranquil mornings fishing and kayaking on crystal waters. Enjoy cedar hot tubs, stone fireplaces, and stunning alpine sunsets.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4900,
    location: "Lake Tahoe",
    country: "United States",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [-120.0324, 39.0968]
    }
  },
  {
    title: "Sky High Glass Penthouse",
    description:
      "A stunning architectural masterpiece offering 360-degree panoramic skyline views, private infinity plunge pool, and ultra-luxe furnishings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 15500,
    location: "Los Angeles",
    country: "United States",
    category: "luxury",
    geometry: {
      type: "Point",
      coordinates: [-118.2437, 34.0522]
    }
  },
  {
    title: "Snowbound Swiss Alpine Chalet",
    description:
      "Hit premier powder slopes straight from your ski room. Warm up by the double-sided fireplace with artisanal hot cocoa overlooking the Matterhorn.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 12500,
    location: "Zermatt",
    country: "Switzerland",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [7.7491, 45.9765]
    }
  },
  {
    title: "Wilderness Safari Lodge",
    description:
      "Experience untamed Africa in sheer luxury. Watch majestic elephants and giraffes at the watering hole right from your wooden veranda.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 11000,
    location: "Serengeti National Park",
    country: "Tanzania",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [34.8333, -2.3333]
    }
  },
  {
    title: "Gothic Heritage Canal Mansion",
    description:
      "Immerse yourself in history inside this meticulously restored 17th-century canal house with museum-grade interiors along the Prinsengracht.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 6800,
    location: "Amsterdam",
    country: "Netherlands",
    category: "iconic cities",
    geometry: {
      type: "Point",
      coordinates: [4.9041, 52.3676]
    }
  },
  {
    title: "Overwater Turquoise Lagoon Villa",
    description:
      "Perched on stilts above crystalline waters with private glass floor observation deck, sundeck catamaran nets, and direct coral reef access.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 22000,
    location: "Bora Bora",
    country: "French Polynesia",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [-151.7415, -16.5004]
    }
  },
  {
    title: "English Thatched Roof Honey Cottage",
    description:
      "Step into an authentic storybook world in this honey-stone cottage featuring climbing wisteria, roaring log burners, and picturesque country lanes.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 5200,
    location: "Cotswolds",
    country: "United Kingdom",
    category: "rooms",
    geometry: {
      type: "Point",
      coordinates: [-1.8404, 51.8330]
    }
  },
  {
    title: "Classic Victorian Brownstone",
    description:
      "Elegant gas-lit streets meet bespoke contemporary refinement. High ceilings, marble mantels, and a tranquil landscaped ivy courtyard.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1541971875076-8f970d573be6?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 7200,
    location: "Boston",
    country: "United States",
    category: "iconic cities",
    geometry: {
      type: "Point",
      coordinates: [-71.0589, 42.3601]
    }
  },
  {
    title: "Bohemian Bamboo Villa with Jungle Pool",
    description:
      "Surrounded by emerald rice paddies and swaying palms, this open-air sanctuary boasts a tiered lagoon pool and organic vegan breakfast service.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 5800,
    location: "Ubud, Bali",
    country: "Indonesia",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [115.2625, -8.5069]
    }
  },
  {
    title: "Fairytale Medieval Castle in the Highlands",
    description:
      "Live like royalty in a historic stone castle featuring grand banquet halls, ancient armory galleries, turrets, and panoramic loch vistas.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 18500,
    location: "Highlands",
    country: "United Kingdom",
    category: "castles",
    geometry: {
      type: "Point",
      coordinates: [-4.2026, 57.3229]
    }
  },
  {
    title: "Luxury Glamping geodesic Dome Under Stars",
    description:
      "Sleep in cozy thermal linens beneath crystal clear stargazing skylights with heated outdoor hot tub overlooking dramatic red rock canyons.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 3600,
    location: "Sedona",
    country: "United States",
    category: "camping",
    geometry: {
      type: "Point",
      coordinates: [-111.7610, 34.8697]
    }
  },
  {
    title: "Spectacular Cliffside Santorini Suite",
    description:
      "Perched on the rim of the Caldera with an intimate plunge cave pool, dazzling whitewashed arches, and world-renowned Oia sunset vistas.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 13500,
    location: "Santorini",
    country: "Greece",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [25.4615, 36.3932]
    }
  },
  {
    title: "Organic Vineyard Farmstead & Cellar",
    description:
      "Recharge among rolling olive groves and lush biodynamic vineyards. Savor fresh farm-to-table breakfast and evening sunset wine tastings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4200,
    location: "Bordeaux",
    country: "France",
    category: "farms",
    geometry: {
      type: "Point",
      coordinates: [-0.5792, 44.8378]
    }
  },
  {
    title: "Glass Igloo Under Northern Lights",
    description:
      "Watch the ethereal Aurora Borealis dance from your heated panoramic glass igloo, complete with private cedar sauna and husky sledge rides.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1517824806704-9040b037703b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 16800,
    location: "Rovaniemi, Lapland",
    country: "Finland",
    category: "arctic",
    geometry: {
      type: "Point",
      coordinates: [25.7294, 66.5039]
    }
  },
  {
    title: "Majestic French Renaissance Chateau",
    description:
      "A grand 18th-century chateau featuring private rose gardens, antique chandeliers, vaulted ceilings, and tranquil lakeside boat rowing.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 21000,
    location: "Loire Valley",
    country: "France",
    category: "castles",
    geometry: {
      type: "Point",
      coordinates: [0.6848, 47.3941]
    }
  },
  {
    title: "Zen Minimalist Tokyo Penthouse",
    description:
      "Experience serene Japanese hospitality with hinoki wood soaking tubs, shoji screens, and breathtaking views over Shinjuku and Mt. Fuji.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 8600,
    location: "Tokyo",
    country: "Japan",
    category: "iconic cities",
    geometry: {
      type: "Point",
      coordinates: [139.6917, 35.6895]
    }
  },
  {
    title: "Nordic Fjord Cabin with Panoramic Sauna",
    description:
      "Perched right above dramatic fjord waters. Revel in untouched Scandinavian nature, crisp air, crystal fjords, and wood-fired cedar saunas.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 6400,
    location: "Geiranger",
    country: "Norway",
    category: "arctic",
    geometry: {
      type: "Point",
      coordinates: [7.2059, 62.1008]
    }
  },
  {
    title: "Heritage Haveli in the Golden City",
    description:
      "Carved golden sandstone architecture with rich royal Marwari textiles, serene rooftop dining, and enchanting views of Jaisalmer Fort.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4600,
    location: "Jaisalmer, Rajasthan",
    country: "India",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [70.9167, 26.9157]
    }
  },
  {
    title: "Palm Springs Mid-Century Modern Haven",
    description:
      "Iconic retro desert aesthetic with pristine turquoise pool, shaded cabanas, fire pits, and breathtaking views of the San Jacinto Mountains.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 9200,
    location: "Palm Springs",
    country: "United States",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [-116.5453, 33.8303]
    }
  },
  {
    title: "Traditional Kyoto Machiya Townhouse",
    description:
      "A serene traditional wooden townhouse situated along the stone paved paths of Gion. Includes tranquil rock garden and fragrant tatami mats.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 7900,
    location: "Kyoto",
    country: "Japan",
    category: "rooms",
    geometry: {
      type: "Point",
      coordinates: [135.7681, 35.0116]
    }
  },
  {
    title: "Rustic Lavender Country Estate",
    description:
      "Immerse yourself in fragrant purple lavender fields, centuries-old stone fountains, and lazy summer lunches under shady plane trees in Provence.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 8100,
    location: "Provence",
    country: "France",
    category: "farms",
    geometry: {
      type: "Point",
      coordinates: [5.3698, 43.8333]
    }
  },
  {
    title: "Private Desert Bedouin Oasis Camp",
    description:
      "Experience Arabian luxury among undulating crimson sand dunes. Features authentic camel treks, stargazing feasts, and silk tent suites.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 5900,
    location: "Dubai Desert Reserve",
    country: "United Arab Emirates",
    category: "camping",
    geometry: {
      type: "Point",
      coordinates: [55.2708, 25.2048]
    }
  },
  {
    title: "Lakeside Eco Lodge in Banff",
    description:
      "Gaze into glacier-fed turquoise water surrounded by soaring peaks. Spot elk and eagles right from your private wood-paneled balcony.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 6700,
    location: "Banff, Alberta",
    country: "Canada",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [-115.5708, 51.1784]
    }
  },
  {
    title: "Cliffside Sunset Villa in Amalfi",
    description:
      "Suspended over the glittering Mediterranean with scented lemon grove terraces, saltwater pool, and breathtaking vistas of the Amalfi Coast.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 14200,
    location: "Positano",
    country: "Italy",
    category: "luxury",
    geometry: {
      type: "Point",
      coordinates: [14.4840, 40.6281]
    }
  },
  {
    title: "Royal Heritage Courtyard Villa",
    description:
      "Step into timeless grandeur near Mysore Palace. Featuring teakwood pillars, private courtyards, traditional brass baths, and private chef dinners.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 6800,
    location: "Mysuru, Karnataka",
    country: "India",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [76.6552, 12.3052]
    }
  },
  {
    title: "Misty Coffee Estate Treehouse Villa",
    description:
      "Perched amidst lush 40-acre organic coffee and pepper plantations in Coorg. Wake up to drifting mountain mists, birdsong, and fresh estate brews.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 5400,
    location: "Madikeri, Coorg",
    country: "India",
    category: "farms",
    geometry: {
      type: "Point",
      coordinates: [75.7382, 12.4244]
    }
  },
  {
    title: "Rainforest Canopy Eco Treehouse",
    description:
      "Elevated 40 feet above the Western Ghats canopy in Wayanad. Watch wild hornbills, stream cascades, and savor authentic Malabar delicacies.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1448375240586-882707db888b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4900,
    location: "Wayanad, Kerala",
    country: "India",
    category: "camping",
    geometry: {
      type: "Point",
      coordinates: [76.1320, 11.6854]
    }
  },
  {
    title: "Modern Skyline Penthouse with Private Terrace",
    description:
      "Experience Bangalore's vibrant tech hub in style with floor-to-ceiling glass, high-speed fiber WiFi, Italian marble interiors, and sunset skyline views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 7200,
    location: "Indiranagar, Bengaluru",
    country: "India",
    category: "iconic cities",
    geometry: {
      type: "Point",
      coordinates: [77.5946, 12.9716]
    }
  },
  {
    title: "Colonial Tea Planter's Heritage Bungalow",
    description:
      "A preserved 19th-century British stone bungalow amidst rolling Nilgiri blue hills. Features roaring fireplaces, antique brass beds, and private garden walks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 6100,
    location: "Ooty, Nilgiris",
    country: "India",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [76.6950, 11.4102]
    }
  },
  {
    title: "Sunset Portuguese Beachfront Villa",
    description:
      "Walk directly onto the golden sands of Candolim. This restored Portuguese colonial home features high tiled ceilings, shaded verandahs, and private plunge pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 9500,
    location: "Candolim, Goa",
    country: "India",
    category: "beachfront",
    geometry: {
      type: "Point",
      coordinates: [73.7663, 15.5173]
    }
  },
  {
    title: "Palolem Coconut Grove Luxury Eco Cottage",
    description:
      "Tucked under swaying coconut palms steps away from Palolem's turquoise waters. Features outdoor rain showers, hammock decks, and vibrant beach shacks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4200,
    location: "Palolem, Goa",
    country: "India",
    category: "beachfront",
    geometry: {
      type: "Point",
      coordinates: [74.0231, 15.0100]
    }
  },
  {
    title: "Royal Lake Pichola Haveli Suite",
    description:
      "Wake up to shimmering panoramic views of the Lake Palace and Aravalli mountains. Jharokha stone balconies, peacock courtyards, and sunset boat rides.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1599661046289-e31897846e41?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 11500,
    location: "Udaipur, Rajasthan",
    country: "India",
    category: "castles",
    geometry: {
      type: "Point",
      coordinates: [73.6833, 24.5854]
    }
  },
  {
    title: "Himalayan Snow Geodesic Glass Dome",
    description:
      "Sleep beneath constellations with 360-degree views of snow-draped Rohtang peaks. Heated geodesic dome with Nordic woodstove and cedar hot tub.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1517824806704-9040b037703b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 7800,
    location: "Old Manali, Himachal Pradesh",
    country: "India",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [77.1892, 32.2396]
    }
  },
  {
    title: "Marine Drive Skyline Luxury Suite",
    description:
      "Gaze over the Queen's Necklace and Arabian Sea from this high-floor designer suite in South Mumbai. Walk to Art Deco cafes, heritage theaters, and fine dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 13000,
    location: "Marine Drive, Mumbai",
    country: "India",
    category: "luxury",
    geometry: {
      type: "Point",
      coordinates: [72.8258, 18.9438]
    }
  },
  {
    title: "Ganges Cliffside Yoga Eco Sanctuary",
    description:
      "Perched on emerald cliffs overlooking the holy Ganges in Rishikesh. Daily sunrise meditation, Ayurvedic garden meals, and private beach for peaceful contemplation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1545205597-3d9d02c29597?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4600,
    location: "Rishikesh, Uttarakhand",
    country: "India",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [78.3242, 30.1318]
    }
  },
  {
    title: "Misty Mountain Tea Plantation Cottage",
    description:
      "Wake up inside a sea of manicured emerald tea gardens in Munnar. Pure mountain air, private fireplace, and guided afternoon tea tasting sessions.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 5200,
    location: "Munnar, Kerala",
    country: "India",
    category: "farms",
    geometry: {
      type: "Point",
      coordinates: [77.0595, 10.0889]
    }
  },
  {
    title: "Alleppey Backwaters Grand Houseboat",
    description:
      "Float along shimmering coconut lagoons in a traditional teakwood Kettuvallam. Includes dedicated captain, private chef serving fresh Karimeen, and upper sundeck.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 8900,
    location: "Alappuzha, Kerala",
    country: "India",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [76.3388, 9.4981]
    }
  },
  {
    title: "French Quarter Colonial Pastel Villa",
    description:
      "Stroll quiet cobblestone streets lined with bougainvillea in White Town, Pondicherry. High timber arched doors, sunny courtyard, and yellow colonial facades.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4800,
    location: "Pondicherry",
    country: "India",
    category: "rooms",
    geometry: {
      type: "Point",
      coordinates: [79.8344, 11.9341]
    }
  },
  {
    title: "Nubra Valley High-Altitude Luxury Yurt",
    description:
      "Surrounded by dramatic purple Himalayan ranges and double-humped camel dunes in Ladakh. Luxurious heated wool tents, organic dining, and jaw-dropping Milky Way stargazing.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 6400,
    location: "Nubra Valley, Ladakh",
    country: "India",
    category: "camping",
    geometry: {
      type: "Point",
      coordinates: [77.5673, 34.6863]
    }
  },
  {
    title: "Havelock Island Azure Coral Villa",
    description:
      "Direct footpaths to Radhanagar Beach's turquoise lagoon. Private plunge pool, outdoor open-sky showers, and scuba diving right off your doorstep.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 10500,
    location: "Havelock Island, Andaman",
    country: "India",
    category: "beachfront",
    geometry: {
      type: "Point",
      coordinates: [92.9800, 11.9800]
    }
  },
  {
    title: "The Royal Rajputana Amber Fort Palace",
    description:
      "Live like Jaipur royalty in this restored palace wing. Intricate mirror thikri work, lush marble fountains, arched verandas, and classical sitar evenings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1477587458883-47145ed94245?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 12800,
    location: "Jaipur, Rajasthan",
    country: "India",
    category: "castles",
    geometry: {
      type: "Point",
      coordinates: [75.8185, 26.9239]
    }
  },
  {
    title: "Darjeeling Kanchenjunga View Estate",
    description:
      "Look out onto the world's third highest peak while sipping world-famous Darjeeling Muscatel tea. Victorian teak library, wood-burning hearth, and mist-kissed pines.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 5800,
    location: "Darjeeling, West Bengal",
    country: "India",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [88.2627, 27.0360]
    }
  },
  {
    title: "Eiffel Tower View Haussmannian Loft",
    description:
      "Watch the Iron Lady sparkle from your private wrought-iron balcony. Herringbone parquet floors, marble fireplaces, and bespoke Parisian design.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 15500,
    location: "Paris",
    country: "France",
    category: "iconic cities",
    geometry: {
      type: "Point",
      coordinates: [2.2945, 48.8584]
    }
  },
  {
    title: "Oia Cliffside Caldera Infinity Pool Cave",
    description:
      "Carved directly into volcanic white cliffs overlooking Santorini's deep blue caldera. Private infinity plunge pool, cave jacuzzi, and unobstructed sunset panoramas.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 17200,
    location: "Oia, Santorini",
    country: "Greece",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [25.3753, 36.4618]
    }
  },
  {
    title: "Gion Bamboo Machiya Ryokan",
    description:
      "Immerse yourself in authentic Kyoto hospitality in this 120-year-old preserved wooden machiya. Tatami mat rooms, Hinoki cedar soaking tub, and zen moss garden.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 9200,
    location: "Gion, Kyoto",
    country: "Japan",
    category: "rooms",
    geometry: {
      type: "Point",
      coordinates: [135.7766, 35.0037]
    }
  },
  {
    title: "Ubud Sacred River Bamboo Eco Treehouse",
    description:
      "An architectural masterpiece constructed entirely of blonde bamboo nestled above the Ayung River. Natural swimming pond, open-air bedroom, and hanging net daybeds.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 7600,
    location: "Ubud, Bali",
    country: "Indonesia",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [115.2632, -8.5069]
    }
  },
  {
    title: "Aurora Borealis Glass Thermal Igloo",
    description:
      "Watch emerald northern lights dance across arctic skies from the comfort of your heated glass dome. Includes huskies sled excursion and traditional wood sauna.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 13500,
    location: "Tromsø",
    country: "Norway",
    category: "arctic",
    geometry: {
      type: "Point",
      coordinates: [18.9553, 69.6492]
    }
  },
  {
    title: "Blue Lagoon Geothermal Lava Villa",
    description:
      "Private geothermal hot spring oasis surrounded by mossy Icelandic volcanic lava fields. Floor-to-ceiling glass, radiant heated slate floors, and celestial night skies.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 11800,
    location: "Grindavík, Reykjanes",
    country: "Iceland",
    category: "arctic",
    geometry: {
      type: "Point",
      coordinates: [-22.4495, 63.8804]
    }
  },
  {
    title: "Overwater Coral Lagoon Villa",
    description:
      "Step directly from your private sun deck into crystal turquoise lagoon waters teeming with manta rays. Glass floor viewing panels and overwater catamaran hammocks.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 24500,
    location: "Bora Bora",
    country: "French Polynesia",
    category: "amazing pools",
    geometry: {
      type: "Point",
      coordinates: [-151.7415, -16.5004]
    }
  },
  {
    title: "Wailea Oceanfront Sunset Estate",
    description:
      "Hawaiian luxury at its finest with seamless indoor-outdoor pocket doors opening to whale watching decks, infinity edge pool, and golden sand beaches.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 18900,
    location: "Maui, Hawaii",
    country: "United States",
    category: "beachfront",
    geometry: {
      type: "Point",
      coordinates: [-156.4449, 20.6899]
    }
  },
  {
    title: "Palm Jumeirah Floating Royal Villa",
    description:
      "Unrivaled Arabian Gulf glamour with a private white sand beach, temperature-regulated infinity pool, rooftop cocktail lounge, and direct private yacht berth.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 26000,
    location: "Palm Jumeirah, Dubai",
    country: "United Arab Emirates",
    category: "luxury",
    geometry: {
      type: "Point",
      coordinates: [55.1328, 25.1124]
    }
  },
  {
    title: "Sian Ka'an Bohemian Jungle Sanctuary",
    description:
      "Immerse yourself in biosphere nature where Mayan jungle meets Caribbean turquoise reef. Solar-powered eco villa with rooftop stargazing nets and private cenote.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 8400,
    location: "Tulum, Quintana Roo",
    country: "Mexico",
    category: "trending",
    geometry: {
      type: "Point",
      coordinates: [-87.4654, 20.2114]
    }
  },
  {
    title: "Lake Wakatipu Alpine Panorama Lodge",
    description:
      "Perched high above Lake Wakatipu with jaw-dropping views of The Remarkables mountain range. Outdoor sunken cedar hot tub, stone hearth, and heli-ski access.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 11200,
    location: "Queenstown",
    country: "New Zealand",
    category: "mountains",
    geometry: {
      type: "Point",
      coordinates: [168.6626, -45.0312]
    }
  },
  {
    title: "Bavarian Fairy Tale Alpine Schloss",
    description:
      "Live inside a genuine 18th-century Bavarian mountain castle nestled beneath towering Alps and pine forests. Vaulted stone ceilings, grand hall, and antique library.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 16500,
    location: "Füssen, Bavaria",
    country: "Germany",
    category: "castles",
    geometry: {
      type: "Point",
      coordinates: [10.7498, 47.5576]
    }
  },
  {
    title: "Clifton Beach Architectural Masterpiece",
    description:
      "Direct Atlantic oceanfront with private elevator to Clifton's pristine white sands. Heated infinity pool, cantilevered sunset terrace, and 12-person cinema room.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 21000,
    location: "Clifton, Cape Town",
    country: "South Africa",
    category: "luxury",
    geometry: {
      type: "Point",
      coordinates: [18.3773, -33.9388]
    }
  },
  {
    title: "Lanna Rice Field Teak Pavilion",
    description:
      "Relax in open-air teak pavilions overlooking emerald tiered rice terraces. Authentic Northern Thai organic farm-to-table cuisine, herbal plunge bath, and quiet beauty.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 4300,
    location: "Mae Rim, Chiang Mai",
    country: "Thailand",
    category: "farms",
    geometry: {
      type: "Point",
      coordinates: [98.9853, 18.7883]
    }
  },
  {
    title: "Colosseum View Imperial Penthouse",
    description:
      "Drink Prosecco on your private rooftop terrace overlooking Rome's ancient amphitheater. Frescoed ceilings, curated Roman antiques, and Michelin dining steps away.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 13800,
    location: "Monti, Rome",
    country: "Italy",
    category: "iconic cities",
    geometry: {
      type: "Point",
      coordinates: [12.4922, 41.8902]
    }
  },
  {
    title: "Patagonia Glacier View Geodesic Dome",
    description:
      "Positioned directly opposite the granite spires of Torres del Paine. Geodesic eco domes designed to withstand Patagonian winds while offering warm down-feather luxury.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 9800,
    location: "Torres del Paine",
    country: "Chile",
    category: "camping",
    geometry: {
      type: "Point",
      coordinates: [-72.9348, -51.2532]
    }
  },
  {
    title: "Napa Valley Vineyard Estate & Private Spa",
    description:
      "Private Cabernet vineyard estate with Olympic-length lap pool, outdoor wood pizza oven, private wine tasting cellar, and panoramic views of Mayacamas mountains.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    },
    price: 16800,
    location: "St. Helena, Napa Valley",
    country: "United States",
    category: "farms",
    geometry: {
      type: "Point",
      coordinates: [-122.4683, 38.5052]
    }
  }
];

module.exports = { data: sampleListings };