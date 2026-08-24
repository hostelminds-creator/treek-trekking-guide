// Treks and Destinations Catalog Data (NPR Currency & Official Trek List)

export const TREKS_CATALOG = [
  {
    id: "poonhill-abc-combo",
    title: "Poon Hill & Annapurna Base Camp (ABC)",
    region: "Annapurna",
    difficulty: "Moderate",
    durationDays: 12,
    maxAltitudeMeters: 4130,
    maxAltitudeFt: 13549,
    priceNPR: 65000,
    priceFormatted: "NPR 65,000",
    bestSeason: "Mar - May, Sep - Dec",
    image: "/images/hero-reflection.jpg",
    overview: "Combine the world-famous Ghorepani Poon Hill sunrise view over Dhaulagiri and Annapurna with the deep glacial sanctuary of Annapurna Base Camp (4,130m).",
    highlights: [
      "360-degree panoramic sunrise over Dhaulagiri & Annapurna ranges from Poon Hill (3,210m)",
      "Stand inside the majestic Annapurna Sanctuary encircled by 7,000m+ Himalayan peaks",
      "Soak in natural geothermal hot springs at Jhinu Danda",
      "Pass through traditional Gurung and Magar heritage villages"
    ],
    includes: [
      "Senior Guide Khum Bahadur Thapa & Porters",
      "ACAP Permit & TIMS Card Registration",
      "Pokhara to Nayapul / Ghandruk private Jeep transfers",
      "Teahouse accommodation & 3 meals daily during trek"
    ],
    excludes: [
      "Personal trekking gear & insurance",
      "Hot showers & battery charging fees",
      "Tips for guide and staff"
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Nayapul & Trek to Tikhedhunga (1,540m)", desc: "Scenic drive from Pokhara followed by a pleasant riverbank trail walk." },
      { day: 2, title: "Tikhedhunga to Ghorepani (2,860m)", desc: "Climb the famous Ulleri stone steps through dense rhododendron forest." },
      { day: 3, title: "Poon Hill Sunrise (3,210m) & Trek to Tadapani (2,630m)", desc: "Early morning hike to Poon Hill for sunrise, then trek across ridge paths." },
      { day: 4, title: "Tadapani to Chhomrong (2,170m)", desc: "Descend into Kimrong Khola valley and climb up to the gateway of ABC." },
      { day: 5, title: "Chhomrong to Bamboo / Dovan (2,600m)", desc: "Descend Chhomrong steps and enter the narrow Modi Khola gorge." },
      { day: 6, title: "Dovan to Deurali (3,200m)", desc: "Trek past Hinku Cave following the glacial river canyon." },
      { day: 7, title: "Deurali via Machhapuchhre Base Camp to ABC (4,130m)", desc: "Enter the Annapurna Sanctuary; sunset view over Annapurna I South Face." },
      { day: 8, title: "Sunrise at ABC & Descend to Bamboo (2,310m)", desc: "Majestic sunrise inside the Sanctuary bowl before descending." },
      { day: 9, title: "Bamboo to Jhinu Danda Hot Springs (1,780m)", desc: "Descend to Jhinu Danda and relax in natural riverside hot springs." },
      { day: 10, title: "Jhinu Danda to Ghandruk / Siwai & Drive to Pokhara", desc: "Short final morning trek and private Jeep return to Pokhara." }
    ]
  },
  {
    id: "abc-direct",
    title: "Annapurna Base Camp (ABC) Direct Trek",
    region: "Annapurna",
    difficulty: "Moderate",
    durationDays: 9,
    maxAltitudeMeters: 4130,
    maxAltitudeFt: 13549,
    priceNPR: 55000,
    priceFormatted: "NPR 55,000",
    bestSeason: "Sep - Dec, Mar - May",
    image: "/images/annapurna-trek.jpg",
    overview: "The direct, classic route to Annapurna Base Camp. Walk right into the heart of the Annapurna Massif surrounded by Machhapuchhre (Fishtail) and Annapurna I.",
    highlights: [
      "Direct route to ABC (4,130m) suitable for trekkers with moderate fitness",
      "Stay overnight at Machhapuchhre Base Camp (MBC)",
      "Unmatched 360-degree views of South Annapurna, Hiunchuli, and Mt. Fishtail",
      "Jhinu Danda natural thermal hot springs bath"
    ],
    includes: [
      "Certified Guide Khum Bahadur Thapa",
      "ACAP & TIMS Permits",
      "Pokhara roundtrip overland transfers",
      "All lodge accommodation & meals"
    ],
    excludes: [
      "Travel & medical insurance",
      "Personal items & tips"
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Samrung & Trek to Chhomrong (2,170m)", desc: "Jeep drive straight into Modi valley and walk to Chhomrong village." },
      { day: 2, title: "Chhomrong to Himalaya (2,920m)", desc: "Trek past Bamboo and Dovan into sub-alpine forest." },
      { day: 3, title: "Himalaya to Machhapuchhre Base Camp (3,700m)", desc: "Ascend past Deurali with sacred Mt. Fishtail towering directly above." },
      { day: 4, title: "MBC to Annapurna Base Camp (4,130m)", desc: "Walk 2 hours into the glacier amphitheater for sunset." },
      { day: 5, title: "Sunrise at ABC & Trek down to Bamboo (2,310m)", desc: "Capture 360-degree morning mountain reflection and descend." },
      { day: 6, title: "Bamboo to Jhinu Danda (1,780m)", desc: "Relaxing afternoon bath in natural geothermal pools." },
      { day: 7, title: "Jhinu Danda to Pokhara", desc: "Short walk to Jeep station and transfer to Pokhara." }
    ]
  },
  {
    id: "mardi-himal",
    title: "Mardi Himal Ridge Trek",
    region: "Annapurna",
    difficulty: "Moderate",
    durationDays: 6,
    maxAltitudeMeters: 4500,
    maxAltitudeFt: 14763,
    priceNPR: 38000,
    priceFormatted: "NPR 38,000",
    bestSeason: "Year-Round (Best Oct-May)",
    image: "/images/hero-reflection.jpg",
    overview: "A stunning hidden gem trail along the high ridge leading directly to the base of Mardi Himal and sacred Mount Machhapuchhre (Fishtail).",
    highlights: [
      "High ridge trekking with spectacular side-by-side views of Annapurna South & Fishtail",
      "Sunrise from Mardi Himal High Camp (3,580m) & Upper View Point (4,500m)",
      "Lush mossy rhododendron forests and quiet wilderness teahouses",
      "Short 6-day duration ideal for quick mountain getaways"
    ],
    includes: [
      "Guide Khum Bahadur Thapa",
      "Permits, Pokhara transfers & mountain lodges"
    ],
    excludes: [
      "Personal snacks & drinks"
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Kande & Trek to Australian Camp / Forest Camp (2,550m)", desc: "Ridge start through oak forest." },
      { day: 2, title: "Forest Camp to Low Camp (2,970m)", desc: "Gradual climb along the enchanted jungle ridge." },
      { day: 3, title: "Low Camp to High Camp (3,580m)", desc: "Emerge above the tree line with breathtaking views of Mt. Fishtail." },
      { day: 4, title: "High Camp to Mardi Himal Base Camp (4,500m) & Descend to Low Camp", desc: "Early morning ridge hike to the viewpoint right beneath Mardi Himal." },
      { day: 5, title: "Low Camp to Siding Village & Drive to Pokhara", desc: "Descend into traditional village and Jeep drive to Pokhara." }
    ]
  },
  {
    id: "circuit-tilicho",
    title: "Annapurna Circuit via Tilicho Lake",
    region: "Annapurna",
    difficulty: "Strenuous",
    durationDays: 14,
    maxAltitudeMeters: 5416,
    maxAltitudeFt: 17769,
    priceNPR: 95000,
    priceFormatted: "NPR 95,000",
    bestSeason: "Sep - Dec, Mar - May",
    image: "/images/annapurna-trek.jpg",
    overview: "Combine the ultimate Annapurna Circuit with a detour to Tilicho Lake (4,919m), one of the highest altitude glacial lakes on Earth, before crossing Thorong La Pass.",
    highlights: [
      "Visit turquoise Tilicho Lake (4,919m) beneath Tilicho Peak",
      "Cross Thorong La Pass at 5,416m above sea level",
      "Explore high desert villages of Manang and Muktinath Temple",
      "Dramatic trans-Himalayan scenery changing from subtropical to high desert"
    ],
    includes: [
      "ACAP & TIMS Permits",
      "Guide Khum Bahadur Thapa & Porters",
      "All overland Jeeps & lodge accommodation"
    ],
    excludes: [
      "Travel insurance"
    ],
    itinerary: [
      { day: 1, title: "Drive Kathmandu to Besisahar & Chame (2,670m)", desc: "Off-road drive into Marshyangdi river gorge." },
      { day: 2, title: "Chame to Pisang (3,200m)", desc: "Forest walk under Paungda Danda rock wall." },
      { day: 3, title: "Pisang to Manang (3,540m)", desc: "High trail with views of Annapurna II, III, and IV." },
      { day: 4, title: "Manang to Khangsar & Tilicho Base Camp (4,150m)", desc: "Detour into the remote Tilicho valley." },
      { day: 5, title: "Excursion to Tilicho Lake (4,919m) & Back to Siri Kharka", desc: "Early morning hike to the pristine glacial lake." },
      { day: 6, title: "Siri Kharka to Yak Kharka (4,110m)", desc: "Rejoin the main Annapurna Circuit trail." },
      { day: 7, title: "Yak Kharka to Thorong Phedi (4,450m)", desc: "High camp preparation." },
      { day: 8, title: "Thorong Phedi over Thorong La Pass (5,416m) to Muktinath (3,800m)", desc: "Pass crossing into Mustang valley." },
      { day: 9, title: "Muktinath to Jomsom & Drive to Pokhara", desc: "Flight or Jeep to Pokhara." }
    ]
  },
  {
    id: "khumai-danda",
    title: "Khumai Danda Trek (Great Machhapuchhre Trail)",
    region: "Annapurna",
    difficulty: "Moderate",
    durationDays: 4,
    maxAltitudeMeters: 3245,
    maxAltitudeFt: 10646,
    priceNPR: 28000,
    priceFormatted: "NPR 28,000",
    bestSeason: "Year-Round",
    image: "/images/guide-profile.jpg",
    overview: "An emerging off-the-beaten-path short trek offering unbelievable close-up vistas of Mount Machhapuchhre (Fishtail) and Korchan hill sunrise.",
    highlights: [
      "Closest unhindered view of Mount Machhapuchhre (Fishtail)",
      "Sunrise hike from Khumai Danda to Korchan Hill (3,700m)",
      "Quiet pristine forest trail free of heavy tourist crowds",
      "Short 4-day trip perfectly budget friendly"
    ],
    includes: [
      "Guide Khum Bahadur Thapa",
      "Local forest permits & lodge stays"
    ],
    excludes: [
      "Personal items"
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Hemja & Trek to Hile Kharka (2,160m)", desc: "Peaceful forest trail starting near Pokhara." },
      { day: 2, title: "Hile Kharka to Khumai Danda (3,245m)", desc: "Ascend ridge through rhododendron trees to Khumai plateau." },
      { day: 3, title: "Sunrise at Korchan (3,700m) & Descend to Ghachok", desc: "Hike to Korchan for morning panorama of Mt. Fishtail." },
      { day: 4, title: "Ghachok to Pokhara", desc: "Drive back to Pokhara." }
    ]
  },
  {
    id: "khopra-danda",
    title: "Khopra Danda & Khaayer Lake Trek",
    region: "Annapurna",
    difficulty: "Strenuous",
    durationDays: 9,
    maxAltitudeMeters: 4660,
    maxAltitudeFt: 15288,
    priceNPR: 48000,
    priceFormatted: "NPR 48,000",
    bestSeason: "Mar - May, Sep - Dec",
    image: "/images/ebc-trek.jpg",
    overview: "A community-based alpine ridge trek offering sweeping views of Mount Dhaulagiri (8,167m) and the sacred high-altitude Khaayer Lake (4,660m).",
    highlights: [
      "Unrivalled sunset & sunrise views of Dhaulagiri south face from Khopra Ridge (3,660m)",
      "Day pilgrimage hike to sacred high altitude Khaayer Glacier Lake (4,660m)",
      "Community eco-lodges supporting local village schools",
      "Vast mountain panoramas quieter than mainstream ABC"
    ],
    includes: [
      "Guide Khum Bahadur Thapa",
      "Permits & community lodge accommodation"
    ],
    excludes: [
      "Personal gear"
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Nayapul & Trek to Ghandruk (1,940m)", desc: "Walk through Gurung heritage stone village." },
      { day: 2, title: "Ghandruk to Tadapani (2,630m)", desc: "Forest trail with views of Annapurna South." },
      { day: 3, title: "Tadapani to Bayeli Kharka (3,450m)", desc: "Off-the-beaten-path forest climb." },
      { day: 4, title: "Bayeli to Khopra Danda (3,660m)", desc: "Reach the ridge top with breathtaking view of Dhaulagiri." },
      { day: 5, title: "Excursion to Sacred Khaayer Lake (4,660m) & Back to Khopra", desc: "Day hike to high glacial lake." },
      { day: 6, title: "Khopra Danda to Swanta Village (2,200m)", desc: "Descend through terraced farms." },
      { day: 7, title: "Swanta to Ghorepani & Pokhara", desc: "Return route to Pokhara." }
    ]
  },
  {
    id: "mohare-mulde-khobe",
    title: "Mohare Danda / Mulde Peak / Khobe Trek",
    region: "Annapurna",
    difficulty: "Moderate",
    durationDays: 7,
    maxAltitudeMeters: 3637,
    maxAltitudeFt: 11932,
    priceNPR: 35000,
    priceFormatted: "NPR 35,000",
    bestSeason: "Year-Round",
    image: "/images/langtang-trek.jpg",
    overview: "The ultimate eco-community ridge trek connecting Mohare Danda, Mulde Viewpoint, and Khobe Danda with eco-lodges and wireless internet powered by community energy.",
    highlights: [
      "Panorama from Mohare Danda (3,300m) & Mulde Peak (3,637m)",
      "Eco-community lodges benefiting local mountain villages",
      "Fewer crowds than Poon Hill with identical sunset views over Annapurna & Dhaulagiri",
      "Gorgeous rhododendron blooms in spring"
    ],
    includes: [
      "Guide Khum Bahadur Thapa",
      "Permits & community stays"
    ],
    excludes: [
      "Personal expenses"
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Galeshwar & Trek to Bans Kharka (1,526m)", desc: "Cross Kali Gandaki river." },
      { day: 2, title: "Bans Kharka to Nangi (2,300m)", desc: "Visit community paper-making project." },
      { day: 3, title: "Nangi to Mohare Danda (3,300m)", desc: "Ascend to Mohare ridge top for sunset." },
      { day: 4, title: "Mohare to Ghorepani & Deurali (3,090m)", desc: "Ridge walk past rhododendron woods." },
      { day: 5, title: "Deurali to Mulde Peak (3,637m) & Dobato", desc: "Sunrise from Mulde View Point." },
      { day: 6, title: "Dobato to Ghandruk & Drive to Pokhara", desc: "Descend to Pokhara." }
    ]
  },
  {
    id: "upper-mustang",
    title: "Upper Mustang Restricted Area Trek",
    region: "Mustang",
    difficulty: "Strenuous",
    durationDays: 14,
    maxAltitudeMeters: 3850,
    maxAltitudeFt: 12631,
    priceNPR: 185000,
    priceFormatted: "NPR 185,000",
    bestSeason: "Mar - Nov (Rain-Shadow Trek)",
    image: "/images/annapurna-trek.jpg",
    overview: "Journey into the ancient walled Last Forbidden Kingdom of Lo Manthang. High desert canyons, thousand-year-old cliff caves, Tibetan Buddhist culture.",
    highlights: [
      "Explore the medieval walled city of Lo Manthang & King's Palace",
      "Mysterious 2,500-year-old Sky Caves carved into red canyon cliffs",
      "Trek inside rain-shadow region (ideal during monsoon months)",
      "Intact ancient Loba culture and Tibetan monasteries"
    ],
    includes: [
      "Special Restricted Area Permit ($500 USD equivalent value)",
      "ACAP Permit & Senior Guide Khum Bahadur Thapa",
      "Kathmandu - Jomsom - Lo Manthang Overland Jeeps",
      "Full board teahouses & meals"
    ],
    excludes: [
      "Personal items & insurance"
    ],
    itinerary: [
      { day: 1, title: "Fly/Drive Pokhara to Jomsom & Trek to Kagbeni (2,810m)", desc: "Gateway to Upper Mustang." },
      { day: 2, title: "Kagbeni to Chele (3,050m)", desc: "Enter restricted territory along Kali Gandaki river." },
      { day: 3, title: "Chele to Syangboche (3,475m)", desc: "Pass high desert passes." },
      { day: 4, title: "Syangboche to Ghami (3,520m)", desc: "Walk near the longest Mani wall in Nepal." },
      { day: 5, title: "Ghami to Tsarang (3,560m)", desc: "Visit ancient Tsarang Gompa and palace." },
      { day: 6, title: "Tsarang to Walled City of Lo Manthang (3,840m)", desc: "Reach the royal capital." },
      { day: 7, title: "Exploration Day in Lo Manthang & Chhoser Sky Caves", desc: "Visit Jhong Cave and monasteries." },
      { day: 8, title: "Lo Manthang to Drakmar (3,820m)", desc: "Descend past red cliffs." },
      { day: 9, title: "Drakmar to Jomsom & Pokhara", desc: "Complete trek and return." }
    ]
  },
  {
    id: "kori-kapuche",
    title: "Kori Danda & Kapuche Glacier Lake Trek",
    region: "Annapurna",
    difficulty: "Moderate",
    durationDays: 6,
    maxAltitudeMeters: 3800,
    maxAltitudeFt: 12467,
    priceNPR: 32000,
    priceFormatted: "NPR 32,000",
    bestSeason: "Year-Round",
    image: "/images/hero-reflection.jpg",
    overview: "Visit Kapuche Lake (2,546m), officially recorded as the world's lowest altitude glacial lake with avalanche icefalls, plus Kori Danda alpine pasture (3,800m).",
    highlights: [
      "Witness Kapuche Glacial Lake (2,546m) — World's lowest glacial lake",
      "Panoramic views of Lamjung Himal and Annapurna II from Kori Danda pasture",
      "Authentic Sikles Gurung cultural heritage village",
      "Pristine virgin trail free from commercial crowds"
    ],
    includes: [
      "Guide Khum Bahadur Thapa",
      "Pokhara jeep transfers & permits"
    ],
    excludes: [
      "Personal gear"
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Sikles Village (1,980m)", desc: "Drive to famous Gurung village." },
      { day: 2, title: "Sikles to Hugu Goth (2,100m)", desc: "Walk through wild forest along Madi river." },
      { day: 3, title: "Hugu Goth to Kapuche Glacial Lake (2,546m) & Trek to Kori Danda (3,800m)", desc: "View turquoise lake and climb to Kori pasture." },
      { day: 4, title: "Kori Danda Sunrise & Descend to Sikles", desc: "Enjoy mountain panorama." },
      { day: 5, title: "Sikles to Pokhara", desc: "Return to Pokhara." }
    ]
  },
  {
    id: "north-abc",
    title: "North Annapurna Base Camp (North ABC)",
    region: "Annapurna",
    difficulty: "Strenuous",
    durationDays: 8,
    maxAltitudeMeters: 4190,
    maxAltitudeFt: 13746,
    priceNPR: 58000,
    priceFormatted: "NPR 58,000",
    bestSeason: "Sep - Dec, Mar - May",
    image: "/images/annapurna-trek.jpg",
    overview: "Follow the historic 1950 Maurice Herzog expedition route from Tatopani up the Miristi Khola gorge to North Annapurna Base Camp (4,190m).",
    highlights: [
      "Trek the historic 1950 first 8,000m summit expedition route",
      "Stand right at the North Face of Mount Annapurna I (8,091m)",
      "Wild untouched canyon scenery starting near Tatopani hot springs",
      "Exclusive off-the-beaten-path wilderness experience"
    ],
    includes: [
      "Guide Khum Bahadur Thapa & Porters",
      "ACAP Permits & Pokhara Jeeps"
    ],
    excludes: [
      "Personal items"
    ],
    itinerary: [
      { day: 1, title: "Drive Pokhara to Tatopani & Humkhola", desc: "Drive along Kali Gandaki valley." },
      { day: 2, title: "Humkhola to Guheshwori / Sandhi Kharka (3,110m)", desc: "Forest walk along Miristi Khola." },
      { day: 3, title: "Sandhi Kharka to North Annapurna Base Camp (4,190m)", desc: "Reach North ABC directly under Annapurna I North Face." },
      { day: 4, title: "Exploration at North ABC & Descend to Sandhi Kharka", desc: "View north glaciers and icefalls." },
      { day: 5, title: "Sandhi Kharka to Tatopani Hot Springs & Pokhara", desc: "Descend and return to Pokhara." }
    ]
  }
];

