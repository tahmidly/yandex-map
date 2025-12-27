export type PlaceCategory =
  | "hospital"
  | "restaurant"
  | "shopping"
  | "tourist"
  | "school"
  | "hotel"
  | "park"
  | "museum";

export interface Place {
  id: string;
  name: string;
  category: PlaceCategory;
  coordinates: [number, number];
  address?: string; // Added address
  rating?: number;  // Added rating
}

export const categoryColors: Record<PlaceCategory, string> = {
  hospital: "#FF4444",
  restaurant: "#FF8C00",
  shopping: "#9C27B0",
  tourist: "#2196F3",
  school: "#4CAF50",
  hotel: "#FF69B4",
  park: "#8BC34A",
  museum: "#795548",
};

export const categoryIcons: Record<PlaceCategory, string> = {
  hospital: "🏥",
  restaurant: "🍽️",
  shopping: "🛍️",
  tourist: "🗼",
  school: "🏫",
  hotel: "🏨",
  park: "🌳",
  museum: "🏛️",
};

export const categoryLabels: Record<PlaceCategory, string> = {
  hospital: "Hospital",
  restaurant: "Restaurant",
  shopping: "Shopping Mall",
  tourist: "Tourist Place",
  school: "School",
  hotel: "Hotel",
  park: "Park",
  museum: "Museum",
};

// Helper to generate random coordinates around Moscow center
function randomCoord(base: number, variation: number): number {
  return base + (Math.random() - 0.5) * variation;
}

const MOSCOW_CENTER_LAT = 55.751574;
const MOSCOW_CENTER_LON = 37.573856;
const LAT_VARIATION = 0.15; // Roughly 15-20km spread
const LON_VARIATION = 0.25;

