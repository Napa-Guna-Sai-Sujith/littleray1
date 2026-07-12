import { db } from "./index";
import {
  states,
  cities,
  users,
  portfolioProjects,
  testimonials,
  blogPosts,
  products,
  leads,
  quotes,
  waitlistSignups,
  roomPhotos,
  notificationLogs,
} from "./schema";

export async function runSeed() {
  console.log("Seeding Little Ray Interio database...");

  // Clear existing data in reverse dependency order
  await db.delete(notificationLogs);
  await db.delete(roomPhotos);
  await db.delete(waitlistSignups);
  await db.delete(quotes);
  await db.delete(leads);
  await db.delete(products);
  await db.delete(blogPosts);
  await db.delete(testimonials);
  await db.delete(portfolioProjects);
  await db.delete(cities);
  await db.delete(states);
  await db.delete(users);

  // 1. Seed Users (Admin, Designer, Sales, Customer)
  const [adminUser, designerUser, salesUser, customerUser] = await db
    .insert(users)
    .values([
      {
        name: "Rayna Varma (Head of Operations)",
        email: "admin@littleray.in",
        passwordHash: "admin123",
        phone: "+91 98490 12345",
        role: "admin",
        avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80",
      },
      {
        name: "Aditya Rao (Lead Principal Designer)",
        email: "designer@littleray.in",
        passwordHash: "designer123",
        phone: "+91 98490 23456",
        role: "designer",
        avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      },
      {
        name: "Karthik Reddy (Regional Expansion Director)",
        email: "sales@littleray.in",
        passwordHash: "sales123",
        phone: "+91 98490 34567",
        role: "sales",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
      },
      {
        name: "Sneha & Vikram K.",
        email: "demo@littleray.in",
        passwordHash: "demo123",
        phone: "+91 91234 56789",
        role: "customer",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
      },
    ])
    .returning();

  // 2. Seed States (Telangana live, AP & Karnataka coming_soon)
  const [telangana, andhra, karnataka] = await db
    .insert(states)
    .values([
      {
        name: "Telangana",
        slug: "telangana",
        status: "live",
        launchQuarter: "Live & Active",
        baseMultiplier: 1.0,
        description:
          "Our flagship operations with end-to-end execution, local modular factories in Jubilee Hills & Hyderabad tech corridors, and 14-day rapid design turnarounds.",
      },
      {
        name: "Andhra Pradesh",
        slug: "andhra-pradesh",
        status: "coming_soon",
        launchQuarter: "Q3 2026",
        baseMultiplier: 0.96,
        description:
          "Expanding our warm interior craftsmanship along the coast and capital region. Experience center launching in Vijayawada & Vizag.",
      },
      {
        name: "Karnataka",
        slug: "karnataka",
        status: "coming_soon",
        launchQuarter: "Q4 2026",
        baseMultiplier: 1.08,
        description:
          "Bringing Little Ray's bespoke modular engineering and warm aesthetic to Bengaluru tech hubs, Mysuru heritage villas, and coastal Karnataka.",
      },
    ])
    .returning();

  // 3. Seed Cities (6 in Telangana, 4 in AP, 4 in Karnataka)
  const insertedCities = await db
    .insert(cities)
    .values([
      // Telangana (Live)
      {
        stateId: telangana.id,
        name: "Hyderabad",
        slug: "hyderabad",
        status: "live",
        isFeatured: true,
        heroTagline: "Elevating luxury apartments across Gachibowli, Jubilee Hills & Kokapet with warm bespoke modular interiors.",
        address: "Little Ray Studio, Plot 42, Road No. 36, Jubilee Hills, Hyderabad - 500033",
        phone: "+91 40 4850 9900",
        designerCount: 24,
      },
      {
        stateId: telangana.id,
        name: "Secunderabad",
        slug: "secunderabad",
        status: "live",
        isFeatured: true,
        heroTagline: "Modernizing heritage bungalows and modern condos across Cantonment & Sainikpuri.",
        address: "Experience Hub, SD Road, Secunderabad - 500003",
        phone: "+91 40 4850 9901",
        designerCount: 8,
      },
      {
        stateId: telangana.id,
        name: "Warangal",
        slug: "warangal",
        status: "live",
        isFeatured: true,
        heroTagline: "Premium turnkey home interiors combining Kakatiya heritage warmth with European modular precision.",
        address: "Subedari Main Road, Hanamkonda, Warangal - 506001",
        phone: "+91 870 245 8811",
        designerCount: 6,
      },
      {
        stateId: telangana.id,
        name: "Karimnagar",
        slug: "karimnagar",
        status: "live",
        isFeatured: false,
        heroTagline: "Custom modular kitchens and luxury living rooms for modern independent villas in Karimnagar.",
        address: "Collectorate Road, Karimnagar - 505001",
        phone: "+91 878 223 4410",
        designerCount: 5,
      },
      {
        stateId: telangana.id,
        name: "Nizamabad",
        slug: "nizamabad",
        status: "live",
        isFeatured: false,
        heroTagline: "Bespoke carpentry and warm lighting aesthetics crafted right in Nizamabad.",
        address: "Kanthi Nagar Main Road, Nizamabad - 503001",
        phone: "+91 846 222 9001",
        designerCount: 4,
      },
      {
        stateId: telangana.id,
        name: "Khammam",
        slug: "khammam",
        status: "live",
        isFeatured: false,
        heroTagline: "Bringing metropolitan interior design excellence and 10-year warranty modular setups to Khammam.",
        address: "Wyra Road, Beside PSR Mall, Khammam - 507001",
        phone: "+91 874 225 3300",
        designerCount: 4,
      },
      // Andhra Pradesh (Coming Soon)
      {
        stateId: andhra.id,
        name: "Vijayawada",
        slug: "vijayawada",
        status: "coming_soon",
        isFeatured: true,
        heroTagline: "Coming soon to Benz Circle & MG Road! Sign up for early bird design fee waivers.",
        address: "Flagship Experience Center Launching Q3 2026, Benz Circle, Vijayawada",
        phone: "+91 866 244 0000",
        designerCount: 12,
      },
      {
        stateId: andhra.id,
        name: "Visakhapatnam",
        slug: "visakhapatnam",
        status: "coming_soon",
        isFeatured: true,
        heroTagline: "Coastal luxury living across Siripuram, Rushikonda & Beach Road. Join the Vizag VIP priority list.",
        address: "Siripuram Junction Studio, Launching Q3 2026, Visakhapatnam",
        phone: "+91 891 270 1100",
        designerCount: 10,
      },
      {
        stateId: andhra.id,
        name: "Guntur",
        slug: "guntur",
        status: "coming_soon",
        isFeatured: false,
        heroTagline: "Bespoke home interiors for upcoming residential societies in Guntur & Amaravati corridor.",
        address: "Arundelpet Main Road, Launching Q3 2026, Guntur",
        phone: "+91 863 222 5500",
        designerCount: 6,
      },
      {
        stateId: andhra.id,
        name: "Tirupati",
        slug: "tirupati",
        status: "coming_soon",
        isFeatured: false,
        heroTagline: "Serene, divine & functional home interiors crafted with sustainable teak and warm stone finishes.",
        address: "Renigunta Road Studio, Launching Q4 2026, Tirupati",
        phone: "+91 877 228 9000",
        designerCount: 5,
      },
      // Karnataka (Coming Soon)
      {
        stateId: karnataka.id,
        name: "Bengaluru",
        slug: "bengaluru",
        status: "coming_soon",
        isFeatured: true,
        heroTagline: "Smart space-saving interiors and warm luxury vibes across Indiranagar, Whitefield & HSR Layout.",
        address: "Flagship Design Studio Launching Q4 2026, 100 Feet Road, Indiranagar, Bengaluru",
        phone: "+91 80 4110 8800",
        designerCount: 30,
      },
      {
        stateId: karnataka.id,
        name: "Mysuru",
        slug: "mysuru",
        status: "coming_soon",
        isFeatured: false,
        heroTagline: "Blending royal heritage woodwork with contemporary German modular fittings for Mysuru homes.",
        address: "Gokulam 3rd Stage, Launching Q4 2026, Mysuru",
        phone: "+91 821 241 2200",
        designerCount: 6,
      },
      {
        stateId: karnataka.id,
        name: "Mangaluru",
        slug: "mangaluru",
        status: "coming_soon",
        isFeatured: false,
        heroTagline: "Moisture-resistant, high-durability coastal interiors tailored for Mangaluru humidity and aesthetics.",
        address: "Kadri Hills Studio, Launching Q1 2027, Mangaluru",
        phone: "+91 824 244 5500",
        designerCount: 5,
      },
      {
        stateId: karnataka.id,
        name: "Hubli",
        slug: "hubli",
        status: "coming_soon",
        isFeatured: false,
        heroTagline: "Premium end-to-end home execution for North Karnataka's fastest-growing residential hubs.",
        address: "Vidya Nagar Main Road, Launching Q1 2027, Hubli",
        phone: "+91 836 237 0000",
        designerCount: 4,
      },
    ])
    .returning();

  const hyd = insertedCities.find((c) => c.slug === "hyderabad")!;
  const sec = insertedCities.find((c) => c.slug === "secunderabad")!;
  const war = insertedCities.find((c) => c.slug === "warangal")!;
  const kar = insertedCities.find((c) => c.slug === "karimnagar")!;
  const niz = insertedCities.find((c) => c.slug === "nizamabad")!;
  const kha = insertedCities.find((c) => c.slug === "khammam")!;

  // 4. Seed Portfolio Projects across live & upcoming styles
  await db.insert(portfolioProjects).values([
    {
      title: "The Warm Earthy Sanctuary at Kokapet",
      slug: "warm-earthy-sanctuary-kokapet",
      cityId: hyd.id,
      stateId: telangana.id,
      roomType: "Full Home",
      style: "Warm Earthy",
      description:
        "A 3,400 sq. ft. luxury apartment in My Home Avatar transformed with fluted oak accents, terracotta feature walls, warm cove lighting, and seamless German modular storage. Every space was crafted to reflect calm sophistication.",
      beforeImageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&auto=format&fit=crop&q=80",
      ],
      budget: "₹24.5 Lakhs",
      durationDays: 48,
      isFeatured: true,
      aiTags: ["#AmberWarmth", "#FlutedOak", "#TerracottaAccents", "#BespokeLiving", "#KokapetLuxury"],
    },
    {
      title: "Scandinavian Minimalist Kitchen in Jubilee Hills",
      slug: "scandinavian-minimalist-kitchen-jubilee-hills",
      cityId: hyd.id,
      stateId: telangana.id,
      roomType: "Kitchen",
      style: "Scandi Minimal",
      description:
        "Featuring anti-scratch matte sage green cabinetry, pure Calacatta quartz countertops, integrated breakfast peninsula, and touch-to-open Blum lift systems. Designed for a gourmet chef who values clutter-free serenity.",
      beforeImageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop&q=80",
      ],
      budget: "₹6.8 Lakhs",
      durationDays: 35,
      isFeatured: true,
      aiTags: ["#ScandiKitchen", "#SageMatte", "#BlumHardware", "#QuartzIsland", "#MinimalistClean"],
    },
    {
      title: "Modern Luxury Living Room in Sainikpuri",
      slug: "modern-luxury-living-room-sainikpuri",
      cityId: sec.id,
      stateId: telangana.id,
      roomType: "Living Room",
      style: "Modern Luxury",
      description:
        "A double-height living room featuring book-matched Italian marble TV paneling, brass profile inlay strips, velvet lounge seating, and a custom blown-glass chandelier.",
      beforeImageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=80",
      ],
      budget: "₹12.0 Lakhs",
      durationDays: 40,
      isFeatured: true,
      aiTags: ["#BookmatchedMarble", "#BrassInlay", "#DoubleHeight", "#VelvetLounge", "#SecunderabadVibe"],
    },
    {
      title: "Heritage Contemporary Villa in Hanamkonda, Warangal",
      slug: "heritage-contemporary-villa-warangal",
      cityId: war.id,
      stateId: telangana.id,
      roomType: "Full Home",
      style: "Traditional Contemporary",
      description:
        "Reinterpreting traditional Kakatiya brass motifs and carved teakwood swings with ultra-modern smart lighting schedules and hidden modular wardrobes across a 4-bedroom villa.",
      beforeImageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&auto=format&fit=crop&q=80",
      ],
      budget: "₹28.0 Lakhs",
      durationDays: 55,
      isFeatured: true,
      aiTags: ["#KakatiyaMotifs", "#TeakwoodCraft", "#SmartLighting", "#WarangalVilla", "#TraditionalWarmth"],
    },
    {
      title: "The Zen Master Bedroom Suite in Gachibowli",
      slug: "zen-master-bedroom-gachibowli",
      cityId: hyd.id,
      stateId: telangana.id,
      roomType: "Master Bedroom",
      style: "Warm Earthy",
      description:
        "Designed around restful circadian lighting, an upholstered acoustic headboard with integrated nightstand docks, and a walk-in wardrobe with smoked glass sliding doors.",
      beforeImageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=800&auto=format&fit=crop&q=80",
      ],
      budget: "₹9.2 Lakhs",
      durationDays: 30,
      isFeatured: true,
      aiTags: ["#SmokedGlassWardrobe", "#AcousticHeadboard", "#CircadianLED", "#GachibowliHome", "#ZenBedroom"],
    },
    {
      title: "Artisanal Modular Living in Karimnagar",
      slug: "artisanal-modular-living-karimnagar",
      cityId: kar.id,
      stateId: telangana.id,
      roomType: "Living Room",
      style: "Warm Earthy",
      description:
        "Combining local stone cladding with warm ash-grained laminate console units, fluted TV backdrops, and acoustic ceiling baffles for perfect family movie nights.",
      beforeImageUrl: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&auto=format&fit=crop&q=80"],
      budget: "₹7.5 Lakhs",
      durationDays: 35,
      isFeatured: false,
      aiTags: ["#StoneCladding", "#AshLaminate", "#KarimnagarHome", "#FlutedConsole"],
    },
    {
      title: "Sunlit Breakfast & Kitchen Retreat in Nizamabad",
      slug: "sunlit-breakfast-kitchen-nizamabad",
      cityId: niz.id,
      stateId: telangana.id,
      roomType: "Kitchen",
      style: "Scandi Minimal",
      description:
        "A breezy open-concept kitchen featuring warm birch plywood tones, handleless push-to-open cabinets, and high-suction silent chimneys engineered for Indian cooking.",
      beforeImageUrl: "https://images.unsplash.com/photo-1556911073-38141963c9e0?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1556909114-a6e7ad7d3136?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1556909114-a6e7ad7d3136?w=800&auto=format&fit=crop&q=80"],
      budget: "₹5.9 Lakhs",
      durationDays: 28,
      isFeatured: false,
      aiTags: ["#BirchPlywood", "#HandlelessKitchen", "#NizamabadHomes", "#SunlitRetreat"],
    },
    {
      title: "Bespoke 3 BHK Turnkey Residence in Khammam",
      slug: "bespoke-3bhk-turnkey-khammam",
      cityId: kha.id,
      stateId: telangana.id,
      roomType: "Full Home",
      style: "Warm Earthy",
      description:
        "From raw brick walls to a complete warm luxury home in 42 days. Features custom pooja unit with backlit jali, master bedroom loft storage, and modular kids room desk.",
      beforeImageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&auto=format&fit=crop&q=80"],
      budget: "₹18.5 Lakhs",
      durationDays: 42,
      isFeatured: false,
      aiTags: ["#TurnkeyKhammam", "#BacklitJali", "#LoftStorage", "#WarmResidence"],
    },
    {
      title: "The Nanakramguda Penthouse Lounge",
      slug: "nanakramguda-penthouse-lounge",
      cityId: hyd.id,
      stateId: telangana.id,
      roomType: "Living Room",
      style: "Modern Luxury",
      description:
        "Panoramic sky lounge featuring custom brass-ribbed bar counter, acoustic walnut wall panels, and deep olive sectional seating tailored for entertaining.",
      beforeImageUrl: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80"],
      budget: "₹16.4 Lakhs",
      durationDays: 45,
      isFeatured: true,
      aiTags: ["#PenthouseLounge", "#WalnutPanels", "#OliveSectional", "#SkyBar", "#HyderabadLuxury"],
    },
    {
      title: "Minimalist Kids Study & Bedroom in Kondapur",
      slug: "minimalist-kids-study-bedroom-kondapur",
      cityId: hyd.id,
      stateId: telangana.id,
      roomType: "Master Bedroom",
      style: "Scandi Minimal",
      description:
        "Ergonomic study zone with magnetic writable wall, pull-out trundle bed for sleepovers, and pastel terracotta-and-sand color block wardrobes.",
      beforeImageUrl: "https://images.unsplash.com/photo-1540518614846-7ede433c1347?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=80"],
      budget: "₹5.2 Lakhs",
      durationDays: 26,
      isFeatured: false,
      aiTags: ["#KidsStudyZone", "#TrundleBed", "#ColorBlocking", "#KondapurHome", "#ErgonomicDesign"],
    },
    {
      title: "Coastal Breeze 3 BHK Villa in Rushikonda, Visakhapatnam",
      slug: "coastal-breeze-villa-visakhapatnam",
      cityId: insertedCities.find((c) => c.slug === "visakhapatnam")!.id,
      stateId: andhra.id,
      roomType: "Full Home",
      style: "Warm Earthy",
      description:
        "Engineered specifically for coastal humidity using boiling-water-proof (BWP) marine core ply, fluted teak partitions, and UV-protected terracotta lounge cushions overlooking the Bay of Bengal.",
      beforeImageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&auto=format&fit=crop&q=80"
      ],
      budget: "₹26.8 Lakhs",
      durationDays: 44,
      isFeatured: true,
      aiTags: ["#MarineCorePly", "#CoastalVilla", "#VizagInteriors", "#FlutedTeak", "#WarmEarthy"],
    },
    {
      title: "Tech Executive Penthouse in Indiranagar, Bengaluru",
      slug: "tech-executive-penthouse-bengaluru",
      cityId: insertedCities.find((c) => c.slug === "bengaluru")!.id,
      stateId: karnataka.id,
      roomType: "Full Home",
      style: "Modern Luxury",
      description:
        "Smart automated residence with motorized wardrobe lifts, acoustic slatted ceiling baffles, circadian LED scene settings, and dual work-from-home executive suites.",
      beforeImageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80",
      galleryImages: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80"
      ],
      budget: "₹34.0 Lakhs",
      durationDays: 45,
      isFeatured: true,
      aiTags: ["#SmartPenthouse", "#IndiranagarLuxury", "#MotorizedWardrobes", "#CircadianLED", "#BengaluruHomes"],
    },
    {
      title: "Royal Heritage Dining & Kitchen in Gokulam, Mysuru",
      slug: "royal-heritage-kitchen-mysuru",
      cityId: insertedCities.find((c) => c.slug === "mysuru")!.id,
      stateId: karnataka.id,
      roomType: "Kitchen",
      style: "Traditional Contemporary",
      description:
        "Harmonizing Mysuru rosewood carved detailing with ultra-silent German Blum Aventos lift systems and stain-resistant quartz prep islands.",
      beforeImageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80"],
      budget: "₹8.4 Lakhs",
      durationDays: 32,
      isFeatured: false,
      aiTags: ["#MysuruHeritage", "#BlumAventos", "#RosewoodKitchen", "#QuartzIsland"],
    },
    {
      title: "Riverfront Turnkey Apartment in Benz Circle, Vijayawada",
      slug: "riverfront-turnkey-apartment-vijayawada",
      cityId: insertedCities.find((c) => c.slug === "vijayawada")!.id,
      stateId: andhra.id,
      roomType: "Living Room",
      style: "Warm Earthy",
      description:
        "Featuring sandstone feature wall cladding, warm amber cove lighting, and seamless media storage designed to keep high-speed fiber cables completely concealed.",
      beforeImageUrl: "https://images.unsplash.com/photo-1531835551805-16d864c8d311?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&auto=format&fit=crop&q=80"],
      budget: "₹11.2 Lakhs",
      durationDays: 38,
      isFeatured: false,
      aiTags: ["#VijayawadaLiving", "#SandstoneCladding", "#WarmAmberLED", "#SeamlessConsole"],
    },
    {
      title: "Sunlit Courtyard Home in Tirupati",
      slug: "sunlit-courtyard-home-tirupati",
      cityId: insertedCities.find((c) => c.slug === "tirupati")!.id,
      stateId: andhra.id,
      roomType: "Full Home",
      style: "Traditional Contemporary",
      description:
        "Serene, divine interior setup utilizing sustainable teak joinery, custom brass pooja bells unit, and natural linen acoustic curtains for a calm meditative environment.",
      beforeImageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&auto=format&fit=crop&q=80"],
      budget: "₹19.5 Lakhs",
      durationDays: 42,
      isFeatured: false,
      aiTags: ["#TirupatiVilla", "#BrassPoojaUnit", "#SustainableTeak", "#SereneLiving"],
    },
    {
      title: "Contemporary Modular Apartment in Amaravati Corridor, Guntur",
      slug: "contemporary-modular-apartment-guntur",
      cityId: insertedCities.find((c) => c.slug === "guntur")!.id,
      stateId: andhra.id,
      roomType: "Master Bedroom",
      style: "Scandi Minimal",
      description:
        "Clean, handleless push-to-open wardrobe units with integrated soft-lighting mirror vanity and ergonomic study nook.",
      beforeImageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&auto=format&fit=crop&q=80"],
      budget: "₹6.5 Lakhs",
      durationDays: 29,
      isFeatured: false,
      aiTags: ["#GunturHomes", "#ScandiBedroom", "#PushToOpen", "#SoftLEDVanity"],
    },
    {
      title: "Coastal High-Durability Kitchen in Kadri Hills, Mangaluru",
      slug: "coastal-high-durability-kitchen-mangaluru",
      cityId: insertedCities.find((c) => c.slug === "mangaluru")!.id,
      stateId: karnataka.id,
      roomType: "Kitchen",
      style: "Warm Earthy",
      description:
        "Heavy-duty marine carcass treated against extreme coastal humidity, featuring matte terracotta finishes and anti-fungal quartz countertops.",
      beforeImageUrl: "https://images.unsplash.com/photo-1556911073-38141963c9e0?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&auto=format&fit=crop&q=80"],
      budget: "₹7.2 Lakhs",
      durationDays: 31,
      isFeatured: false,
      aiTags: ["#MangaluruKitchen", "#AntiFungalQuartz", "#MarineCarcass", "#TerracottaMatte"],
    },
    {
      title: "North Karnataka Turnkey Executive Residence in Hubli",
      slug: "turnkey-executive-residence-hubli",
      cityId: insertedCities.find((c) => c.slug === "hubli")!.id,
      stateId: karnataka.id,
      roomType: "Full Home",
      style: "Warm Earthy",
      description:
        "Full 3 BHK transformation crafted with fluted ash wood, custom dining banquette with hidden storage, and high-efficiency silent ceiling fans.",
      beforeImageUrl: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80"],
      budget: "₹21.0 Lakhs",
      durationDays: 43,
      isFeatured: false,
      aiTags: ["#HubliInteriors", "#AshWoodBanquette", "#TurnkeyHubli", "#WarmSanctuary"],
    },
    {
      title: "The Jubilee Hills Glass Pavilion Kitchen",
      slug: "jubilee-hills-glass-pavilion-kitchen",
      cityId: hyd.id,
      stateId: telangana.id,
      roomType: "Kitchen",
      style: "Modern Luxury",
      description:
        "Featuring fluted smoked glass overhead cabinets, pure white Calacatta island with built-in induction downdraft, and automated pantry pull-outs.",
      beforeImageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80"],
      budget: "₹14.5 Lakhs",
      durationDays: 36,
      isFeatured: true,
      aiTags: ["#GlassPavilion", "#SmokedOverheads", "#CalacattaIsland", "#AutomatedPantry", "#JubileeHillsLuxury"],
    },
    {
      title: "Warm Oak & Brass Suite in Narsingi, Hyderabad",
      slug: "warm-oak-brass-suite-narsingi",
      cityId: hyd.id,
      stateId: telangana.id,
      roomType: "Living Room",
      style: "Warm Earthy",
      description:
        "Seamless fluted white oak wall paneling integrated with brushed brass profile dividers and custom acoustic curtains that reduce outside expressway sound by 40%.",
      beforeImageUrl: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80"],
      budget: "₹9.8 Lakhs",
      durationDays: 34,
      isFeatured: false,
      aiTags: ["#WhiteOakPaneling", "#BrushedBrass", "#AcousticCurtains", "#NarsingiResidence"],
    },
    {
      title: "Serene Minimalist Nursery & Playroom in Sainikpuri",
      slug: "serene-minimalist-nursery-sainikpuri",
      cityId: sec.id,
      stateId: telangana.id,
      roomType: "Master Bedroom",
      style: "Scandi Minimal",
      description:
        "Non-toxic water-based PU finishes, rounded safety corners, modular pull-out toy storage bins, and dimmable 2200K amber night lights.",
      beforeImageUrl: "https://images.unsplash.com/photo-1540518614846-7ede433c1347?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=80"],
      budget: "₹4.9 Lakhs",
      durationDays: 24,
      isFeatured: false,
      aiTags: ["#NonToxicFinishes", "#SafetyCorners", "#AmberNightLight", "#ScandiNursery"],
    },
    {
      title: "Turnkey Kakatiya Heritage Villa in Hanamkonda",
      slug: "kakatiya-heritage-villa-hanamkonda",
      cityId: war.id,
      stateId: telangana.id,
      roomType: "Full Home",
      style: "Traditional Contemporary",
      description:
        "Complete 4,200 sqft independent villa renovation combining intricately carved wooden doorways with modern German soft-close kitchen channels.",
      beforeImageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=80"],
      budget: "₹31.5 Lakhs",
      durationDays: 52,
      isFeatured: false,
      aiTags: ["#KakatiyaVilla", "#CarvedTeak", "#GermanChannels", "#WarangalLuxury"],
    },
    {
      title: "The Collectorate Road Executive Kitchen in Karimnagar",
      slug: "collectorate-road-executive-kitchen-karimnagar",
      cityId: kar.id,
      stateId: telangana.id,
      roomType: "Kitchen",
      style: "Warm Earthy",
      description:
        "High-density moisture-resistant cabinetry finished in warm walnut grain with integrated tall pantry and pull-out spice organizers.",
      beforeImageUrl: "https://images.unsplash.com/photo-1556911073-38141963c9e0?w=800&auto=format&fit=crop&q=80",
      afterImageUrl: "https://images.unsplash.com/photo-1556909114-a6e7ad7d3136?w=800&auto=format&fit=crop&q=80",
      galleryImages: ["https://images.unsplash.com/photo-1556909114-a6e7ad7d3136?w=800&auto=format&fit=crop&q=80"],
      budget: "₹6.4 Lakhs",
      durationDays: 28,
      isFeatured: false,
      aiTags: ["#WalnutGrain", "#TallPantry", "#KarimnagarKitchen", "#MoistureResistant"],
    },
  ]);

  // 5. Seed Testimonials
  await db.insert(testimonials).values([
    {
      customerName: "Radhika & Praneeth S.",
      customerRole: "Tech Executives, Kokapet, Hyderabad",
      cityId: hyd.id,
      rating: 5,
      comment:
        "Little Ray transformed our 3 BHK in My Home Avatar in exactly 44 days! The warm earthy aesthetic with fluted wood and ambient LED lighting gets compliments from every single guest. Their transparent pricing with zero hidden costs was a breath of fresh air.",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "3 BHK Modular Full Home, Kokapet",
    },
    {
      customerName: "Dr. Srikanth Reddy",
      customerRole: "Surgeon, Subedari, Warangal",
      cityId: war.id,
      rating: 5,
      comment:
        "Having a high-end turnkey interior team right here in Warangal made all the difference. The fusion of traditional teak craftsmanship with modern soft-close German kitchen drawers is flawless.",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "Independent Villa Complete Interior, Warangal",
    },
    {
      customerName: "Ananya & Vijay K.",
      customerRole: "Architect & Consultant, Sainikpuri, Secunderabad",
      cityId: sec.id,
      rating: 5,
      comment:
        "As someone with a design background, I had high expectations for material quality and finish. Little Ray's factory-finished wardrobes and custom brass-accented console unit exceeded all benchmarks.",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "2 BHK Contemporary Renovation, Secunderabad",
    },
    {
      customerName: "Meenakshi & Suresh B.",
      customerRole: "Business Owners, Karimnagar",
      cityId: kar.id,
      rating: 5,
      comment:
        "We used the online price calculator and the final quote was 98% accurate to the initial estimate! The 10-year warranty certificate gave us complete peace of mind.",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "Custom Modular Kitchen & Living, Karimnagar",
    },
    {
      customerName: "Kiran & Haritha M.",
      customerRole: "Banking Professionals, Jubilee Hills, Hyderabad",
      cityId: hyd.id,
      rating: 5,
      comment:
        "The AI style recommender pointed us toward Warm Earthy and our designer Aditya took it to the next level. We loved being able to track every stage on our customer dashboard.",
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "4 BHK Luxury Residence, Jubilee Hills",
    },
    {
      customerName: "Praveen Kumar V.",
      customerRole: "University Professor, Nizamabad",
      cityId: niz.id,
      rating: 5,
      comment:
        "Our kitchen in Nizamabad looks like it belongs in an international design magazine. The anti-scratch sage finish is so easy to clean even with daily Indian cooking.",
      photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "Scandi Minimal Kitchen & Dining, Nizamabad",
    },
    {
      customerName: "Arun & Divya M.",
      customerRole: "Architect & Interior Enthusiasts, Jubilee Hills, Hyderabad",
      cityId: hyd.id,
      rating: 5,
      comment:
        "The fluted oak paneling combined with Blum Aventos lift cabinets in our kitchen is world-class. The 45-day guaranteed delivery was honored down to the exact day. No sawdust on site during installation!",
      photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "3 BHK Modular Full Home, Jubilee Hills",
    },
    {
      customerName: "Dr. Lakshmi Narayana",
      customerRole: "Cardiologist, Rushikonda, Visakhapatnam",
      cityId: insertedCities.find((c) => c.slug === "visakhapatnam")!.id,
      rating: 5,
      comment:
        "Living near the Vizag beach means constant coastal salt and humidity. Little Ray's BWP marine plywood has not shown a single warp or bubble in 14 months. Truly exceptional state-aware engineering.",
      photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "4 BHK Coastal Villa, Rushikonda",
    },
    {
      customerName: "Siddharth & Priya K.",
      customerRole: "Product Managers, Indiranagar, Bengaluru",
      cityId: insertedCities.find((c) => c.slug === "bengaluru")!.id,
      rating: 5,
      comment:
        "The AI Recommender matched us with Modern Luxury and the price calculator estimate of ₹24 Lakhs was exactly what we paid at final sign-off. Best interior design studio in South India.",
      photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "Penthouse Full Home, Indiranagar",
    },
    {
      customerName: "Bhavana Rao",
      customerRole: "Classical Dancer & Educator, Gokulam, Mysuru",
      cityId: insertedCities.find((c) => c.slug === "mysuru")!.id,
      rating: 5,
      comment:
        "Our Mysuru home needed to preserve traditional rosewood elements while getting modern modular utility. Little Ray achieved that perfect harmony seamlessly.",
      photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "Traditional Contemporary Villa, Mysuru",
    },
    {
      customerName: "Prashanth & Keerthi V.",
      customerRole: "Entrepreneurs, Benz Circle, Vijayawada",
      cityId: insertedCities.find((c) => c.slug === "vijayawada")!.id,
      rating: 5,
      comment:
        "We locked our ₹50,000 design fee waiver during the waitlist phase for Vijayawada. When doors opened, our space planning and 3D mockups were done in just 3 days!",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "3 BHK Riverfront Residence, Vijayawada",
    },
    {
      customerName: "Venkatesh & Swathi R.",
      customerRole: "Bank Executives, Subedari, Warangal",
      cityId: war.id,
      rating: 5,
      comment:
        "We compared local carpenters in Warangal with Little Ray's factory modular promise. There is zero comparison—the finish precision on the acrylic cabinets is flawless.",
      photoUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&auto=format&fit=crop&q=80",
      isVerified: true,
      projectTag: "Independent Villa Kitchen & Living, Warangal",
    },
  ]);

  // 6. Seed Blog Posts (Little Ray Magazine)
  await db.insert(blogPosts).values([
    {
      title: "Why Warm Earthy Interiors Are the Biggest Trend of 2026",
      slug: "why-warm-earthy-interiors-trend-2026",
      category: "Design Tips",
      tags: ["Warm Earthy", "Fluted Wood", "Color Psychology", "Hyderabad Homes"],
      excerpt:
        "Move over stark white and cold grey. Discover how terracotta accents, warm fluted oak, and soft ambient lighting create tranquil sanctuaries in bustling South Indian cities.",
      content: `
# The Shift Toward Warmth and Serenity
In 2026, home design is all about emotional restoration. After years of sterile minimalist whites and clinical greys, homeowners across Hyderabad and South India are embracing **Warm Earthy** interiors.

## 1. Fluted Wood & Tactile Textures
Fluted paneling—whether in natural oak, warm walnut, or subtle sand tones—adds architectural depth without visual clutter. When paired with concealed warm LED strip lights, fluted walls cast soft, soothing shadow patterns that transform living rooms in the evening.

## 2. Terracotta, Amber & Sandstone Palettes
Unlike loud primary colors, warm earthy tones mirror natural landscapes. Incorporating sandstone feature walls, terracotta upholstery, or travertine coffee tables instantly elevates a space from standard apartment to bespoke boutique hotel.

## 3. Circadian & Ambient Lighting
At Little Ray Interio, we never rely solely on harsh ceiling downlights. Our layered lighting approach combines functional task lighting with low-glare cove LEDs and sculptural wall sconces that adjust warmth throughout the day.
      `,
      coverImageUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=80",
      authorName: "Rayna Varma",
      readTimeMinutes: 5,
      isPublished: true,
    },
    {
      title: "The 45-Day Modular Promise: How We Execute Without Delays",
      slug: "45-day-modular-promise-no-delays",
      category: "Material 101",
      tags: ["Modular Kitchens", "Execution Timeline", "German Fittings", "Zero Hassle"],
      excerpt:
        "Ever wondered how Little Ray delivers full home interiors in 45 days while traditional carpentry takes 6 months? Here is our factory-engineered secret.",
      content: `
# Say Goodbye to Dusty Carpentry & Endless Delays
Traditional on-site carpentry is notoriously unpredictable—weather delays, dust covering the entire apartment, and unaccounted material wastage. Here is how Little Ray Interio revolutionized the timeline across Telangana:

## 1. Precision Factory Manufacturing
Once 3D designs and measurements are locked, every single panel, wardrobe door, and kitchen carcass is precision-cut using automated German machinery in our Jubilee Hills and regional manufacturing hubs.

## 2. Pre-Fitted Hardware & Blum Lift Systems
All hinges, soft-close channels, and hydraulic lift mechanisms are pre-drilled and tested at the factory before shipping.

## 3. Rapid 10-Day On-Site Assembly
When the modular units arrive at your home, our certified installation engineers assemble and laser-level the entire setup in just 10 to 14 days. Zero sawdust, zero noise complaints from neighbors, and a guaranteed move-in date!
      `,
      coverImageUrl: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80",
      authorName: "Aditya Rao",
      readTimeMinutes: 6,
      isPublished: true,
    },
    {
      title: "Expansion Roadmap: Bringing Little Ray to Andhra Pradesh & Karnataka",
      slug: "expansion-roadmap-andhra-karnataka-2026",
      category: "Expansion News",
      tags: ["Expansion", "Andhra Pradesh", "Karnataka", "Vijayawada", "Bengaluru"],
      excerpt:
        "We are thrilled to officially announce our Phase 2 expansion! Here is when Little Ray experience centers are opening in Vijayawada, Vizag, Bengaluru, and Mysuru.",
      content: `
# Expanding Our Footprint Across South India
After successfully transforming over 600+ homes across Hyderabad, Secunderabad, Warangal, and regional Telangana, Little Ray Interio is scaling its state-aware modular model into **Andhra Pradesh** and **Karnataka**.

## Why State-Aware Architecture Matters
Home interiors are not one-size-fits-all across states. Humidity levels along Visakhapatnam and Mangaluru coastlines require specialized marine-grade HDMR and boiling-water-proof (BWP) plywood. Meanwhile, Bengaluru's tech corridor apartments demand ultra-smart space optimization for hybrid work-from-home setups.

## Launch Timeline & Early Bird Benefits
- **Andhra Pradesh (Q3 2026):** Vijayawada, Visakhapatnam, Guntur, and Tirupati.
- **Karnataka (Q4 2026 - Q1 2027):** Bengaluru, Mysuru, Mangaluru, and Hubli.

Join our waitlist on the **Where We Operate** page today to unlock ₹50,000 in complimentary design fees and priority slot allocations!
      `,
      coverImageUrl: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&auto=format&fit=crop&q=80",
      authorName: "Karthik Reddy",
      readTimeMinutes: 4,
      isPublished: true,
    },
    {
      title: "How to Budget for Your 3 BHK Interior: Budget vs Premium vs Luxury",
      slug: "how-to-budget-3bhk-interior-tiers",
      category: "Budget Guide",
      tags: ["Budgeting", "3 BHK", "Cost Guide", "Price Calculator"],
      excerpt:
        "Demystifying interior costs per square foot. Learn what changes between Essential Warmth (₹1,100/sqft), Crafted Elegance (₹1,650/sqft), and Bespoke Ray (₹2,400/sqft).",
      content: `
# Transparent Cost Breakdown for Modern Homeowners
When planning a 3 BHK interior, understanding where your money goes ensures you invest in what matters most. At Little Ray Interio, we structure our pricing into three crystal-clear tiers:

## 1. Essential Warmth (₹1,100 / sq. ft.)
Perfect for first-time homeowners or rental property investments. Includes premium HDMR cabinetry, matte laminate finishes, high-durability soft-close hinges, and essential modular kitchen and bedroom wardrobes.

## 2. Crafted Elegance (₹1,650 / sq. ft.)
Our most popular tier for family residences. Adds acrylic/pu-matte finishes, quartz kitchen countertops, fluted TV console paneling, false ceilings with ambient cove LED strips, and modular pooja units.

## 3. Bespoke Ray Luxury (₹2,400+ / sq. ft.)
For uncompromising luxury villas and penthouses. Features Italian marble paneling, genuine wood veneer, automated motorized wardrobe lifts, integrated acoustic panels, and custom-curated designer lighting packages.
      `,
      coverImageUrl: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&auto=format&fit=crop&q=80",
      authorName: "Rayna Varma",
      readTimeMinutes: 7,
      isPublished: true,
    },
  ]);

  // 7. Seed Products (Shop Ray Furnishings)
  await db.insert(products).values([
    {
      name: "The Fluted Amber Pendant Luminaire",
      slug: "fluted-amber-pendant-luminaire",
      category: "Lighting",
      price: 14500,
      originalPrice: 18000,
      description: "Hand-blown warm amber ribbed glass pendant with brushed antique brass hardware. Emits a warm, non-glare glow ideal for dining tables or kitchen islands.",
      dimensions: "32 cm diameter x 45 cm height (Adjustable 1.5m cord)",
      material: "Ribbed Borosilicate Glass & Brushed Brass",
      imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.9,
    },
    {
      name: "Solace Curved Bouclé Accent Chair",
      slug: "solace-curved-boucle-accent-chair",
      category: "Seating",
      price: 28900,
      originalPrice: 34500,
      description: "Sculptural organic curves upholstered in spill-resistant warm cream bouclé fabric with kiln-dried solid teak legs.",
      dimensions: "84 cm W x 82 cm D x 76 cm H",
      material: "Premium Bouclé Fabric & Solid Teakwood",
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.8,
    },
    {
      name: "Terracotta Fluted Ash Wood Credenza",
      slug: "terracotta-fluted-ash-credenza",
      category: "Storage",
      price: 64000,
      originalPrice: 76000,
      description: "Seamless fluted sliding doors in natural ash grain with soft-close German runners and concealed wire management slots for media consoles.",
      dimensions: "180 cm L x 45 cm D x 75 cm H",
      material: "Solid Ash Wood & Engineered HDMR Core",
      imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 5.0,
    },
    {
      name: "Travertine Stone & Teak Coffee Table",
      slug: "travertine-stone-teak-coffee-table",
      category: "Accents",
      price: 38500,
      originalPrice: 45000,
      description: "Honed natural beige travertine top resting on interlocking organic teakwood pillars. Each stone top features unique natural veining.",
      dimensions: "110 cm L x 65 cm W x 42 cm H",
      material: "Natural Honed Travertine & Teakwood",
      imageUrl: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.9,
    },
    {
      name: "Handwoven Jute & Wool Amber Rug",
      slug: "handwoven-jute-wool-amber-rug",
      category: "Rugs & Drapes",
      price: 22000,
      originalPrice: 26500,
      description: "Artisanal handwoven rug combining natural sun-baked jute fibers with plush New Zealand wool accents in terracotta and cream geometric weaves.",
      dimensions: "6 ft x 9 ft (180 cm x 270 cm)",
      material: "70% Natural Jute, 30% New Zealand Wool",
      imageUrl: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.7,
    },
    {
      name: "Sculptural Brass Floor Sconce Luminaire",
      slug: "sculptural-brass-floor-sconce",
      category: "Lighting",
      price: 19500,
      originalPrice: 23000,
      description: "Minimalist floor-standing arc lamp with warm 2700K dimmable LED bulb and heavy black marble weighted base.",
      dimensions: "165 cm Height x 30 cm Base",
      material: "Brushed Solid Brass & Nero Marquina Marble",
      imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.8,
    },
    {
      name: "Nordic Ribbed Oak Dining Credenza",
      slug: "nordic-ribbed-oak-dining-credenza",
      category: "Storage",
      price: 58000,
      originalPrice: 68000,
      description: "Solid white oak buffet unit with vertical ribbed doors, adjustable interior shelving, and soft-close German runners.",
      dimensions: "160 cm L x 45 cm D x 80 cm H",
      material: "Solid White Oak & Engineered Core",
      imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.9,
    },
    {
      name: "Aura Alabaster Glass Wall Sconce",
      slug: "aura-alabaster-glass-wall-sconce",
      category: "Lighting",
      price: 8500,
      originalPrice: 11000,
      description: "Natural carved alabaster stone shade mounted on brushed bronze backplate. Emits a soft, diffused ambient light perfect for hallways or bedsides.",
      dimensions: "20 cm W x 35 cm H x 12 cm D",
      material: "Carved Alabaster Stone & Antique Bronze",
      imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.8,
    },
    {
      name: "Woven Abaca & Teak Lounge Armchair",
      slug: "woven-abaca-teak-lounge-armchair",
      category: "Seating",
      price: 32000,
      originalPrice: 38500,
      description: "Handcrafted solid teak frame woven with sustainable natural abaca rope. Ergonomically angled backrest with high-resiliency linen seat cushion.",
      dimensions: "78 cm W x 80 cm D x 74 cm H",
      material: "Kiln-Dried Solid Teak & Natural Abaca Fiber",
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.9,
    },
    {
      name: "Sculptural Fluted Concrete Side Table",
      slug: "sculptural-fluted-concrete-side-table",
      category: "Accents",
      price: 16500,
      originalPrice: 19800,
      description: "Cast glass-fiber reinforced concrete side table with fluted pillar base and smooth protective wax finish suitable for indoor or covered balcony use.",
      dimensions: "45 cm Diameter x 52 cm Height",
      material: "Lightweight Glass-Fiber Reinforced Concrete",
      imageUrl: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.7,
    },
    {
      name: "Artisanal Terracotta & Wool Geometric Rug",
      slug: "artisanal-terracotta-wool-geometric-rug",
      category: "Rugs & Drapes",
      price: 28000,
      originalPrice: 34000,
      description: "Hand-tufted 100% New Zealand wool rug in warm terracotta, cream, and sand geometric block patterns. Plush 18mm pile height.",
      dimensions: "8 ft x 10 ft (240 cm x 300 cm)",
      material: "100% New Zealand Wool with Cotton Backing",
      imageUrl: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.9,
    },
    {
      name: "Brushed Brass & Walnut Floating Console",
      slug: "brushed-brass-walnut-floating-console",
      category: "Storage",
      price: 42000,
      originalPrice: 51000,
      description: "Wall-mounted walnut veneer console with hidden push-open drawers and brushed brass inlay trim. Includes integrated cable management trough.",
      dimensions: "150 cm L x 38 cm D x 25 cm H",
      material: "Natural American Walnut Veneer & Solid Brass",
      imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 5.0,
    },
    {
      name: "Organic Pebble Travertine Mirror",
      slug: "organic-pebble-travertine-mirror",
      category: "Accents",
      price: 21500,
      originalPrice: 26000,
      description: "Asymmetrical organic pebble shape mirror framed in solid honed beige travertine stone. Can be hung vertically or horizontally.",
      dimensions: "75 cm W x 95 cm H x 4 cm D",
      material: "Beige Travertine Stone Frame & HD Float Glass",
      imageUrl: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.8,
    },
    {
      name: "Bouclé Modular Ottoman Bench",
      slug: "boucle-modular-ottoman-bench",
      category: "Seating",
      price: 24000,
      originalPrice: 29000,
      description: "Versatile rectangular bench upholstered in stain-resistant ivory bouclé with concealed storage compartment inside.",
      dimensions: "120 cm L x 45 cm W x 45 cm H",
      material: "Ivory Bouclé Fabric & Solid Birch Wood Frame",
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.8,
    },
    {
      name: "Brass Dimmable Linear Chandelier",
      slug: "brass-dimmable-linear-chandelier",
      category: "Lighting",
      price: 36500,
      originalPrice: 44000,
      description: "Minimalist linear suspension light with warm 2700K integrated LEDs, rotatable brass tubes, and adjustable suspension height.",
      dimensions: "135 cm Length x 12 cm Width (Adjustable up to 1.8m drop)",
      material: "Anodized Brushed Brass & Diffused Acrylic",
      imageUrl: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.9,
    },
    {
      name: "Pure Belgian Linen Pleated Drapes (Pair)",
      slug: "pure-belgian-linen-pleated-drapes",
      category: "Rugs & Drapes",
      price: 18500,
      originalPrice: 22000,
      description: "100% heavy washed Belgian linen curtains in warm sand tone with double pinch pleats and blackout cotton thermal lining.",
      dimensions: "Pair of 52 in W x 108 in L (132 cm x 274 cm each)",
      material: "100% Belgian Washed Linen & Thermal Cotton Lining",
      imageUrl: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.9,
    },
    {
      name: "Fluted Oak Bedside Nightstand",
      slug: "fluted-oak-bedside-nightstand",
      category: "Storage",
      price: 19000,
      originalPrice: 23500,
      description: "Two-drawer bedside table with vertical fluted oak fronts, soft-close Blum runners, and built-in rear wireless charging pad.",
      dimensions: "55 cm W x 42 cm D x 58 cm H",
      material: "Solid White Oak & Brushed Brass Handles",
      imageUrl: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 5.0,
    },
    {
      name: "Sculptural Ceramic Floor Vase (Set of 2)",
      slug: "sculptural-ceramic-floor-vase-set",
      category: "Accents",
      price: 12500,
      originalPrice: 15000,
      description: "Hand-thrown raw terracotta and unglazed beige ceramic tall floor vessels with organic texture. Ideal for dried pampas grass or branches.",
      dimensions: "Tall: 65 cm H x 22 cm W • Medium: 48 cm H x 25 cm W",
      material: "Artisanal High-Fired Unglazed Ceramic",
      imageUrl: "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?w=600&auto=format&fit=crop&q=80",
      inStock: true,
      rating: 4.8,
    },
  ]);

  // 8. Seed sample Leads & Quotes & Waitlist Signups
  await db.insert(leads).values([
    {
      name: "Harish Nambiar",
      email: "harish.n@gmail.com",
      phone: "+91 98491 88990",
      cityId: hyd.id,
      stateId: telangana.id,
      source: "calculator",
      status: "Contacted",
      notes: "Looking for 3 BHK Warm Earthy interior in Narsingi. Budget ~22 Lakhs.",
      budgetRange: "₹20L - ₹30L",
      preferredSlot: "Morning 10 AM - 1 PM",
    },
    {
      name: "Deepika Sharma",
      email: "deepika.s@outlook.com",
      phone: "+91 98492 77665",
      cityId: war.id,
      stateId: telangana.id,
      source: "consultation",
      status: "Site Visit",
      notes: "Independent house kitchen and living room modular renovation in Hanamkonda.",
      budgetRange: "₹10L - ₹15L",
      preferredSlot: "Afternoon 2 PM - 5 PM",
    },
    {
      name: "Chaitanya Krishna",
      email: "chaitanya.k@yahoo.com",
      phone: "+91 98493 66554",
      cityId: sec.id,
      stateId: telangana.id,
      source: "ai_chat",
      status: "Quoted",
      notes: "AI Chat captured lead asking about modular false ceilings and acoustic paneling.",
      budgetRange: "₹8L - ₹12L",
      preferredSlot: "Evening 5 PM - 8 PM",
    },
  ]);

  await db.insert(waitlistSignups).values([
    {
      name: "Santosh Varma",
      email: "santosh.v@gmail.com",
      phone: "+91 98660 11223",
      city: "Vijayawada",
      state: "Andhra Pradesh",
      interestedQuarter: "Q3 2026",
    },
    {
      name: "Naveen Hegde",
      email: "naveen.hegde@techcorp.com",
      phone: "+91 98800 55443",
      city: "Bengaluru",
      state: "Karnataka",
      interestedQuarter: "Q4 2026",
    },
  ]);

  console.log("Database seeding completed successfully!");
}

// Allow running via node/ts-node directly if invoked
if (require.main === module) {
  runSeed()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Error during seeding:", err);
      process.exit(1);
    });
}
