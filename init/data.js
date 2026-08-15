const sampleListings = [
  {
    title: "Luxury Oceanfront Villa",
    description: "Experience ultimate luxury in this stunning oceanfront villa featuring infinity pools, private beach access, and panoramic ocean views. Perfect for a premium getaway with world-class amenities.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80"
    ],
    price: 12500,
    location: "Malibu",
    country: "United States",
    geometry: { type: "Point", coordinates: [-118.7798, 34.0259] }
  },
  {
    title: "Modern Architectural Masterpiece",
    description: "Stunning contemporary penthouse with floor-to-ceiling windows, designer furniture, and a private rooftop terrace overlooking the city skyline.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80"
    ],
    price: 8500,
    location: "Manhattan",
    country: "United States",
    geometry: { type: "Point", coordinates: [-74.0060, 40.7128] }
  },
  {
    title: "Alpine Luxury Chalet",
    description: "Exclusive ski-in/ski-out chalet with heated floors, stone fireplace, and outdoor hot tub. Enjoy breathtaking mountain views and premium ski facilities.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&q=80",
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80"
    ],
    price: 15000,
    location: "Aspen",
    country: "United States",
    geometry: { type: "Point", coordinates: [-106.8175, 39.1911] }
  },
  {
    title: "Tuscan Vineyard Estate",
    description: "Historic villa surrounded by private vineyards and olive groves. Features antique furnishings, a private pool, and wine cellar.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1533104816931-20fa691ff6ca?w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1513584686575-16741c72724d?w=800&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80"
    ],
    price: 18000,
    location: "Tuscany",
    country: "Italy",
    geometry: { type: "Point", coordinates: [11.2558, 43.7696] }
  },
  {
    title: "Rainforest Canopy Treehouse",
    description: "Elevated luxury treehouse with glass walls, offering immersive rainforest views. Features suspended walkways and outdoor shower.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?w=800&q=80",
      "https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?w=800&q=80",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80"
    ],
    price: 6500,
    location: "Portland",
    country: "United States",
    geometry: { type: "Point", coordinates: [-122.6765, 45.5152] }
  },
  {
    title: "Cancún Beachfront Penthouse",
    description: "Ultra-modern penthouse with direct beach access, private infinity pool, and 360-degree ocean views. Fully staffed with chef and concierge.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80"
    ],
    price: 9500,
    location: "Cancún",
    country: "Mexico",
    geometry: { type: "Point", coordinates: [-86.8515, 21.1619] }
  },
  {
    title: "Lake Tahoe Waterfront Lodge",
    description: "Premium waterfront lodge with private dock, floor-to-ceiling windows, and stone fireplace. Steps from hiking trails and ski slopes.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
      "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?w=800&q=80",
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80"
    ],
    price: 7200,
    location: "Lake Tahoe",
    country: "United States",
    geometry: { type: "Point", coordinates: [-120.0324, 39.0968] }
  },
  {
    title: "Beverly Hills Mansion",
    description: "Iconic Hollywood Hills estate with infinity pool, home theater, and panoramic city views. Features Mediterranean architecture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
      "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
      "https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80"
    ],
    price: 25000,
    location: "Beverly Hills",
    country: "United States",
    geometry: { type: "Point", coordinates: [-118.2437, 34.0522] }
  },
  {
    title: "Swiss Alps Chalet",
    description: "Exclusive mountain retreat with heated ski room, private chef, and spa facilities. Features traditional woodwork with modern luxury.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1551524164-687a55dd1126?w=800&q=80",
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80"
    ],
    price: 22000,
    location: "Verbier",
    country: "Switzerland",
    geometry: { type: "Point", coordinates: [7.2285, 46.0964] }
  },
  {
    title: "Serengeti Safari Lodge",
    description: "Luxury tented camp with private deck overlooking the savannah. Includes guided game drives and gourmet dining.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&q=80",
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&q=80",
      "https://images.unsplash.com/photo-1503424886307-add753a442bf?w=800&q=80",
      "https://images.unsplash.com/photo-1534177616072-ef7dc120938b?w=800&q=80"
    ],
    price: 28000,
    location: "Serengeti",
    country: "Tanzania",
    geometry: { type: "Point", coordinates: [34.8333, -2.3333] }
  },
  {
    title: "Amsterdam Canal House",
    description: "Recently renovated 17th-century canal house with original beams, modern design, and private garden. Located in the historic Jordaan district.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
      "https://images.unsplash.com/photo-1512237798647-409503eda1c9?w=800&q=80",
      "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800&q=80",
      "https://images.unsplash.com/photo-1523531294919-4bcd7c65e216?w=800&q=80"
    ],
    price: 8500,
    location: "Amsterdam",
    country: "Netherlands",
    geometry: { type: "Point", coordinates: [4.9041, 52.3676] }
  },
  {
    title: "Fiji Private Island Resort",
    description: "Entire private island with overwater bungalows, white sand beaches, and crystal-clear lagoons. Includes full staff and private yacht.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
      "https://images.unsplash.com/photo-1540206395-688085723adb?w=800&q=80",
      "https://images.unsplash.com/photo-1589979481223-deb893046163?w=800&q=80",
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80"
    ],
    price: 45000,
    location: "Fiji Islands",
    country: "Fiji",
    geometry: { type: "Point", coordinates: [178.0650, -17.7134] }
  },
  {
    title: "Cotswolds Stone Cottage",
    description: "Picturesque honey-colored stone cottage with English gardens, open fireplace, and modern kitchen.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80",
      "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800&q=80",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
      "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=800&q=80"
    ],
    price: 5500,
    location: "Cotswolds",
    country: "United Kingdom",
    geometry: { type: "Point", coordinates: [-1.8404, 51.8330] }
  },
  {
    title: "Boston Brownstone",
    description: "Elegant historic brownstone in Beacon Hill with original crown moldings, modern kitchen, and private courtyard.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
      "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=800&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80"
    ],
    price: 6800,
    location: "Boston",
    country: "United States",
    geometry: { type: "Point", coordinates: [-71.0589, 42.3601] }
  },
  {
    title: "Bali Cliffside Villa",
    description: "Stunning cliffside retreat with infinity pool overlooking the Indian Ocean. Features open-air living spaces and yoga pavilion.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80",
      "https://images.unsplash.com/photo-1555400038-63f5ad93747?w=800&q=80",
      "https://images.unsplash.com/photo-1536395155544-a3f483847e95?w=800&q=80",
      "https://images.unsplash.com/photo-1518548419970-58dab8119ab2?w=800&q=80"
    ],
    price: 7500,
    location: "Bali",
    country: "Indonesia",
    geometry: { type: "Point", coordinates: [115.1889, -8.4095] }
  },
  {
    title: "Banff Mountain Lodge",
    description: "Luxury wooden lodge with panoramic Rocky Mountain views, private hot tub, and gourmet kitchen.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&q=80",
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?w=800&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80"
    ],
    price: 8200,
    location: "Banff",
    country: "Canada",
    geometry: { type: "Point", coordinates: [-115.5728, 51.1784] }
  },
  {
    title: "South Beach Art Deco",
    description: "Vibrant Art Deco apartment on Ocean Drive with period furnishings, modern amenities, and rooftop access.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1535498730771-e735b998cd64?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1544148103-0773bf10d330?w=800&q=80"
    ],
    price: 5800,
    location: "Miami",
    country: "United States",
    geometry: { type: "Point", coordinates: [-80.1918, 25.7617] }
  },
  {
    title: "Phuket Infinity Villa",
    description: "Contemporary Thai villa with dramatic infinity pool, outdoor sala, and ocean views. Features full staff including chef.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
      "https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
    ],
    price: 9200,
    location: "Phuket",
    country: "Thailand",
    geometry: { type: "Point", coordinates: [98.3923, 7.8804] }
  },
  {
    title: "Scottish Highlands Castle",
    description: "15th-century castle with original turrets, grand dining hall, and modern luxury suites. Set on 500 acres of private wilderness.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=800&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80",
      "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=800&q=80"
    ],
    price: 35000,
    location: "Highlands",
    country: "United Kingdom",
    geometry: { type: "Point", coordinates: [-4.2026, 57.4778] }
  },
  {
    title: "Dubai Palm Villa",
    description: "Ultra-modern villa on Palm Jumeirah with private beach, cinema room, and smart home system. Views of the Atlantis.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80"
    ],
    price: 28000,
    location: "Dubai",
    country: "United Arab Emirates",
    geometry: { type: "Point", coordinates: [55.2708, 25.2048] }
  },
  {
    title: "Montana Ranch Retreat",
    description: "Sprawling ranch house with horse stables, fishing pond, and mountain views. Includes housekeeping.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&q=80",
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
      "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?w=800&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80"
    ],
    price: 6000,
    location: "Montana",
    country: "United States",
    geometry: { type: "Point", coordinates: [-110.3626, 46.8797] }
  },
  {
    title: "Santorini Cave House",
    description: "Traditional Cycladic cave house with whitewashed walls, caldera views, and private plunge pool. Located in exclusive Oia.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80"
    ],
    price: 15000,
    location: "Santorini",
    country: "Greece",
    geometry: { type: "Point", coordinates: [25.4615, 36.3932] }
  },
  {
    title: "Costa Rica Eco Lodge",
    description: "Sustainable luxury lodge with solar power, rainwater harvesting, and wildlife corridors. Features canopy walkways.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1596395155544-a3f483847e95?w=800&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
      "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?w=800&q=80",
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80"
    ],
    price: 4500,
    location: "Quepos",
    country: "Costa Rica",
    geometry: { type: "Point", coordinates: [-84.0907, 9.7489] }
  },
  {
    title: "Charleston Historic Home",
    description: "Antebellum mansion with wraparound porches, antique furnishings, and modern kitchen. Located in the prestigious Battery district.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80",
      "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&q=80",
      "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?w=800&q=80",
      "https://images.unsplash.com/photo-1513584686575-16741c72724d?w=800&q=80"
    ],
    price: 5500,
    location: "Charleston",
    country: "United States",
    geometry: { type: "Point", coordinates: [-79.9311, 32.7765] }
  },
  {
    title: "Tokyo Designer Apartment",
    description: "Minimalist designer apartment in Shibuya with smart home features, tatami room, and city views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&q=80"
    ],
    price: 4800,
    location: "Tokyo",
    country: "Japan",
    geometry: { type: "Point", coordinates: [139.6917, 35.6895] }
  },
  {
    title: "New Hampshire Lake House",
    description: "Classic New England lake house with private dock, boathouse, and screened porch. Features gourmet kitchen.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
      "https://images.unsplash.com/photo-1449156493391-d2cfa28e468b?w=800&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80"
    ],
    price: 4200,
    location: "New Hampshire",
    country: "United States",
    geometry: { type: "Point", coordinates: [-71.5724, 43.1939] }
  },
  {
    title: "Maldives Overwater Villa",
    description: "Crystal clear lagoon views from every room in this luxurious overwater bungalow. Features glass floor panels and private deck.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1540206395-688085723adb?w=800&q=80",
      "https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&q=80",
      "https://images.unsplash.com/photo-1589979481223-deb893046163?w=800&q=80",
      "https://images.unsplash.com/photo-1602002418082-a4443e081dd1?w=800&q=80"
    ],
    price: 32000,
    location: "Malé Atoll",
    country: "Maldives",
    geometry: { type: "Point", coordinates: [73.2207, 3.2028] }
  },
  {
    title: "Aspen Ski Mansion",
    description: "Grand mountain estate with private ski lift, home theater, and bowling alley. Features heated driveway.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1542718610-a1d656d1884c?w=800&q=80",
      "https://images.unsplash.com/photo-1518732714860-b62714ce0c59?w=800&q=80",
      "https://images.unsplash.com/photo-1551524164-687a55dd1126?w=800&q=80",
      "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800&q=80"
    ],
    price: 28000,
    location: "Aspen",
    country: "United States",
    geometry: { type: "Point", coordinates: [-106.8175, 39.1911] }
  },
  {
    title: "Costa Rica Surf Villa",
    description: "Beachfront surf villa with infinity pool, outdoor kitchen, and yoga deck. World-class surfing right outside your door.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1600&q=80",
    },
    subImages: [
      "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=800&q=80",
      "https://images.unsplash.com/photo-1602088113235-229c19758e9f?w=800&q=80",
      "https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800&q=80",
      "https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=800&q=80"
    ],
    price: 5800,
    location: "Santa Teresa",
    country: "Costa Rica",
    geometry: { type: "Point", coordinates: [-84.0907, 9.7489] }
  }
];

module.exports = { data: sampleListings };