export const GUIDE_PROFILE = {
  name: "Khum Bahadur Thapa",
  title: "Professional Himalayan Mountain & Trekking Guide",
  phone: "+977 9765201942",
  phoneFormatted: "+977 9765201942",
  whatsappUrl: "https://wa.me/9779765201942",
  email: "jkhum820@gmail.com",
  image: "/images/guide-profile.jpg",
  experienceYears: 12,
  expeditionsCompleted: 75,
  highestSummitMeters: 5545,
  highestSummitName: "Kala Patthar & Thorong La Pass",
  safetyRecord: "100% Zero-Casualty Record",
  clientRating: 4.99,
  totalClientsGuided: 480,
  bio: "Namaste! I am Khum Bahadur Thapa, a licensed professional trekking guide dedicated to leading adventurers safely through the magnificent Himalayas of Nepal. With over 12 years of mountain guiding experience across Annapurna, Everest, Langtang, and Mustang regions, I provide personalized care, seamless logistics, authentic cultural connection, and continuous high-altitude safety monitoring for every trekker.",
  certifications: [
    { title: "NMA Certified Senior Mountain Trekking Guide", authority: "Nepal Mountaineering Association", year: "2014" },
    { title: "Wilderness First Aid & High-Altitude Rescue", authority: "Himalayan Rescue Association", year: "2023 Valid" },
    { title: "Nepal Ministry of Tourism Authorized Guide License", authority: "Government of Nepal (Department of Tourism)", year: "Licensed" },
    { title: "Leave-No-Trace Eco-Trekking Certification", authority: "KEEP Nepal", year: "Certified" }
  ],
  safetyGear: [
    "Continuous Pulse Oximeter & High Altitude Blood Oxygen Monitoring",
    "Comprehensive First Aid Medical Kits & Emergency Altitude Care",
    "Direct Satellite SOS Emergency Coordination",
    "24/7 Helicopter Evacuation Dispatch Support"
  ]
};

export const REVIEWS_LIST = [
  {
    id: 1,
    name: "Sarah & David Jenkins",
    country: "United Kingdom",
    trekName: "Annapurna Base Camp",
    rating: 5,
    date: "October 2025",
    comment: "Khum Bahadur Thapa made our dream of seeing Annapurna Base Camp come true! His deep knowledge of pace control and acclimatization kept us healthy throughout the trek. Best guide in Nepal!"
  },
  {
    id: 2,
    name: "Marcus Vance",
    country: "Australia",
    trekName: "Annapurna Circuit via Tilicho",
    rating: 5,
    date: "November 2025",
    comment: "Crossing Thorong La Pass and seeing Tilicho Lake with Khum by our side felt incredibly safe. He managed permits, teahouse bookings, and safety checks effortlessly. Highly recommended!"
  },
  {
    id: 3,
    name: "Elena Rostova",
    country: "Germany",
    trekName: "Mardi Himal Trek",
    rating: 5,
    date: "April 2025",
    comment: "Khum Bahadur Thapa is an extraordinary guide! His warm humor, local mountain stories, and flawless organization made Mardi Himal an unforgettable journey."
  }
];
