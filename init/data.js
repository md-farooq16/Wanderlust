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
  }
];

module.exports = { data: sampleListings };