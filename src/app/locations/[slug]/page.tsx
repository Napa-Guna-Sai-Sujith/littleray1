import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { cities, states, portfolioProjects, testimonials } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { WaitlistInlineForm } from "@/components/WaitlistInlineForm";
import {
  MapPin,
  Clock,
  CheckCircle2,
  Phone,
  Sparkles,
  Calculator,
  Star,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;

  let foundCity: any = null;
  let foundState: any = null;

  try {
    const cityRes = await db.select().from(cities).where(eq(cities.slug, slug));
    if (cityRes.length > 0) {
      foundCity = cityRes[0];
      const stRes = await db.select().from(states).where(eq(states.id, foundCity.stateId));
      foundState = stRes[0] || null;
    } else {
      const stRes = await db.select().from(states).where(eq(states.slug, slug));
      if (stRes.length > 0) foundState = stRes[0];
    }
  } catch {
    // fallback
  }

  if (foundCity) {
    if (foundCity.status === "live") {
      return {
        title: `${foundCity.name} Turnkey Home Interiors | Little Ray Interio`,
        description: `${foundCity.heroTagline} 45-day guaranteed delivery across ${foundCity.name}. Certified German modular kitchens and wardrobes.`,
        openGraph: {
          title: `Little Ray Interio - ${foundCity.name} Design Studio`,
          description: foundCity.heroTagline,
        },
      };
    } else {
      return {
        title: `Launching Soon in ${foundCity.name} | Little Ray Interio Expansion`,
        description: `Little Ray Interio is bringing signature warm modular home interiors to ${foundCity.name} across ${foundState?.name || "South India"}. Join our VIP priority list for a ₹50,000 fee waiver.`,
      };
    }
  }

  if (foundState) {
    return {
      title: `${foundState.name} Home Interior Operations | Little Ray Interio`,
      description: foundState.description,
    };
  }

  return {
    title: "Locations | Little Ray Interio",
  };
}

