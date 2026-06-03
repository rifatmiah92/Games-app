import fs from 'fs';
import path from 'path';

const DB_FILE = path.join(process.cwd(), 'server_db.json');

// Helper function to create stylish initial game data (50 games)
const getInitialGames = () => [
  {
    id: "g1",
    title: "Marvel's Spider-Man",
    platform: "PlayStation",
    price: 39.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "Insomniac Games",
    publisher: "PlayStation PC LLC",
    rating: 4.8,
    releaseDate: "2022-08-12",
    description: "Become Spider-Man and experience an original story filled with fast-paced action, web-swinging, and acrobatic combat. Rise as a hero to defend the city against rising threats.",
    image: "/images/1.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i3-4160 or AMD equivalent",
      memory: "8 GB RAM",
      graphics: "NVIDIA GTX 950 or AMD Radeon R9 290X"
    },
    reviews: [
      { user: "PeterFan", rating: 5, comment: "Absolutely incredible web swinging mechanics!" }
    ]
  },
  {
    id: "g2",
    title: "Descenders",
    platform: "PC Steam",
    price: 14.99,
    originalPrice: 24.99,
    category: "Sports",
    developer: "RageSquid",
    publisher: "No More Robots",
    rating: 4.6,
    releaseDate: "2019-05-07",
    description: "Descenders is extreme downhill freeriding for the modern era, with procedurally generated worlds, and where mistakes have real consequences.",
    image: "/images/2.jpeg",
    specs: {
      os: "Windows 7/8/10",
      processor: "Intel Core i5 or AMD equivalent",
      memory: "4 GB RAM",
      graphics: "GeForce GTX 560 or AMD equivalent"
    },
    reviews: [
      { user: "BikeRider", rating: 5, comment: "Great physics and very satisfying sense of speed!" }
    ]
  },
  {
    id: "g3",
    title: "Ride 3",
    platform: "PC Steam",
    price: 19.99,
    originalPrice: 49.99,
    category: "Racing",
    developer: "Milestone S.r.l.",
    publisher: "Milestone S.r.l.",
    rating: 4.5,
    releaseDate: "2018-11-30",
    description: "Feel the adrenaline, experience the most complete racing 3D bike match ever made with Ride 3. Explore various tracks around the globe with authentic customization.",
    image: "/images/3.jpeg",
    specs: {
      os: "Windows 7 64-Bit",
      processor: "Intel Core i5-2500K or AMD FX-6350",
      memory: "8 GB RAM",
      graphics: "GeForce GTX 960 or Radeon R9 380"
    },
    reviews: []
  },
  {
    id: "g4",
    title: "F1 23",
    platform: "Xbox One",
    price: 29.99,
    originalPrice: 69.99,
    category: "Sports",
    developer: "Codemasters",
    publisher: "EA Sports",
    rating: 4.7,
    releaseDate: "2023-06-16",
    description: "Be the last to brake in EA SPORTS F1 23, the official video game of the 2023 FIA Formula One World Championship.",
    image: "/images/4.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i3-2130 or AMD FX 4300",
      memory: "8 GB RAM",
      graphics: "NVIDIA GTX 1050 Ti or AMD RX 470"
    },
    reviews: []
  },
  {
    id: "g5",
    title: "Forza Horizon 5",
    platform: "Xbox One",
    price: 34.99,
    originalPrice: 59.99,
    category: "Racing",
    developer: "Playground Games",
    publisher: "Xbox Game Studios",
    rating: 4.9,
    releaseDate: "2021-11-09",
    description: "Your ultimate Horizon Adventure awaits! Explore the vibrant and ever-evolving open world landscapes of Mexico with limitless, fun driving action in hundreds of the world’s greatest cars.",
    image: "/images/5.jpeg",
    specs: {
      os: "Windows 10",
      processor: "Intel i5-4460 or AMD Ryzen 3 1200",
      memory: "8 GB RAM",
      graphics: "NVIDIA GTX 970 or AMD RX 470"
    },
    reviews: []
  },
  {
    id: "g6",
    title: "Rocket League",
    platform: "PC Steam",
    price: 9.99,
    originalPrice: 19.99,
    category: "Sports",
    developer: "Psyonix LLC",
    publisher: "Epic Games",
    rating: 4.7,
    releaseDate: "2015-07-07",
    description: "Rocket League is a high-powered hybrid of arcade-style soccer and vehicular mayhem with easy-to-understand controls and fluid, physics-driven competition.",
    image: "/images/6.jpeg",
    specs: {
      os: "Windows 7 (64 bit) or Newer",
      processor: "2.4 GHz Dual core",
      memory: "4 GB RAM",
      graphics: "NVIDIA GTX 760 or AMD Radeon R9 270X"
    },
    reviews: []
  },
  {
    id: "g7",
    title: "Gran Turismo 7",
    platform: "PlayStation",
    price: 49.99,
    originalPrice: 69.99,
    category: "Racing",
    developer: "Polyphony Digital",
    publisher: "Sony Interactive Entertainment",
    rating: 4.8,
    releaseDate: "2022-03-04",
    description: "Whether you’re a competitive or casual racer, collector, tuner, livery designer, or photographer – find your line with a staggering collection of game modes.",
    image: "/images/7.jpeg",
    specs: {
      os: "PlayStation System Software",
      processor: "PS4/PS5 Custom CPU",
      memory: "16 GB RAM",
      graphics: "PS4/PS5 Custom GPU"
    },
    reviews: []
  },
  {
    id: "g8",
    title: "Euro Truck Simulator 2",
    platform: "PC Steam",
    price: 12.50,
    originalPrice: 19.99,
    category: "Simulation",
    developer: "SCS Software",
    publisher: "SCS Software",
    rating: 4.9,
    releaseDate: "2012-10-18",
    description: "Travel across Europe as king of the road, a trucker who delivers important cargo across impressive distances!",
    image: "/images/8.jpeg",
    specs: {
      os: "Windows 7/8.1/10 64-bit",
      processor: "Dual core CPU 2.4 GHz",
      memory: "4 GB RAM",
      graphics: "GeForce GTS 450-class or Intel HD 4000"
    },
    reviews: []
  },
  {
    id: "g9",
    title: "Need for Speed: Heat",
    platform: "PC Steam",
    price: 22.99,
    originalPrice: 59.99,
    category: "Racing",
    developer: "Ghost Games",
    publisher: "Electronic Arts",
    rating: 4.5,
    releaseDate: "2019-11-08",
    description: "Hustle by day and risk it all by night in Need for Speed Heat, a white-knuckle street racer that pits you against a city’s rogue police force as you battle your way into street racing’s elite.",
    image: "/images/9.jpeg",
    specs: {
      os: "Windows 10",
      processor: "FX-6350 or Core i5-3570",
      memory: "8 GB RAM",
      graphics: "Radeon RX 480 or GeForce GTX 760"
    },
    reviews: []
  },
  {
    id: "g10",
    title: "Need for Speed: Most Wanted",
    platform: "PC Steam",
    price: 8.99,
    originalPrice: 19.99,
    category: "Racing",
    developer: "Criterion Games",
    publisher: "Electronic Arts",
    rating: 4.8,
    releaseDate: "2012-10-30",
    description: "To be Most Wanted, you’ll need to outrun the cops, outsmart your friends, and outwit your rivals.",
    image: "/images/10.jpeg",
    specs: {
      os: "Windows Vista 32-Bit",
      processor: "2 GHz Dual Core",
      memory: "2 GB RAM",
      graphics: "NVIDIA GeForce 8600 GT / ATI Radeon HD 2600 XT"
    },
    reviews: []
  },
  {
    id: "g11",
    title: "Grand Theft Auto V (GTA V)",
    platform: "PlayStation",
    price: 14.99,
    originalPrice: 29.99,
    category: "Action",
    developer: "Rockstar North",
    publisher: "Rockstar Games",
    rating: 4.9,
    releaseDate: "2013-09-17",
    description: "Experience the action-packed and critically acclaimed open-world masterpiece of Rockstar Games, following three distinct criminals pulling off daring heists.",
    image: "/images/11.jpeg",
    specs: {
      os: "Windows 10 64-Bit",
      processor: "Intel Core i5 3470 or AMD X8 FX-8350",
      memory: "8 GB RAM",
      graphics: "NVIDIA GTX 660 2GB or AMD HD 7870 2GB"
    },
    reviews: []
  },
  {
    id: "g12",
    title: "Red Dead Redemption 2",
    platform: "PC Steam",
    price: 24.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "Rockstar Studios",
    publisher: "Rockstar Games",
    rating: 4.9,
    releaseDate: "2018-10-26",
    description: "America, 1899. The end of the wild west era has begun as lawmen hunt down the last remaining outlaw gangs. Outlaw Arthur Morgan and the Van der Linde gang must flee.",
    image: "/images/12.jpeg",
    specs: {
      os: "Windows 7 - Service Pack 1",
      processor: "Intel Core i5-2500K or AMD FX-6300",
      memory: "8 GB RAM",
      graphics: "Nvidia GeForce GTX 770 2GB or AMD Radeon R9 280 3GB"
    },
    reviews: []
  },
  {
    id: "g13",
    title: "Cyberpunk 2077",
    platform: "PC Steam",
    price: 29.99,
    originalPrice: 59.99,
    category: "RPG",
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    rating: 4.6,
    releaseDate: "2020-12-10",
    description: "Cyberpunk 2077 is an open-world, action-adventure RPG set in the megalopolis of Night City, where you play as a cyberpunk mercenary wrapped in a do-or-die fight for survival.",
    image: "/images/13.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i7-6700 or AMD Ryzen 5 1600",
      memory: "12 GB RAM",
      graphics: "GeForce GTX 1060 6GB or Radeon RX 580 8GB"
    },
    reviews: []
  },
  {
    id: "g14",
    title: "Elden Ring",
    platform: "PC Steam",
    price: 44.99,
    originalPrice: 59.99,
    category: "RPG",
    developer: "FromSoftware",
    publisher: "Bandai Namco Entertainment",
    rating: 4.9,
    releaseDate: "2022-02-25",
    description: "THE NEW FANTASY ACTION RPG. Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.",
    image: "/images/14.jpeg",
    specs: {
      os: "Windows 10",
      processor: "INTEL CORE I5-8400 or AMD RYZEN 3 3300X",
      memory: "12 GB RAM",
      graphics: "NVIDIA GEFORCE GTX 1060 3 GB or AMD RADEON RX 580 4 GB"
    },
    reviews: []
  },
  {
    id: "g15",
    title: "God of War Ragnarök",
    platform: "PlayStation",
    price: 49.99,
    originalPrice: 69.99,
    category: "Action",
    developer: "Santa Monica Studio",
    publisher: "Sony Interactive Entertainment",
    rating: 4.9,
    releaseDate: "2022-11-09",
    description: "Kratos and Atreus must journey to each of the Nine Realms in search of answers as Asgardian forces prepare for a prophesied battle that will end the world.",
    image: "/images/15.jpeg",
    specs: {
      os: "PS5 System OS",
      processor: "AMD Zen 2 8-Core",
      memory: "16 GB RAM",
      graphics: "AMD Radeon RDNA 2"
    },
    reviews: []
  },
  {
    id: "g16",
    title: "Call of Duty: Modern Warfare III",
    platform: "Xbox One",
    price: 39.99,
    originalPrice: 69.99,
    category: "Action",
    developer: "Sledgehammer Games",
    publisher: "Activision",
    rating: 4.3,
    releaseDate: "2023-11-10",
    description: "In the direct sequel to the record-breaking Call of Duty: Modern Warfare II, Captain Price and Task Force 141 face off against the ultimate threat.",
    image: "/images/16.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-6600 or AMD Ryzen 5 1400",
      memory: "8 GB RAM",
      graphics: "NVIDIA GeForce GTX 960 / GTX 1650 or AMD Radeon RX 470"
    },
    reviews: []
  },
  {
    id: "g17",
    title: "EA SPORTS FC 24",
    platform: "PlayStation",
    price: 29.99,
    originalPrice: 69.99,
    category: "Sports",
    developer: "EA Vancouver",
    publisher: "Electronic Arts",
    rating: 4.4,
    releaseDate: "2023-09-29",
    description: "EA SPORTS FC 24 welcomes you to The World’s Game: the most true-to-football experience ever with HyperMotionV, PlayStyles optimized by Opta, and a revolutionized Frostbite Engine.",
    image: "/images/17.jpeg",
    specs: {
      os: "Windows 10 - 64-Bit",
      processor: "Intel Core i5-6600K @ 3.50GHz or AMD Ryzen 5 1600 @ 3.20GHz",
      memory: "8 GB RAM",
      graphics: "NVIDIA GeForce GTX 1050 Ti 4GB or AMD Radeon RX 570 4GB"
    },
    reviews: []
  },
  {
    id: "g18",
    title: "Hogwarts Legacy",
    platform: "PC Steam",
    price: 35.99,
    originalPrice: 59.99,
    category: "RPG",
    developer: "Avalanche Software",
    publisher: "Warner Bros. Games",
    rating: 4.8,
    releaseDate: "2023-02-10",
    description: "Hogwarts Legacy is an immersive, open-world action RPG set in the world first introduced in the Harry Potter books. Experience Hogwarts in the 1800s.",
    image: "/images/18.jpeg",
    specs: {
      os: "64-bit Windows 10",
      processor: "Intel Core i5-6600 or AMD Ryzen 5 1400",
      memory: "16 GB RAM",
      graphics: "NVIDIA GeForce GTX 960 4GB or AMD Radeon RX 470 4GB"
    },
    reviews: []
  },
  {
    id: "g19",
    title: "Assassin's Creed Valhalla",
    platform: "PC Steam",
    price: 19.99,
    originalPrice: 59.99,
    category: "RPG",
    developer: "Ubisoft Montreal",
    publisher: "Ubisoft",
    rating: 4.6,
    releaseDate: "2020-11-10",
    description: "Become Eivor, a legendary Viking warrior raised on tales of battle and glory. Explore England’s Dark Ages as you raid your enemies, grow your settlement, and build political power.",
    image: "/images/19.jpeg",
    specs: {
      os: "Windows 10 (64-bit versions only)",
      processor: "AMD Ryzen 3 1200 - 3.1 Ghz / Core i5-4460 - 3.2 Ghz",
      memory: "8 GB RAM",
      graphics: "AMD R9 380 - 4GB / GeForce GTX 960 - 4GB"
    },
    reviews: []
  },
  {
    id: "g20",
    title: "The Witcher 3: Wild Hunt",
    platform: "PC Steam",
    price: 14.99,
    originalPrice: 39.99,
    category: "RPG",
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    rating: 4.9,
    releaseDate: "2015-05-18",
    description: "You are Geralt of Rivia, mercenary monster slayer. Before you stands a war-torn, monster-infested continent you can explore at will. Your current contract? Tracking down Ciri — the Child of Prophecy.",
    image: "/images/20.jpeg",
    specs: {
      os: "64-bit Windows 7, 64-bit Windows 8 (8.1) or 64-bit Windows 10",
      processor: "Intel CPU Core i5-2500K 3.3GHz / AMD CPU Phenom II X4 940",
      memory: "6 GB RAM",
      graphics: "Nvidia GPU GeForce GTX 660 / AMD GPU Radeon HD 7870"
    },
    reviews: []
  },
  {
    id: "g21",
    title: "Horizon Forbidden West",
    platform: "PlayStation",
    price: 39.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "Guerrilla Games",
    publisher: "Sony Interactive Entertainment",
    rating: 4.8,
    releaseDate: "2022-02-18",
    description: "Join Aloy as she braves the Forbidden West - a majestic but dangerous frontier that conceals mysterious new threats.",
    image: "/images/21.jpeg",
    specs: {
      os: "PS5 OS",
      processor: "Octa-core AMD Zen 2",
      memory: "16 GB RAM",
      graphics: "AMD Radeon Graphics Card"
    },
    reviews: []
  },
  {
    id: "g22",
    title: "Marvel's Spider-Man 2",
    platform: "PlayStation",
    price: 59.99,
    originalPrice: 69.99,
    category: "Action",
    developer: "Insomniac Games",
    publisher: "Sony Interactive Entertainment",
    rating: 4.9,
    releaseDate: "2023-10-20",
    description: "Spider-Men, Peter Parker and Miles Morales, return for an exciting new adventure in the critically acclaimed Marvel’s Spider-Man franchise.",
    image: "/images/22.jpeg",
    specs: {
      os: "PS5 System OS",
      processor: "Custom AMD Zen 2",
      memory: "16 GB RAM",
      graphics: "RDNA 2-based Graphics Engine"
    },
    reviews: []
  },
  {
    id: "g23",
    title: "Ghost of Tsushima",
    platform: "PlayStation",
    price: 39.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "Sucker Punch Productions",
    publisher: "Sony Interactive Entertainment",
    rating: 4.9,
    releaseDate: "2020-07-17",
    description: "In the late 13th century, the Mongol empire has laid waste to entire nations along their campaign to conquer the East. Tsushima Island is all that stands between mainland Japan and a massive Mongol invasion fleet.",
    image: "/images/23.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i3-5100 or AMD equivalent",
      memory: "8 GB RAM",
      graphics: "Nvidia GTX 960 or Radeon R9 280"
    },
    reviews: []
  },
  {
    id: "g24",
    title: "Resident Evil 4 Remake",
    platform: "PC Steam",
    price: 34.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "Capcom",
    publisher: "Capcom",
    rating: 4.9,
    releaseDate: "2023-03-24",
    description: "Survival is only the beginning. Six years have passed since the disaster in Raccoon City. Leon S. Kennedy, one of the survivors, has been sent to rescue the president’s kidnapped daughter.",
    image: "/images/24.jpeg",
    specs: {
      os: "Windows 10 (64 bit)",
      processor: "AMD Ryzen 3 1200 / Intel Core i5-4460",
      memory: "8 GB RAM",
      graphics: "AMD Radeon RX 560 with 4GB VRAM / NVIDIA GeForce GTX 1050 Ti with 4GB VRAM"
    },
    reviews: []
  },
  {
    id: "g25",
    title: "Mortal Kombat 1",
    platform: "Xbox One",
    price: 39.99,
    originalPrice: 69.99,
    category: "Fighting",
    developer: "NetherRealm Studios",
    publisher: "Warner Bros. Games",
    rating: 4.5,
    releaseDate: "2023-09-19",
    description: "Discover a reborn Mortal Kombat Universe created by the Fire God Liu Kang. Mortal Kombat 1 ushers in a new era of the iconic franchise with a new fighting system!",
    image: "/images/25.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-6600 | AMD Ryzen 3 3100 or Ryzen 5 2600",
      memory: "8 GB RAM",
      graphics: "Nvidia GeForce GTX 980 | AMD Radeon RX 470 | Intel Arc A750"
    },
    reviews: []
  },
  {
    id: "g26",
    title: "Tekken 8",
    platform: "PlayStation",
    price: 49.99,
    originalPrice: 69.99,
    category: "Fighting",
    developer: "Bandai Namco Studios",
    publisher: "Bandai Namco Entertainment",
    rating: 4.8,
    releaseDate: "2024-01-26",
    description: "Get ready for the next chapter in the legendary fighting game franchise, Tekken 8. Fist Meets Fate in this next-gen fighting showdown!",
    image: "/images/26.jpeg",
    specs: {
      os: "Windows 10 64-Bit",
      processor: "Intel Core i5-6600K or AMD Ryzen 5 1600",
      memory: "8 GB RAM",
      graphics: "Nvidia GeForce GTX 1050 Ti or AMD Radeon R9 380X"
    },
    reviews: []
  },
  {
    id: "g27",
    title: "Street Fighter 6",
    platform: "PC Steam",
    price: 39.99,
    originalPrice: 59.99,
    category: "Fighting",
    developer: "Capcom",
    publisher: "Capcom",
    rating: 4.7,
    releaseDate: "2023-06-02",
    description: "Here comes Capcom’s newest challenger! Street Fighter 6 spans three distinct game modes including Fighting Ground, World Tour and Battle Hub.",
    image: "/images/27.jpeg",
    specs: {
      os: "Windows 10 (64 bit)/Windows 11 (64 bit)",
      processor: "Intel Core i5-7500 / AMD Ryzen 3 1200",
      memory: "8 GB RAM",
      graphics: "GTX 1060 (VRAM 6GB) / Radeon RX 570 (VRAM 4GB)"
    },
    reviews: []
  },
  {
    id: "g28",
    title: "Star Wars Jedi: Survivor",
    platform: "PC Steam",
    price: 29.99,
    originalPrice: 69.99,
    category: "Action",
    developer: "Respawn Entertainment",
    publisher: "Electronic Arts",
    rating: 4.6,
    releaseDate: "2023-04-28",
    description: "The story of Cal Kestis continues in Star Wars Jedi: Survivor, a third-person, galaxy-spanning, action-adventure game from Respawn Entertainment.",
    image: "/images/28.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i7-7700 or AMD Ryzen 5 1400",
      memory: "8 GB RAM",
      graphics: "Nvidia GTX 1070 or Radeon RX 580"
    },
    reviews: []
  },
  {
    id: "g29",
    title: "Battlefield 2042",
    platform: "Xbox One",
    price: 19.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "DICE",
    publisher: "Electronic Arts",
    rating: 4.1,
    releaseDate: "2021-11-19",
    description: "Battlefield 2042 is a first-person shooter that marks the return to the iconic all-out warfare of the franchise. Adapt and overcome in a near-future world transformed by disorder.",
    image: "/images/29.jpeg",
    specs: {
      os: "64-bit Windows 10",
      processor: "AMD Ryzen 5 1600 or Intel Core i5 6600K",
      memory: "8 GB RAM",
      graphics: "AMD Radeon RX 560 or Nvidia GeForce GTX 1050 Ti"
    },
    reviews: []
  },
  {
    id: "g30",
    title: "Tom Clancy's Rainbow Six Siege",
    platform: "PC Steam",
    price: 9.99,
    originalPrice: 19.99,
    category: "Action",
    developer: "Ubisoft Montreal",
    publisher: "Ubisoft",
    rating: 4.6,
    releaseDate: "2015-12-01",
    description: "Tom Clancy's Rainbow Six Siege is an elite, tactical team-based shooter where superior planning and execution triumph.",
    image: "/images/30.jpeg",
    specs: {
      os: "Windows 7, Windows 8.1, Windows 10 (64bit versions required)",
      processor: "Intel Core i3 560 @ 3.3 GHz or AMD Phenom II X4 945 @ 3.0 GHz",
      memory: "6 GB RAM",
      graphics: "NVIDIA GeForce GTX 460 or AMD Radeon HD 5870"
    },
    reviews: []
  },
  {
    id: "g31",
    title: "Apex Legends",
    platform: "PC Steam",
    price: 2.99,
    originalPrice: 4.99,
    category: "Action",
    developer: "Respawn Entertainment",
    publisher: "Electronic Arts",
    rating: 4.5,
    releaseDate: "2019-02-04",
    description: "Master an ever-growing roster of legendary characters with powerful abilities and experience strategic squad play in this high-rank activation pack.",
    image: "/images/31.jpeg",
    specs: {
      os: "64-bit Windows 7",
      processor: "AMD FX-4350 4.2 GHz Quad-Core / Intel Core i3-6300 3.8GHz",
      memory: "6 GB RAM",
      graphics: "Nvidia GeForce GT 640 / Radeon HD 7730"
    },
    reviews: []
  },
  {
    id: "g32",
    title: "Crew Motorfest",
    platform: "Xbox One",
    price: 34.99,
    originalPrice: 69.99,
    category: "Racing",
    developer: "Ubisoft Ivory Tower",
    publisher: "Ubisoft",
    rating: 4.5,
    releaseDate: "2023-09-14",
    description: "Welcome to Motorfest! Live the best experiences that car culture has to offer in a beautiful Hawaiian open world.",
    image: "/images/32.jpeg",
    specs: {
      os: "Windows 10 (64-bit only)",
      processor: "Intel Core i5-4460 @ 3.2 GHz or AMD Ryzen 3 1200",
      memory: "8 GB RAM",
      graphics: "NVIDIA GeForce GTX 1060 or AMD Radeon RX 480"
    },
    reviews: []
  },
  {
    id: "g33",
    title: "Assetto Corsa Competizione",
    platform: "PC Steam",
    price: 15.99,
    originalPrice: 39.99,
    category: "Racing",
    developer: "Kunos Simulazioni",
    publisher: "505 Games",
    rating: 4.7,
    releaseDate: "2019-05-29",
    description: "Assetto Corsa Competizione is the new official GT World Challenge videogame. Thanks to the extraordinary quality of simulation, you will experience the real atmosphere of the GT3 championship.",
    image: "/images/33.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-4460 or AMD FX-8150",
      memory: "4 GB RAM",
      graphics: "GeForce GTX 460 or Radeon HD 7770"
    },
    reviews: []
  },
  {
    id: "g34",
    title: "Dirt 5",
    platform: "PC Steam",
    price: 14.99,
    originalPrice: 59.99,
    category: "Racing",
    developer: "Codemasters",
    publisher: "Electronic Arts",
    rating: 4.3,
    releaseDate: "2020-11-06",
    description: "Let Loose in DIRT 5 - the boldest off-road racing experience ever, featuring a Star-Studded Career, four-player split-screen, innovative online modes, and more.",
    image: "/images/34.jpeg",
    specs: {
      os: "Windows 10 64-Bit",
      processor: "Intel Core i3 2130 or AMD FX 4300",
      memory: "8 GB RAM",
      graphics: "NVIDIA GTX 970 or AMD RX 480"
    },
    reviews: []
  },
  {
    id: "g35",
    title: "WRC Generations",
    platform: "PC Steam",
    price: 19.99,
    originalPrice: 39.99,
    category: "Racing",
    developer: "KT Racing",
    publisher: "Nacon",
    rating: 4.4,
    releaseDate: "2022-11-03",
    description: "Rise to all the challenges of the most comprehensive, realistic and demanding rally simulation ever developed.",
    image: "/images/35.jpeg",
    specs: {
      os: "Windows 10",
      processor: "Intel Core i5-2300 or AMD FX-6300",
      memory: "8 GB RAM",
      graphics: "NVIDIA GeForce GTX 650 Ti or AMD Radeon HD 7790"
    },
    reviews: []
  },
  {
    id: "g36",
    title: "MotoGP 24",
    platform: "PC Steam",
    price: 39.99,
    originalPrice: 49.99,
    category: "Racing",
    developer: "Milestone S.r.l.",
    publisher: "Milestone S.r.l.",
    rating: 4.6,
    releaseDate: "2024-05-02",
    description: "Test your skills in MotoGP, Moto2, and Moto3 classes, and immerse yourself in the exhilarating journey of the 24 campaign.",
    image: "/images/36.jpeg",
    specs: {
      os: "Windows 10 64-Bit",
      processor: "Intel Core i5-4590 or AMD FX-8350",
      memory: "8 GB RAM",
      graphics: "GeForce GTX 960 or Radeon R9 285"
    },
    reviews: []
  },
  {
    id: "g37",
    title: "Ride 5",
    platform: "PC Steam",
    price: 34.99,
    originalPrice: 59.99,
    category: "Racing",
    developer: "Milestone S.r.l.",
    publisher: "Milestone S.r.l.",
    rating: 4.7,
    releaseDate: "2023-08-24",
    description: "Rev your engine and get ready to hit the track with RIDE 5. An adrenaline-filled gaming experience that is so authentic it will make you feel like you're truly racing at breakneck speed.",
    image: "/images/37.jpeg",
    specs: {
      os: "Windows 10 64-Bit",
      processor: "Intel Core i5-2500K or AMD FX-6350",
      memory: "8 GB RAM",
      graphics: "GeForce GTX 960 or Radeon R9 380"
    },
    reviews: []
  },
  {
    id: "g38",
    title: "BeamNG.drive",
    platform: "PC Steam",
    price: 19.99,
    originalPrice: 24.99,
    category: "Simulation",
    developer: "BeamNG",
    publisher: "BeamNG",
    rating: 4.9,
    releaseDate: "2015-05-29",
    description: "A dynamic soft-body physics vehicle simulator capable of doing just about anything.",
    image: "/images/38.jpeg",
    specs: {
      os: "Windows 7 Service Pack 1 64-bit",
      processor: "Intel Core i3 or AMD equivalent",
      memory: "8 GB RAM",
      graphics: "Nvidia GeForce GTX 550 Ti or Radeon HD 7750"
    },
    reviews: []
  },
  {
    id: "g39",
    title: "Forza Motorsport",
    platform: "PC Steam",
    price: 39.99,
    originalPrice: 69.99,
    category: "Racing",
    developer: "Turn 10 Studios",
    publisher: "Xbox Game Studios",
    rating: 4.2,
    releaseDate: "2023-10-10",
    description: "Out-build the competition in the all-new career. Race your friends in adjudicated multiplayer events. Compete in over 500 cars on world-famous tracks.",
    image: "/images/39.jpeg",
    specs: {
      os: "Windows 10 version 19041.0 or higher",
      processor: "Intel i5-8400 or AMD Ryzen 5 1600",
      memory: "8 GB RAM",
      graphics: "NVidia GTX 1060 or AMD RX 5500 XT"
    },
    reviews: []
  },
  {
    id: "g40",
    title: "Need for Speed Unbound",
    platform: "PC Steam",
    price: 19.99,
    originalPrice: 69.99,
    category: "Racing",
    developer: "Criterion Games",
    publisher: "Electronic Arts",
    rating: 4.4,
    releaseDate: "2022-12-02",
    description: "Race against time, outsmart the cops, and take on weekly qualifiers to reach The Grand, Lakeshore's ultimate street racing challenge.",
    image: "/images/40.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Ryzen 5 2600 or Core i5-8600",
      memory: "8 GB RAM",
      graphics: "RX 570 or GTX 1050 Ti"
    },
    reviews: []
  },
  {
    id: "g41",
    title: "NBA 2K24",
    platform: "Xbox One",
    price: 19.99,
    originalPrice: 59.99,
    category: "Sports",
    developer: "Visual Concepts",
    publisher: "2K Games",
    rating: 4.1,
    releaseDate: "2023-09-08",
    description: "Grab your squad and experience the future of hoops culture in NBA 2K24. Enjoy loads of pure, unadulterated action and limitless personalized MyPLAYER options.",
    image: "/images/41.jpeg",
    specs: {
      os: "Windows 7 64-bit, Windows 8.1 64-bit or Windows 10 64-bit",
      processor: "Intel Core i3-2100 @ 3.10 GHz or AMD FX-4100 @ 3.60 GHz",
      memory: "4 GB RAM",
      graphics: "NVIDIA GeForce GTS 450 or AMD Radeon HD 7770"
    },
    reviews: []
  },
  {
    id: "g42",
    title: "WWE 2K24",
    platform: "Xbox One",
    price: 39.99,
    originalPrice: 59.99,
    category: "Sports",
    developer: "Visual Concepts",
    publisher: "2K Games",
    rating: 4.7,
    releaseDate: "2024-03-08",
    description: "Experience a gripping retelling of WrestleMania’s greatest moments in WWE 2K24 Showcase of the Immortals, featuring a roster of WWE's biggest Superstars.",
    image: "/images/42.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-3550 or AMD FX 8150",
      memory: "8 GB RAM",
      graphics: "GeForce GTX 1060 or Radeon RX 480"
    },
    reviews: []
  },
  {
    id: "g43",
    title: "Alan Wake 2",
    platform: "Epic Games",
    price: 39.99,
    originalPrice: 49.99,
    category: "Action",
    developer: "Remedy Entertainment",
    publisher: "Epic Games Publishing",
    rating: 4.9,
    releaseDate: "2023-10-27",
    description: "A string of ritualistic murders threatens Bright Falls, an Alder Creek community. Saga Anderson arrives to investigate, while Alan Wake writes a dark story to escape his nightmare.",
    image: "/images/43.jpeg",
    specs: {
      os: "Windows 10/11 64-bit",
      processor: "Intel i5-7600K or AMD equivalent",
      memory: "16 GB RAM",
      graphics: "GeForce RTX 2060 or Radeon RX 6600"
    },
    reviews: []
  },
  {
    id: "g44",
    title: "Dead Space Remake",
    platform: "PC Steam",
    price: 24.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "Motive Studio",
    publisher: "Electronic Arts",
    rating: 4.8,
    releaseDate: "2023-01-27",
    description: "The sci-fi survival-horror classic Dead Space returns, completely rebuilt from the ground up to offer a deeper and more immersive experience.",
    image: "/images/44.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Ryzen 5 2600x or Core i5 8600",
      memory: "16 GB RAM",
      graphics: "RX 5700 or GTX 1070"
    },
    reviews: []
  },
  {
    id: "g45",
    title: "It Takes Two",
    platform: "PC Steam",
    price: 15.99,
    originalPrice: 39.99,
    category: "Co-op",
    developer: "Hazelight",
    publisher: "Electronic Arts",
    rating: 4.9,
    releaseDate: "2021-03-26",
    description: "Embark on the craziest journey of your life in It Takes Two, a genre-bending platform adventure created purely for co-op.",
    image: "/images/45.jpeg",
    specs: {
      os: "Windows 8.1 64-bit or Windows 10 64-bit",
      processor: "Intel Core i3-2100T or AMD FX 6100",
      memory: "8 GB RAM",
      graphics: "Nvidia GeForce GTX 660 or AMD Radeon HD 7850"
    },
    reviews: []
  },
  {
    id: "g46",
    title: "Uncharted: Legacy of Thieves Collection",
    platform: "PC Steam",
    price: 24.99,
    originalPrice: 49.99,
    category: "Action",
    developer: "Naughty Dog",
    publisher: "PlayStation PC LLC",
    rating: 4.8,
    releaseDate: "2022-10-19",
    description: "Play as Nathan Drake and Chloe Frazer in their own standalone adventures as they confront their pasts and forge their own legacies.",
    image: "/images/46.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Intel Core i5-4430 or AMD Ryzen 3 1200",
      memory: "8 GB RAM",
      graphics: "NVIDIA GTX 960 or AMD R9 290X"
    },
    reviews: []
  },
  {
    id: "g47",
    title: "Far Cry 6",
    platform: "PC Steam",
    price: 14.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "Ubisoft Toronto",
    publisher: "Ubisoft",
    rating: 4.4,
    releaseDate: "2021-10-06",
    description: "Welcome to Yara, a tropical paradise frozen in time. As the dictator of Yara, Antón Castillo is intent on restoring his nation back to its former glory by any means.",
    image: "/images/47.jpeg",
    specs: {
      os: "Windows 10 (64-bit)",
      processor: "AMD Ryzen 3 1200 @ 3.1 GHz or Intel Core i5-4460 @ 3.2 GHz",
      memory: "8 GB RAM",
      graphics: "AMD RX 460 or NVIDIA GeForce GTX 960"
    },
    reviews: []
  },
  {
    id: "g48",
    title: "Doom Eternal",
    platform: "PC Steam",
    price: 11.99,
    originalPrice: 39.99,
    category: "Action",
    developer: "id Software",
    publisher: "Bethesda Softworks",
    rating: 4.9,
    releaseDate: "2020-03-20",
    description: "Hell’s armies have invaded Earth. Become the Slayer in an epic single-player campaign to conquer demons across dimensions and stop final destruction.",
    image: "/images/48.jpeg",
    specs: {
      os: "Windows 7 / 10 64-bit",
      processor: "Intel Core i5 @ 3.3 GHz or AMD Ryzen 3 @ 3.1 GHz",
      memory: "8 GB RAM",
      graphics: "NVIDIA GeForce GTX 1050Ti or AMD Radeon RX 470"
    },
    reviews: []
  },
  {
    id: "g49",
    title: "Halo Infinite",
    platform: "PC Steam",
    price: 29.99,
    originalPrice: 59.99,
    category: "Action",
    developer: "343 Industries",
    publisher: "Xbox Game Studios",
    rating: 4.5,
    releaseDate: "2021-11-15",
    description: "When all hope is lost and humanity’s fate hangs in the balance, the Master Chief is ready to confront the most ruthless foe he’s ever faced.",
    image: "/images/49.jpeg",
    specs: {
      os: "Windows 10 RS5 x64",
      processor: "AMD Ryzen 5 1600 or Intel i5-4440",
      memory: "8 GB RAM",
      graphics: "AMD RX 570 or Nvidia GTX 1050 Ti"
    },
    reviews: []
  },
  {
    id: "g50",
    title: "Cyberpunk 2077: Phantom Liberty",
    platform: "PC Steam",
    price: 25.50,
    originalPrice: 29.99,
    category: "RPG",
    developer: "CD Projekt Red",
    publisher: "CD Projekt",
    rating: 4.9,
    releaseDate: "2023-09-26",
    description: "Phantom Liberty is a new spy-thriller expansion for the open-world action-adventure RPG Cyberpunk 2077. Play as V, a cyber-enhanced mercenary.",
    image: "/images/50.jpeg",
    specs: {
      os: "Windows 10 64-bit",
      processor: "Core i7-6700 or Ryzen 5 1600",
      memory: "12 GB RAM",
      graphics: "Geforce GTX 1060 6GB or Radeon RX 580 8GB"
    },
    reviews: []
  }
];

