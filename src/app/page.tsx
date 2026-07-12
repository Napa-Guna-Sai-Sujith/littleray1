import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { db } from "@/db";
import { portfolioProjects, testimonials, states, cities, products } from "@/db/schema";
import { desc, eq, sql } from "drizzle-orm";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock,
  MapPin,
  Calculator,
  Compass,
  Star,
  Award,
  Layers,
  HeartHandshake,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let featuredProjects: any[] = [];
  let recentReviews: any[] = [];
  let allStates: any[] = [];
  let allCities: any[] = [];
  let projectsCount = 23;
  let reviewsCount = 12;
  let avgRating = 4.9;
  let citiesCount = 14;
  let productsCount = 18;

  try {
    featuredProjects = await db
      .select()
      .from(portfolioProjects)
      .orderBy(desc(portfolioProjects.isFeatured), desc(portfolioProjects.id))
      .limit(6);

    recentReviews = await db
      .select()
      .from(testimonials)
      .orderBy(desc(testimonials.createdAt))
      .limit(6);

    allStates = await db.select().from(states);
    allCities = await db.select().from(cities);

    const pCountRes = await db.select({ count: sql<number>`count(*)::int` }).from(portfolioProjects);
    if (pCountRes[0]?.count) projectsCount = pCountRes[0].count;

    const rStatsRes = await db.select({ avg: sql<number>`round(avg(rating)::numeric, 1)`, count: sql<number>`count(*)::int` }).from(testimonials);
    if (rStatsRes[0]?.count) reviewsCount = rStatsRes[0].count;
    if (rStatsRes[0]?.avg) avgRating = Number(rStatsRes[0].avg);

    const cCountRes = await db.select({ count: sql<number>`count(*)::int` }).from(cities);
    if (cCountRes[0]?.count) citiesCount = cCountRes[0].count;

    const prCountRes = await db.select({ count: sql<number>`count(*)::int` }).from(products);
    if (prCountRes[0]?.count) productsCount = prCountRes[0].count;
  } catch {
    // fallback if initial build running before db connection
  }

  const liveCities = allCities.filter((c) => c.status === "live");
  const upcomingCities = allCities.filter((c) => c.status === "coming_soon");

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans selection:bg-amber-200">
      <Header />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-32">
          {/* Decorative Warm Background Glows */}
          <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-gradient-to-tr from-amber-500/15 via-orange-400/10 to-amber-600/15 rounded-full blur-[130px] -z-10 pointer-events-none" />
          <div className="absolute -bottom-10 right-10 w-[500px] h-[350px] bg-amber-700/10 rounded-full blur-[110px] -z-10 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/10 px-4 py-1.5 text-xs font-semibold text-amber-900 border border-amber-800/20 shadow-2xs">
                  <Sparkles className="h-4 w-4 text-amber-700 fill-amber-600" />
                  South India&apos;s Warm Bespoke Modular Interiors
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-stone-950 leading-[1.08] tracking-tight">
                  Home Interiors That Feel Like <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-800 via-amber-700 to-orange-800">Warm Sunshine</span>.
                </h1>

                <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                  Precision-crafted German modular interiors with natural fluted wood, soothing 2700K lighting, and state-aware transparent pricing. Backed by our <strong className="text-amber-900">45-Day Turnaround Guarantee</strong> across South India.
                </p>

                {/* Multi-State Expansion Bar Pill */}
                <div className="rounded-2xl bg-white/90 p-4 border border-stone-200 shadow-md max-w-xl mx-auto lg:mx-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-2.5 flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-amber-700" />
                    Live & Expansion Operating Roadmap:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link
                      href="/locations/hyderabad"
                      className="rounded-xl bg-emerald-50 border border-emerald-300 px-3 py-1.5 text-xs font-bold text-emerald-800 flex items-center gap-1.5 hover:bg-emerald-100 transition-colors"
                    >
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      Telangana ({liveCities.length || 6} Live Cities)
                    </Link>
                    <Link
                      href="/locations"
                      className="rounded-xl bg-amber-50 border border-amber-300 px-3 py-1.5 text-xs font-bold text-amber-800 flex items-center gap-1.5 hover:bg-amber-100 transition-colors"
                    >
                      <span className="h-2 w-2 rounded-full bg-amber-500" />
                      Andhra Pradesh (Launching Q3 &apos;26)
                    </Link>
                    <Link
                      href="/locations"
                      className="rounded-xl bg-amber-50 border border-amber-300 px-3 py-1.5 text-xs font-bold text-amber-800 flex items-center gap-1.5 hover:bg-amber-100 transition-colors"
                    >
                      <span className="h-2 w-2 rounded-full bg-amber-500" />
                      Karnataka (Launching Q4 &apos;26)
                    </Link>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                  <Link
                    href="/calculator"
                    className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 px-8 py-4 text-sm font-bold text-white shadow-xl shadow-amber-900/20 hover:scale-105 hover:shadow-2xl transition-all flex items-center justify-center gap-2"
                  >
                    <Calculator className="h-5 w-5" />
                    Calculate Instant Price v2
                  </Link>
                  <Link
                    href="/ai-recommender"
                    className="w-full sm:w-auto rounded-2xl bg-white border-2 border-stone-300 px-7 py-4 text-sm font-bold text-stone-800 hover:border-amber-700 hover:text-amber-900 transition-all flex items-center justify-center gap-2 shadow-sm"
                  >
                    <Sparkles className="h-5 w-5 text-amber-600 fill-amber-500" />
                    Take AI Style Quiz
                  </Link>
                </div>

                <div className="flex items-center justify-center lg:justify-start gap-6 text-xs font-semibold text-stone-600 pt-3">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    No Hidden Costs
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    10-Year Blum Warranty
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    45-Day Move-in
                  </span>
                </div>
              </div>

              {/* Hero Image / Collage */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-3xl overflow-hidden shadow-[0_30px_70px_rgba(120,53,15,0.25)] border-4 border-white bg-stone-900">
                  <img
                    src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop&q=80"
                    alt="Warm Earthy Interior by Little Ray"
                    className="w-full h-[480px] object-cover hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      Featured Project • Kokapet, Hyderabad
                    </span>
                    <h3 className="text-xl font-serif font-bold">The Warm Earthy Sanctuary</h3>
                    <p className="text-xs text-stone-300 mt-1">3 BHK Luxury Turnkey Modular Residence</p>
                  </div>
                </div>

                {/* Floating Card: Price Bracket Preview */}
                <div className="absolute -bottom-6 -left-6 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-xl border border-stone-200 max-w-xs hidden sm:block animate-in fade-in zoom-in duration-500">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-800 text-white font-serif font-bold text-sm">
                      ₹1.1K
                    </div>
                    <div>
                      <div className="text-xs font-bold text-stone-900">Essential Warmth Tier</div>
                      <div className="text-[11px] text-stone-500">Starts at ₹1,100 / sq. ft.</div>
                    </div>
                  </div>
                  <div className="mt-2.5 pt-2.5 border-t border-stone-100 flex items-center justify-between text-[11px] font-semibold text-amber-800">
                    <span>Includes Blum Hardware</span>
                    <Link href="/calculator" className="underline">Customize →</Link>
                  </div>
                </div>

                {/* Floating Card: Rating */}
                <div className="absolute -top-6 -right-6 bg-stone-900 text-white rounded-2xl p-3.5 shadow-xl border border-amber-500/30 hidden sm:flex items-center gap-2.5">
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} className="h-4 w-4 fill-amber-400" />
                    ))}
                  </div>
                  <div className="text-xs font-bold">{avgRating}/5 ({reviewsCount} Verified Reviews)</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* INTERACTIVE BEFORE/AFTER SECTION */}
        <section className="py-20 bg-stone-900 text-stone-100 relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="inline-block rounded-full bg-amber-500/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-amber-400 border border-amber-500/20">
                Interactive Case Study
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
                From Raw Concrete to Warm Luxury in 45 Days
              </h2>
              <p className="text-sm sm:text-base text-stone-400">
                Drag the interactive slider below to see how Little Ray Interio transforms a raw, unfinished concrete apartment in Jubilee Hills into a warm, inviting masterpiece with acoustic oak slats and hidden German storage.
              </p>
            </div>

            <BeforeAfterSlider
              beforeImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&auto=format&fit=crop&q=80"
              afterImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80"
              beforeLabel="Raw Concrete Shell (Day 1)"
              afterLabel="Little Ray Fluted Oak Interior (Day 45)"
              title="Drag Slider to Compare Transformation"
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6">
              <div className="bg-stone-800/60 rounded-2xl p-5 border border-stone-700/80 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">{projectsCount}+</div>
                <div className="text-xs text-stone-400 mt-1">Turnkey Designs & Case Studies</div>
              </div>
              <div className="bg-stone-800/60 rounded-2xl p-5 border border-stone-700/80 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">45 Days</div>
                <div className="text-xs text-stone-400 mt-1">Guaranteed Move-in Promise</div>
              </div>
              <div className="bg-stone-800/60 rounded-2xl p-5 border border-stone-700/80 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">{citiesCount} Cities</div>
                <div className="text-xs text-stone-400 mt-1">Live & Expansion Network</div>
              </div>
              <div className="bg-stone-800/60 rounded-2xl p-5 border border-stone-700/80 text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold text-amber-400">{productsCount}+ Items</div>
                <div className="text-xs text-stone-400 mt-1">Shop Ray Furnishings Catalogue</div>
              </div>
            </div>
          </div>
        </section>

        {/* WHY CHOOSE LITTLE RAY VS TRADITIONAL CARPENTRY */}
        <section className="py-24 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Engineering Superiority
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900">
                Why Little Ray Outperforms Traditional Carpentry
              </h2>
              <p className="text-sm text-stone-600">
                See exactly why modern homeowners across South India are choosing our precision German factory engineering over unpredictable local contractors.
              </p>
            </div>

            <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xl">
              <div className="grid grid-cols-3 bg-stone-900 text-white p-5 sm:p-6 text-xs sm:text-sm font-bold border-b border-stone-800">
                <div>Feature & Benchmark</div>
                <div className="text-amber-400 flex items-center gap-1.5">
                  <Award className="h-4 w-4" /> Little Ray Modular Studio
                </div>
                <div className="text-stone-400">Traditional On-Site Carpentry</div>
              </div>

              <div className="divide-y divide-stone-100 text-xs sm:text-sm">
                <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-stone-50/80 transition-colors">
                  <div className="font-bold text-stone-900">Execution Timeline</div>
                  <div className="text-emerald-700 font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> 45 Days Guaranteed (Laser precision)
                  </div>
                  <div className="text-red-600 font-medium">4 to 6 Months (Unpredictable delays)</div>
                </div>

                <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-stone-50/80 transition-colors">
                  <div className="font-bold text-stone-900">Cost Transparency</div>
                  <div className="text-emerald-700 font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> 100% Fixed Quote (Price Calculator v2)
                  </div>
                  <div className="text-red-600 font-medium">Frequent 25-40% cost escalations</div>
                </div>

                <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-stone-50/80 transition-colors">
                  <div className="font-bold text-stone-900">Finish Quality & Precision</div>
                  <div className="text-emerald-700 font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> Automated German machinery (0.1mm tolerance)
                  </div>
                  <div className="text-red-600 font-medium">Manual hand saw finishes, visible joints</div>
                </div>

                <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-stone-50/80 transition-colors">
                  <div className="font-bold text-stone-900">Warranty & Support</div>
                  <div className="text-emerald-700 font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> 10-Year Blum Comprehensive Warranty
                  </div>
                  <div className="text-red-600 font-medium">No formal warranty or post-handover support</div>
                </div>

                <div className="grid grid-cols-3 p-5 sm:p-6 items-center hover:bg-stone-50/80 transition-colors">
                  <div className="font-bold text-stone-900">State-Aware Calibration</div>
                  <div className="text-emerald-700 font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0" /> Local climate & humidity proofing (BWP/HDMR)
                  </div>
                  <div className="text-red-600 font-medium">Generic commercial wood across all cities</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MULTI-STATE EXPANSION ROADMAP TEASER */}
        <section className="py-20 bg-gradient-to-b from-[#FAF7F2] to-[#F3EFEA] border-y border-stone-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Data-Driven Multi-State Expansion
                </span>
                <h2 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 mt-1">
                  Where We Operate Across South India
                </h2>
                <p className="text-sm text-stone-600 mt-2 max-w-xl">
                  Our platform is architected so new states and cities are launched purely by flipping status flags in config or the Admin UI—never by writing new code.
                </p>
              </div>
              <Link
                href="/locations"
                className="rounded-full bg-stone-900 text-white px-6 py-3 text-xs font-bold hover:bg-amber-800 transition-colors flex items-center gap-2 shadow-md shrink-0"
              >
                Explore Full Roadmap Map →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* State 1: Telangana */}
              <div className="rounded-3xl bg-white p-8 border border-emerald-300 shadow-xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 bg-emerald-600 text-white px-4 py-1.5 rounded-bl-2xl text-xs font-bold flex items-center gap-1.5 shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-white animate-ping" />
                  Live & Active
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider">State Base: 1.0x</span>
                  <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">Telangana</h3>
                  <p className="text-xs text-stone-600 mt-3 leading-relaxed">
                    Our flagship operations with end-to-end execution and local modular factories in Jubilee Hills & regional hubs.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Hyderabad", "Secunderabad", "Warangal", "Karimnagar", "Nizamabad", "Khammam"].map((city) => (
                      <Link
                        key={city}
                        href={`/locations/${city.toLowerCase()}`}
                        className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors"
                      >
                        ✓ {city}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-stone-800">
                  <span>24 Designers Available</span>
                  <Link href="/consultation" className="text-amber-800 underline">Book Slot →</Link>
                </div>
              </div>

              {/* State 2: Andhra Pradesh */}
              <div className="rounded-3xl bg-white p-8 border border-amber-300 shadow-xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 bg-amber-600 text-white px-4 py-1.5 rounded-bl-2xl text-xs font-bold shadow-sm">
                  Launching Q3 2026
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Coastal Base: 0.96x</span>
                  <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">Andhra Pradesh</h3>
                  <p className="text-xs text-stone-600 mt-3 leading-relaxed">
                    Expanding our warm interior craftsmanship along the coast and capital region with specialized moisture-resistant fittings.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Vijayawada", "Visakhapatnam", "Guntur", "Tirupati"].map((city) => (
                      <span
                        key={city}
                        className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-900"
                      >
                        ⚡ {city} (Soon)
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-stone-800">
                  <span>Priority Fee Waiver Active</span>
                  <Link href="/locations" className="text-amber-800 underline">Join Waitlist →</Link>
                </div>
              </div>

              {/* State 3: Karnataka */}
              <div className="rounded-3xl bg-white p-8 border border-amber-300 shadow-xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 bg-amber-700 text-white px-4 py-1.5 rounded-bl-2xl text-xs font-bold shadow-sm">
                  Launching Q4 2026
                </div>
                <div>
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">Tech Corridor Base: 1.08x</span>
                  <h3 className="text-2xl font-serif font-bold text-stone-900 mt-1">Karnataka</h3>
                  <p className="text-xs text-stone-600 mt-3 leading-relaxed">
                    Bringing Little Ray&apos;s bespoke modular engineering and warm aesthetic to Bengaluru tech hubs and Mysuru heritage villas.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Bengaluru", "Mysuru", "Mangaluru", "Hubli"].map((city) => (
                      <span
                        key={city}
                        className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-900"
                      >
                        ⚡ {city} (Soon)
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-8 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-stone-800">
                  <span>Early Bird List Open</span>
                  <Link href="/locations" className="text-amber-800 underline">Join Waitlist →</Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED PORTFOLIO CASE STUDIES */}
        <section className="py-24 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  Real Customer Turnkeys
                </span>
                <h2 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 mt-1">
                  Featured Portfolio Case Studies
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="rounded-full bg-white border border-stone-300 px-6 py-3 text-xs font-bold text-stone-800 hover:border-amber-700 hover:text-amber-900 transition-colors flex items-center gap-1.5 shadow-2xs"
              >
                View All 20+ Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project) => (
                <div
                  key={project.id}
                  className="group rounded-3xl bg-white overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-stone-200 flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
                    <img
                      src={project.afterImageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-stone-900/80 px-3 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-md">
                        {project.style}
                      </span>
                      <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold text-stone-900 backdrop-blur-md">
                        {project.roomType}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-stone-600 line-clamp-2 mt-2 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                      <span className="font-bold text-amber-900">{project.budget}</span>
                      <span className="text-stone-500 font-medium">⏱️ {project.durationDays} Days Execution</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* VERIFIED CUSTOMER TESTIMONIALS */}
        <section className="py-24 bg-stone-900 text-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                Verified Customer Reviews
              </span>
              <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
                {projectsCount} Bespoke Homes & {reviewsCount} Verified Reviews
              </h2>
              <p className="text-sm text-stone-400">
                Read what homeowners across Hyderabad, Secunderabad, Warangal, Visakhapatnam, and Bengaluru say about our transparent cost structure and 45-day modular promise.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentReviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-3xl bg-stone-800/80 p-7 border border-stone-700/80 shadow-lg flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex text-amber-400">
                        {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-amber-400" />
                        ))}
                      </div>
                      <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="h-3 w-3" /> Verified Turnkey
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-stone-200 leading-relaxed italic">
                      &quot;{rev.comment}&quot;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-700 flex items-center gap-3">
                    <img
                      src={rev.photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"}
                      alt={rev.customerName}
                      className="h-10 w-10 rounded-full object-cover border border-amber-500/50"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-white">{rev.customerName}</h4>
                      <p className="text-[11px] text-amber-300 font-medium">{rev.customerRole}</p>
                      <p className="text-[10px] text-stone-400 mt-0.5">{rev.projectTag}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BOTTOM CTA BANNER */}
        <section className="py-20 bg-gradient-to-r from-amber-900 via-amber-800 to-amber-900 text-white relative overflow-hidden shadow-inner">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight">
              Ready to Craft Your Warm Earthy Sanctuary?
            </h2>
            <p className="text-sm sm:text-base text-amber-100 max-w-2xl mx-auto">
              Get an accurate quote in 60 seconds with our Price Calculator v2, or book a free 3D design consultation with our principal designers today.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                href="/consultation"
                className="w-full sm:w-auto rounded-2xl bg-white py-4 px-8 text-sm font-bold text-stone-900 shadow-2xl hover:bg-stone-100 transition-all"
              >
                Book Free 3D Consultation
              </Link>
              <Link
                href="/calculator"
                className="w-full sm:w-auto rounded-2xl bg-stone-900 border border-amber-600/40 py-4 px-8 text-sm font-bold text-amber-100 hover:bg-stone-800 transition-all"
              >
                Open Price Calculator v2 →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <AIChatWidget />
    </div>
  );
}