export default async function LocationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let city: any = null;
  let state: any = null;
  let localProjects: any[] = [];
  let localReviews: any[] = [];
  let allProjects: any[] = [];

  try {
    const cityRes = await db.select().from(cities).where(eq(cities.slug, slug));
    if (cityRes.length > 0) {
      city = cityRes[0];
      const stRes = await db.select().from(states).where(eq(states.id, city.stateId));
      state = stRes[0] || null;

      localProjects = await db
        .select()
        .from(portfolioProjects)
        .where(eq(portfolioProjects.cityId, city.id))
        .orderBy(desc(portfolioProjects.createdAt));

      localReviews = await db
        .select()
        .from(testimonials)
        .where(eq(testimonials.cityId, city.id))
        .orderBy(desc(testimonials.createdAt));
    }

    allProjects = await db.select().from(portfolioProjects).limit(4);
  } catch {
    // fallback
  }

  if (!city) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
        <Header />
        <main className="flex-1 grid place-items-center p-8 text-center space-y-4">
          <h1 className="text-3xl font-serif font-bold">Location Not Found</h1>
          <p className="text-stone-600">We could not find the city or state you were looking for.</p>
          <Link href="/locations" className="rounded-xl bg-amber-800 text-white px-6 py-3 text-sm font-bold">
            View All Operating Cities →
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1">
        {city.status === "live" ? (
          <section className="relative overflow-hidden pt-12 pb-20 bg-gradient-to-b from-stone-900 via-stone-900 to-amber-950 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 relative z-10">
              <div className="flex items-center gap-2">
                <Link href="/locations" className="text-xs text-amber-300 hover:underline">
                  Where We Operate
                </Link>
                <span className="text-stone-500">/</span>
                <span className="text-xs text-stone-300">{state?.name}</span>
                <span className="text-stone-500">/</span>
                <span className="text-xs font-bold text-white">{city.name}</span>
              </div>

              <div className="max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/20 px-3.5 py-1.5 text-xs font-bold text-emerald-300 border border-emerald-500/30">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
                  Live & Active Turnkey Hub • {city.designerCount || 10} Certified Designers
                </div>

                <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight">
                  Home Interiors in <span className="text-amber-400">{city.name}</span>
                </h1>

                <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
                  {city.heroTagline}
                </p>

                <div className="flex flex-wrap gap-4 pt-2 text-xs sm:text-sm text-stone-300">
                  {city.address && (
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl">
                      <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>{city.address}</span>
                    </div>
                  )}
                  {city.phone && (
                    <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl">
                      <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                      <span>{city.phone}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Link
                    href="/consultation"
                    className="rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 px-8 py-4 text-sm font-bold text-stone-900 shadow-xl hover:scale-105 transition-all text-center"
                  >
                    Book Free {city.name} Consultation
                  </Link>
                  <Link
                    href={`/calculator?cityId=${city.id}&stateId=${state?.id}`}
                    className="rounded-2xl bg-white/10 border border-white/20 px-8 py-4 text-sm font-bold text-white hover:bg-white/20 transition-all text-center flex items-center justify-center gap-2"
                  >
                    <Calculator className="h-4 w-4" />
                    Calculate {city.name} Estimate
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="relative overflow-hidden pt-12 pb-24 bg-gradient-to-b from-amber-950 via-stone-900 to-stone-900 text-white border-b border-amber-900/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3.5 py-1.5 text-xs font-bold text-amber-300 border border-amber-500/30">
                  <Clock className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
                  Expansion Launching {state?.launchQuarter || "Q3 2026"}
                </div>

                <h1 className="text-4xl sm:text-6xl font-serif font-bold tracking-tight">
                  Coming Soon to <span className="text-amber-400">{city.name}</span>, {state?.name}
                </h1>

                <p className="text-base sm:text-lg text-stone-300 leading-relaxed">
                  {city.heroTagline}
                </p>

                <div className="rounded-2xl bg-stone-800/80 p-5 border border-amber-500/30 space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                    <Sparkles className="h-4 w-4" /> VIP Early Access Perks for {city.name} Residents:
                  </div>
                  <ul className="space-y-2 text-xs sm:text-sm text-stone-200">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span><strong>₹50,000 Design Fee Waiver</strong> applied automatically upon launch</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>Priority slot assignment with our Top Principal Designers</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      <span>Complimentary 3D Space Planning and exact price lock</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5">
                <WaitlistInlineForm
                  defaultCity={city.name}
                  defaultState={state?.name || "Andhra Pradesh"}
                  defaultQuarter={state?.launchQuarter || "Q3 2026"}
                />
              </div>
            </div>
          </section>
        )}

        {/* LOCAL PORTFOLIO / CASE STUDIES OR FLAGSHIP PREVIEW */}
        <section className="py-20 bg-[#FAF7F2]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                  {city.status === "live" ? `Crafted in ${city.name}` : "What You Are Getting Upon Launch"}
                </span>
                <h2 className="text-3xl font-serif font-bold text-stone-900 mt-1">
                  {city.status === "live"
                    ? `Recent ${city.name} Interior Case Studies`
                    : "Flagship Modular Turnkey Projects"}
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="rounded-full bg-white border border-stone-300 px-5 py-2.5 text-xs font-bold text-stone-800 hover:border-amber-700 transition-colors"
              >
                Explore Full Gallery →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(localProjects.length > 0 ? localProjects : allProjects).map((project) => (
                <div
                  key={project.id}
                  className="rounded-3xl bg-white overflow-hidden shadow-md border border-stone-200 flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-stone-900">
                    <img
                      src={project.afterImageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="rounded-full bg-stone-900/80 px-3 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-md">
                        {project.style}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-stone-900 leading-snug">{project.title}</h3>
                      <p className="text-xs text-stone-600 mt-2 line-clamp-2">{project.description}</p>
                    </div>
                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-amber-900">
                      <span>{project.budget}</span>
                      <span>⏱️ {project.durationDays} Days</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {city.status === "live" && localReviews.length > 0 && (
          <section className="py-20 bg-stone-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="text-center max-w-2xl mx-auto space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">Verified Voices</span>
                <h2 className="text-3xl font-serif font-bold">What {city.name} Homeowners Say</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {localReviews.map((rev) => (
                  <div key={rev.id} className="rounded-3xl bg-stone-800 p-7 border border-stone-700 shadow-lg space-y-4">
                    <div className="flex text-amber-400">
                      {Array.from({ length: rev.rating || 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm text-stone-200 italic">&quot;{rev.comment}&quot;</p>
                    <div className="pt-3 border-t border-stone-700 text-xs">
                      <span className="font-bold text-white">{rev.customerName}</span>
                      <span className="text-stone-400"> — {rev.customerRole}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
      <AIChatWidget />
    </div>
  );
}