const getInitialBlogs = () => [
  {
    id: "b1",
    title: "The Future of Gaming: What to Expect in 2026 and Beyond",
    summary: "As we cross into mid-2026, next-gen physics and dynamic cloud streaming are changing how multiplayer titles handle immersion.",
    content: "We are witnessing a monumental shift in gaming architecture. With cloud computation scaling higher, developers are releasing massive environments without compromising visual density. The latest procedural engines let players interact with millions of physical assets concurrently. In this dive, we analyze how major publishers like Activision and Bethesda are capitalizing on localized neural nodes to run hyper-realistic weather patterns directly affecting gameplay physics.",
    author: "Elena Rostov",
    date: "2026-05-15",
    readTime: "5 min read",
    category: "Industry News",
    image: "/images/blog1.jpg"
  },
  {
    id: "b2",
    title: "Top 10 Multiplayer Combat Strategies for Battlefield Veteran Ranks",
    summary: "Mastering the tactical maps and communication patterns in the current competitive meta.",
    content: "Winning consistently in Battlefield isn't just about reflex gunplay; it's about structured route planning and squad positioning. Top competitive teams utilize visual priority quadrants, dividing combat zones into primary engagement vectors. By maintaining geometric advantages on hillsides or bottleneck channels, you force target groups to funnel into pre-arranged crossfires. We've compiled 10 essential tips for climbing the ranks this season.",
    author: "Marcus Vance",
    date: "2026-05-20",
    readTime: "8 min read",
    category: "Guides & Tips",
    image: "/images/blog2.jpg"
  },
  {
    id: "b3",
    title: "Behind the Collectibles: Final Fantasy XIV lore expansions explained",
    summary: "Exploring the legendary narrative design behind Square Enix's masterpiece and its historical items.",
    content: "The history of Eorzea is written not only in its main campaigns but also in the delicate lore embedded inside rare, tradeable collector keys. Players who hunt down authentic complete editions unlock unique virtual text logs that explain the intricate relationship between high-rank primals and ancient civilizations. In this article, our lore masters map out the chronological updates from ARR forward, linking specific dynamic events to upcoming summer expansions.",
    author: "Sora Kusanagi",
    date: "2026-05-26",
    readTime: "12 min read",
    category: "Game Lore",
    image: "/images/blog3.jpg"
  }
];