// Generating ~100 places
export const places: Place[] = [
    // Hospitals (12)
    { id: "h1", name: "Sklifosovsky Institute", category: "hospital", coordinates: [55.7725, 37.6322], address: "Bolshaya Sukharevskaya Square, 3", rating: 4.8 },
    { id: "h2", name: "Botkin Hospital", category: "hospital", coordinates: [55.7877, 37.5558], address: "2-y Botkinskiy Proyezd, 5", rating: 4.6 },
    { id: "h3", name: "Pirogov Clinic", category: "hospital", coordinates: [55.7958, 37.5858], address: "Nizhnyaya Pervomayskaya, 70", rating: 4.5 },
    { id: "h4", name: "Konchalovsky Hospital", category: "hospital", coordinates: [55.9961, 37.2053], address: "Kashtanvaya Alleya, 2", rating: 4.2 }, // Zelenograd, slightly far but ok
    { id: "h5", name: "Morozov Children's Hospital", category: "hospital", coordinates: [55.7264, 37.6186], address: "4-y Dobryninskiy Per., 1", rating: 4.9 },
    { id: "h6", name: "GKB 4", category: "hospital", coordinates: [55.7075, 37.6258], address: "Pavlovskaya Ulitsa, 25", rating: 4.3 },
    { id: "h7", name: "GKB 15", category: "hospital", coordinates: [55.7539, 37.8183], address: "Veshnyakovskaya Ulitsa, 23", rating: 4.4 },
    { id: "h8", name: "GKB 23", category: "hospital", coordinates: [55.7483, 37.6533], address: "Yauzskaya Ulitsa, 11", rating: 4.2 },
    { id: "h9", name: "GKB 67", category: "hospital", coordinates: [55.7667, 37.4583], address: "Ulitsa Salyama Adilya, 2", rating: 4.5 },
    { id: "h10", name: "GKB 52", category: "hospital", coordinates: [55.7944, 37.4722], address: "Pekhotnaya Ulitsa, 3", rating: 4.7 },
    { id: "h11", name: "GKB 20", category: "hospital", coordinates: [55.8597, 37.6631], address: "Lenskaya Ulitsa, 15", rating: 4.1 },
    { id: "h12", name: "GKB 31", category: "hospital", coordinates: [55.6889, 37.5028], address: "Ulitsa Lobachevskogo, 42", rating: 4.6 },

    // Restaurants (20)
    { id: "r1", name: "White Rabbit", category: "restaurant", coordinates: [55.7481, 37.5833], address: "Smolenskaya Square, 3", rating: 4.9 },
    { id: "r2", name: "Café Pushkin", category: "restaurant", coordinates: [55.7644, 37.6056], address: "Tverskoy Blvd, 26A", rating: 4.8 },
    { id: "r3", name: "Dr. Zhivago", category: "restaurant", coordinates: [55.7567, 37.6133], address: "Mokhovaya St, 15/1", rating: 4.7 },
    { id: "r4", name: "Turandot", category: "restaurant", coordinates: [55.7656, 37.6089], address: "Tverskoy Blvd, 26", rating: 4.8 },
    { id: "r5", name: "Shinok", category: "restaurant", coordinates: [55.7558, 37.5611], address: "Ulitsa 1905 Goda, 2", rating: 4.6 },
    { id: "r6", name: "Erwin", category: "restaurant", coordinates: [55.7508, 37.5661], address: "Kutuzovsky Ave, 2/1", rating: 4.7 },
    { id: "r7", name: "LavkaLavka", category: "restaurant", coordinates: [55.7681, 37.6186], address: "Petrovka St, 21", rating: 4.5 },
    { id: "r8", name: "Voronezh", category: "restaurant", coordinates: [55.7442, 37.5983], address: "Prechistenka St, 4", rating: 4.6 },
    { id: "r9", name: "Uilliam's", category: "restaurant", coordinates: [55.7633, 37.5933], address: "Malaya Bronnaya St, 20A", rating: 4.5 },
    { id: "r10", name: "Mari Vanna", category: "restaurant", coordinates: [55.7653, 37.5958], address: "Spiridonyevsky Ln, 10A", rating: 4.7 },
    { id: "r11", name: "Probka on Tsvetnoy", category: "restaurant", coordinates: [55.7700, 37.6208], address: "Tsvetnoy Blvd, 2", rating: 4.6 },
    { id: "r12", name: "Savva", category: "restaurant", coordinates: [55.7583, 37.6242], address: "Teatralny Drive, 2", rating: 4.8 },
    { id: "r13", name: "Bolshoi", category: "restaurant", coordinates: [55.7606, 37.6183], address: "Petrovka St, 3/6", rating: 4.7 },
    { id: "r14", name: "Vogue Cafe", category: "restaurant", coordinates: [55.7628, 37.6167], address: "Kuznetsky Most St, 7", rating: 4.5 },
    { id: "r15", name: "Sirena", category: "restaurant", coordinates: [55.7692, 37.6331], address: "Bolshaya Spasskaya St, 15", rating: 4.6 },
    { id: "r16", name: "CDL", category: "restaurant", coordinates: [55.7581, 37.5878], address: "Povarskaya St, 50/53", rating: 4.8 },
    { id: "r17", name: "Matryoshka", category: "restaurant", coordinates: [55.7486, 37.5664], address: "Kutuzovsky Ave, 2/1", rating: 4.6 },
    { id: "r18", name: "Ruski", category: "restaurant", coordinates: [55.7494, 37.5372], address: "1st Krasnogvardeysky Pr., 21", rating: 4.8 },
    { id: "r19", name: "Selfie", category: "restaurant", coordinates: [55.7589, 37.5817], address: "Novinskiy Blvd, 31", rating: 4.7 },
    { id: "r20", name: "Boston Seafood & Bar", category: "restaurant", coordinates: [55.7822, 37.5861], address: "Lesnaya St, 7", rating: 4.6 },

    // Shopping Malls (15)
    { id: "s1", name: "GUM", category: "shopping", coordinates: [55.7547, 37.6214], address: "Red Square, 3", rating: 4.9 },
    { id: "s2", name: "TSUM", category: "shopping", coordinates: [55.7617, 37.6194], address: "Petrovka St, 2", rating: 4.8 },
    { id: "s3", name: "Aviapark", category: "shopping", coordinates: [55.7906, 37.5311], address: "Khodynskiy Blvd, 4", rating: 4.7 },
    { id: "s4", name: "Afimall City", category: "shopping", coordinates: [55.7492, 37.5397], address: "Presnenskaya Nab., 2", rating: 4.6 },
    { id: "s5", name: "Metropolis", category: "shopping", coordinates: [55.8236, 37.4975], address: "Leningradskoye Hwy, 16A", rating: 4.7 },
    { id: "s6", name: "European Mall", category: "shopping", coordinates: [55.7447, 37.5681], address: "Kiyevsky Station Square, 2", rating: 4.6 },
    { id: "s7", name: "Atrium", category: "shopping", coordinates: [55.7569, 37.6583], address: "Zemlyanoy Val St, 33", rating: 4.5 },
    { id: "s8", name: "Vegas Crocus City", category: "shopping", coordinates: [55.8258, 37.3878], address: "MKAD, 66km", rating: 4.6 },
    { id: "s9", name: "Columbus", category: "shopping", coordinates: [55.6122, 37.6067], address: "Kirovogradskaya St, 13A", rating: 4.4 },
    { id: "s10", name: "MEGA Belaya Dacha", category: "shopping", coordinates: [55.6567, 37.8428], address: "1st Pokrovsky Proyezd, 5", rating: 4.6 },
    { id: "s11", name: "Oceania", category: "shopping", coordinates: [55.7281, 37.4764], address: "Kutuzovsky Ave, 57", rating: 4.5 },
    { id: "s12", name: "Riviera", category: "shopping", coordinates: [55.7058, 37.6406], address: "Avtozavodskaya St, 18", rating: 4.4 },
    { id: "s13", name: "Vegas Kashirskoe", category: "shopping", coordinates: [55.5861, 37.7222], address: "MKAD, 24km", rating: 4.6 },
    { id: "s14", name: "Outlet Village Belaya Dacha", category: "shopping", coordinates: [55.6667, 37.8583], address: "Novoryazanskoye Hwy, 8", rating: 4.5 },
    { id: "s15", name: "Tsvetnoy Central Market", category: "shopping", coordinates: [55.7708, 37.6200], address: "Tsvetnoy Blvd, 15", rating: 4.6 },

    // Tourist Places (15)
    { id: "t1", name: "Red Square", category: "tourist", coordinates: [55.7539, 37.6208], address: "Red Square", rating: 5.0 },
    { id: "t2", name: "The Kremlin", category: "tourist", coordinates: [55.7520, 37.6175], address: "Kremlin", rating: 4.9 },
    { id: "t3", name: "St. Basil's Cathedral", category: "tourist", coordinates: [55.7525, 37.6231], address: "Red Square, 2", rating: 4.9 },
    { id: "t4", name: "Bolshoi Theatre", category: "tourist", coordinates: [55.7603, 37.6186], address: "Teatralny Drive, 1", rating: 4.9 },
    { id: "t5", name: "Cathedral of Christ the Saviour", category: "tourist", coordinates: [55.7447, 37.6053], address: "Volkhonka St, 15", rating: 4.8 },
    { id: "t6", name: "VDNKh", category: "tourist", coordinates: [55.8267, 37.6375], address: "Prospekt Mira, 119", rating: 4.8 },
    { id: "t7", name: "Moscow Zoo", category: "tourist", coordinates: [55.7622, 37.5772], address: "Bolshaya Gruzinskaya St, 1", rating: 4.7 },
    { id: "t8", name: "Ostankino Tower", category: "tourist", coordinates: [55.8197, 37.6117], address: "Akademika Koroleva St, 15", rating: 4.6 },
    { id: "t9", name: "Novodevichy Convent", category: "tourist", coordinates: [55.7258, 37.5544], address: "Novodevichy Passage, 1", rating: 4.8 },
    { id: "t10", name: "Sparrow Hills", category: "tourist", coordinates: [55.7100, 37.5450], address: "Kosygina St", rating: 4.8 },
    { id: "t11", name: "Kolomenskoye", category: "tourist", coordinates: [55.6694, 37.6667], address: "Andropova Ave, 39", rating: 4.7 },
    { id: "t12", name: "Tsaritsyno Museum-Reserve", category: "tourist", coordinates: [55.6144, 37.6833], address: "Dolskaya St, 1", rating: 4.8 },
    { id: "t13", name: "Izmailovo Kremlin", category: "tourist", coordinates: [55.7944, 37.7506], address: "Izmaylovskoye Hwy, 73Zh", rating: 4.6 },
    { id: "t14", name: "Victory Park", category: "tourist", coordinates: [55.7317, 37.5050], address: "Bratyev Fonchenko St, 7", rating: 4.7 },
    { id: "t15", name: "Moscow Planetarium", category: "tourist", coordinates: [55.7614, 37.5833], address: "Sadovaya-Kudrinskaya St, 5", rating: 4.6 },

    // Schools/Universities (12)
    { id: "sc1", name: "Lomonosov Moscow State University", category: "school", coordinates: [55.7028, 37.5308], address: "Leninskie Gory, 1", rating: 4.9 },
    { id: "sc2", name: "Bauman Moscow State Technical University", category: "school", coordinates: [55.7658, 37.6850], address: "2-ya Baumanskaya St, 5", rating: 4.7 },
    { id: "sc3", name: "Higher School of Economics", category: "school", coordinates: [55.7533, 37.6339], address: "Myasnitskaya St, 20", rating: 4.6 },
    { id: "sc4", name: "MGIMO", category: "school", coordinates: [55.6736, 37.4939], address: "Vernadskogo Ave, 76", rating: 4.7 },
    { id: "sc5", name: "MIPT", category: "school", coordinates: [55.9306, 37.5203], address: "Institutskiy Per., 9", rating: 4.8 },
    { id: "sc6", name: "RUDN University", category: "school", coordinates: [55.6517, 37.5058], address: "Miklukho-Maklaya St, 6", rating: 4.5 },
    { id: "sc7", name: "Plekhanov Russian University of Economics", category: "school", coordinates: [55.7275, 37.6289], address: "Stremyanny Lane, 36", rating: 4.5 },
    { id: "sc8", name: "Sechenov University", category: "school", coordinates: [55.7278, 37.5750], address: "Trubetskaya St, 8", rating: 4.6 },
    { id: "sc9", name: "British International School", category: "school", coordinates: [55.8194, 37.5144], address: "Priorova St, 9", rating: 4.4 },
    { id: "sc10", name: "Moscow School 57", category: "school", coordinates: [55.7508, 37.5958], address: "Malyy Znamenskiy Lane, 7", rating: 4.8 },
    { id: "sc11", name: "Letovo School", category: "school", coordinates: [55.5678, 37.3697], address: "Letovo", rating: 4.9 },
    { id: "sc12", name: "AESC MSU", category: "school", coordinates: [55.7225, 37.4658], address: "Kremenchugskaya St, 11", rating: 4.7 },

    // Hotels (12)
    { id: "ho1", name: "The Ritz-Carlton", category: "hotel", coordinates: [55.7572, 37.6156], address: "Tverskaya St, 3", rating: 4.9 },
    { id: "ho2", name: "Four Seasons Hotel", category: "hotel", coordinates: [55.7567, 37.6178], address: "Okhotny Ryad St, 2", rating: 4.9 },
    { id: "ho3", name: "Hotel Metropol", category: "hotel", coordinates: [55.7583, 37.6194], address: "Teatralny Drive, 2", rating: 4.8 },
    { id: "ho4", name: "Hotel Baltschug Kempinski", category: "hotel", coordinates: [55.7483, 37.6289], address: "Balchug St, 1", rating: 4.8 },
    { id: "ho5", name: "Lotte Hotel", category: "hotel", coordinates: [55.7497, 37.5850], address: "Novinskiy Blvd, 8", rating: 4.9 },
    { id: "ho6", name: "Radisson Collection Hotel", category: "hotel", coordinates: [55.7522, 37.5656], address: "Kutuzovsky Ave, 2/1", rating: 4.8 },
    { id: "ho7", name: "St. Regis Moscow Nikolskaya", category: "hotel", coordinates: [55.7592, 37.6256], address: "Nikolskaya St, 12", rating: 4.8 },
    { id: "ho8", name: "Hotel National", category: "hotel", coordinates: [55.7564, 37.6142], address: "Mokhovaya St, 15/1", rating: 4.7 },
    { id: "ho9", name: "Ararat Park Hyatt", category: "hotel", coordinates: [55.7606, 37.6214], address: "Neglinnaya St, 4", rating: 4.8 },
    { id: "ho10", name: "Savoy", category: "hotel", coordinates: [55.7611, 37.6242], address: "Rozhdestvenka St, 3/6", rating: 4.6 },
    { id: "ho11", name: "Swissôtel Krasnye Holmy", category: "hotel", coordinates: [55.7333, 37.6433], address: "Kosmodamianskaya Nab., 52", rating: 4.7 },
    { id: "ho12", name: "Hilton Moscow Leningradskaya", category: "hotel", coordinates: [55.7767, 37.6536], address: "Kalanchevskaya St, 21/40", rating: 4.5 },

    // Parks (10)
    { id: "p1", name: "Gorky Park", category: "park", coordinates: [55.7314, 37.6033], address: "Krymsky Val, 9", rating: 4.8 },
    { id: "p2", name: "Zaryadye Park", category: "park", coordinates: [55.7508, 37.6278], address: "Varvarka St, 6", rating: 4.7 },
    { id: "p3", name: "Sokolniki Park", category: "park", coordinates: [55.7953, 37.6769], address: "Sokolnichesky Val St, 1", rating: 4.7 },
    { id: "p4", name: "Aptekarskiy Ogorod", category: "park", coordinates: [55.7797, 37.6353], address: "Prospekt Mira, 26", rating: 4.8 },
    { id: "p5", name: "Hermitage Garden", category: "park", coordinates: [55.7708, 37.6083], address: "Karetny Ryad St, 3", rating: 4.7 },
    { id: "p6", name: "Muzeon Park of Arts", category: "park", coordinates: [55.7347, 37.6081], address: "Krymsky Val, 2", rating: 4.7 },
    { id: "p7", name: "Neskuchny Garden", category: "park", coordinates: [55.7192, 37.5856], address: "Leninsky Ave, 30", rating: 4.7 },
    { id: "p8", name: "Filevsky Park", category: "park", coordinates: [55.7483, 37.4783], address: "Bolshaya Filyovskaya St", rating: 4.6 },
    { id: "p9", name: "Izmaylovsky Park", category: "park", coordinates: [55.7828, 37.7667], address: "Alleya Bolshogo Kruga, 7", rating: 4.6 },
    { id: "p10", name: "Krasnaya Presnya Park", category: "park", coordinates: [55.7539, 37.5458], address: "Mantulinskaya St, 5", rating: 4.6 },

    // Museums (10)
    { id: "m1", name: "The State Tretyakov Gallery", category: "museum", coordinates: [55.7414, 37.6203], address: "Lavrushinsky Ln, 10", rating: 4.8 },
    { id: "m2", name: "Pushkin State Museum of Fine Arts", category: "museum", coordinates: [55.7472, 37.6050], address: "Volkhonka St, 12", rating: 4.8 },
    { id: "m3", name: "State Historical Museum", category: "museum", coordinates: [55.7553, 37.6178], address: "Red Square, 1", rating: 4.8 },
    { id: "m4", name: "Garage Museum of Contemporary Art", category: "museum", coordinates: [55.7275, 37.6014], address: "Krymsky Val, 9", rating: 4.6 },
    { id: "m5", name: "Cosmonautics Museum", category: "museum", coordinates: [55.8231, 37.6397], address: "Prospekt Mira, 111", rating: 4.7 },
    { id: "m6", name: "Multimedia Art Museum", category: "museum", coordinates: [55.7417, 37.5992], address: "Ostozhenka St, 16", rating: 4.6 },
    { id: "m7", name: "Darwin Museum", category: "museum", coordinates: [55.6908, 37.5614], address: "Vavilova St, 57", rating: 4.8 },
    { id: "m8", name: "Jewish Museum and Tolerance Center", category: "museum", coordinates: [55.7889, 37.6053], address: "Obraztsova St, 11", rating: 4.8 },
    { id: "m9", name: "Museum of Moscow", category: "museum", coordinates: [55.7369, 37.5925], address: "Zubovsky Blvd, 2", rating: 4.5 },
    { id: "m10", name: "Armoury Chamber", category: "museum", coordinates: [55.7494, 37.6133], address: "Kremlin", rating: 4.9 },
];