class FileDatabase {
  constructor() {
    this.data = {
      users: [
        { id: "u1", email: "hrrifat92@gmail.com", name: "Rifat Chowdhury", role: "admin", createdAt: "2026-01-01" },
        { id: "u2", email: "demo@jamkey.com", name: "Demo Gamer", role: "user", createdAt: "2026-02-15" }
      ],
      games: getInitialGames(),
      orders: [
        {
          id: "ord_1",
          userId: "u2",
          email: "demo@jamkey.com",
          name: "Demo Gamer",
          items: [
            { gameId: "g1", title: "Marvel's Spider-Man", price: 39.99, quantity: 1 }
          ],
          total: 39.99,
          billingDetails: {
            address: "123 Victory Lane",
            city: "Gaming Capital",
            zip: "54321",
            country: "USA"
          },
          paymentStatus: "paid",
          createdAt: "2026-05-20T10:15:00Z"
        }
      ],
      blogs: getInitialBlogs(),
      contactMessages: [],
      carts: {}, // key: email or userId -> list of { gameId, quantity }
      wishlists: {} // key: email or userId -> list of gameId
    };
    this.load();
  }

  load() {
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf8');
        const parsed = JSON.parse(fileContent);
        this.data = { ...this.data, ...parsed };
        
        // Force-clean the games array to contain exactly the 50 sequential games requested
        this.data.games = getInitialGames();
        this.save();
        console.log("Database successfully loaded and reset games to the perfect 50 list", DB_FILE);
      } else {
        this.save();
      }
    } catch (e) {
      console.error("Failed to load database, using seeded fallback", e);
    }
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2), 'utf8');
    } catch (e) {
      console.error("Failed to save database to disk", e);
    }
  }

  // Model Operations
  getGames() {
    return this.data.games;
  }

  getGame(id) {
    return this.data.games.find(g => g.id === id);
  }

  addGame(game) {
    const newGame = {
      id: "g_" + Date.now(),
      specs: {
        os: "Windows 10 64-bit",
        processor: "Intel Core i5 or AMD Ryzen",
        memory: "8 GB RAM",
        graphics: "GTX 1060 / RX 580"
      },
      reviews: [],
      ...game,
      price: parseFloat(game.price) || 0,
      originalPrice: parseFloat(game.originalPrice) || parseFloat(game.price) || 0,
      rating: parseFloat(game.rating) || 5.0
    };
    this.data.games.push(newGame);
    this.save();
    return newGame;
  }

  updateGame(id, updatedFields) {
    const idx = this.data.games.findIndex(g => g.id === id);
    if (idx !== -1) {
      this.data.games[idx] = {
        ...this.data.games[idx],
        ...updatedFields,
        price: parseFloat(updatedFields.price) || this.data.games[idx].price,
        originalPrice: parseFloat(updatedFields.originalPrice) || this.data.games[idx].originalPrice
      };
      this.save();
      return this.data.games[idx];
    }
    return null;
  }

  deleteGame(id) {
    this.data.games = this.data.games.filter(g => g.id !== id);
    this.save();
    return true;
  }

  // Users
  getUsers() {
    return this.data.users;
  }

  findUserByEmail(email) {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  }

  addUser(user) {
    const newUser = {
      id: "u_" + Date.now(),
      role: "user",
      createdAt: new Date().toISOString(),
      ...user
    };
    this.data.users.push(newUser);
    this.save();
    return newUser;
  }

  // Cart
  getCart(userIdOrEmail) {
    return this.data.carts[userIdOrEmail] || [];
  }

  updateCart(userIdOrEmail, cartItems) {
    this.data.carts[userIdOrEmail] = cartItems;
    this.save();
    return cartItems;
  }

  // Wishlist
  getWishlist(userIdOrEmail) {
    return this.data.wishlists[userIdOrEmail] || [];
  }

  toggleWishlist(userIdOrEmail, gameId) {
    let list = this.data.wishlists[userIdOrEmail] || [];
    if (list.includes(gameId)) {
      list = list.filter(id => id !== gameId);
    } else {
      list.push(gameId);
    }
    this.data.wishlists[userIdOrEmail] = list;
    this.save();
    return list;
  }

  // Orders
  getOrders() {
    return this.data.orders;
  }

  createOrder(order) {
    const newOrder = {
      id: "ord_" + Date.now(),
      createdAt: new Date().toISOString(),
      paymentStatus: "paid",
      ...order
    };
    this.data.orders.push(newOrder);
    
    // Clear cart upon creation
    if (order.email) {
      this.data.carts[order.email] = [];
    }
    
    this.save();
    return newOrder;
  }

  // Reviews
  addReview(gameId, review) {
    const game = this.getGame(gameId);
    if (game) {
      if (!game.reviews) game.reviews = [];
      game.reviews.push({
        user: review.user || "Anonymous",
        rating: parseInt(review.rating) || 5,
        comment: review.comment || ""
      });
      
      // Re-calculate average rating
      const totalRating = game.reviews.reduce((acc, r) => acc + r.rating, 0);
      game.rating = parseFloat((totalRating / game.reviews.length).toFixed(1));
      
      this.save();
      return game;
    }
    return null;
  }

  // Messages
  addContactMessage(message) {
    const newMessage = {
      id: "msg_" + Date.now(),
      createdAt: new Date().toISOString(),
      ...message
    };
    if (!this.data.contactMessages) {
      this.data.contactMessages = [];
    }
    this.data.contactMessages.push(newMessage);
    this.save();
    return newMessage;
  }

  getContactMessages() {
    return this.data.contactMessages || [];
  }

  deleteContactMessage(id) {
    if (!this.data.contactMessages) return false;
    const initialLength = this.data.contactMessages.length;
    this.data.contactMessages = this.data.contactMessages.filter(msg => msg.id !== id);
    this.save();
    return this.data.contactMessages.length < initialLength;
  }

  getBlogs() {
    return this.data.blogs || [];
  }

  addBlog(blog) {
    const newBlog = {
      id: "b_" + Date.now(),
      date: new Date().toISOString().split('T')[0],
      ...blog
    };
    if (!this.data.blogs) {
      this.data.blogs = [];
    }
    this.data.blogs.push(newBlog);
    this.save();
    return newBlog;
  }

  updateBlog(id, blogData) {
    if (!this.data.blogs) return null;
    const index = this.data.blogs.findIndex(b => b.id === id);
    if (index !== -1) {
      this.data.blogs[index] = {
        ...this.data.blogs[index],
        ...blogData
      };
      this.save();
      return this.data.blogs[index];
    }
    return null;
  }

  deleteBlog(id) {
    if (!this.data.blogs) return false;
    const initialLength = this.data.blogs.length;
    this.data.blogs = this.data.blogs.filter(b => b.id !== id);
    this.save();
    return this.data.blogs.length < initialLength;
  }
}

export const db = new FileDatabase();
