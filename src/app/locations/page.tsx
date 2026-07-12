"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { WaitlistModal } from "@/components/WaitlistModal";
import { MapPin, Sparkles, CheckCircle2, Clock, ShieldCheck, ArrowRight, Radio, Bell } from "lucide-react";

export default function LocationsPage() {
  const [locations, setLocations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Vijayawada");
  const [selectedState, setSelectedState] = useState("Andhra Pradesh");
  const [selectedQuarter, setSelectedQuarter] = useState("Q3 2026");

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await fetch("/api/locations");
      const data = await res.json();
      if (data.ok && data.data) {
        setLocations(data.data);
      }
    } catch (e) {
      console.error("Error loading locations:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleWaitlistClick = (cityName: string, stateName: string, quarter: string) => {
    setSelectedCity(cityName);
    setSelectedState(stateName);
    setSelectedQuarter(quarter || "Upcoming Phase");
    setWaitlistOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        defaultCity={selectedCity}
        defaultState={selectedState}
        defaultQuarter={selectedQuarter}
      />

      <main className="flex-1 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/10 px-4 py-1.5 text-xs font-bold text-amber-900 border border-amber-800/20">
              <Radio className="h-3.5 w-3.5 text-amber-600 animate-pulse" />
              Multi-State Expansion Architecture
            </div>
            <h1 className="text-4xl sm:text-6xl font-serif font-bold text-stone-950 tracking-tight">
              Where We Operate Across South India
            </h1>
            <p className="text-base sm:text-lg text-stone-700 leading-relaxed">
              Little Ray Interio currently operates 6 live turnkey hubs in <strong className="text-emerald-800">Telangana</strong> and is expanding into <strong className="text-amber-800">Andhra Pradesh</strong> and <strong className="text-amber-800">Karnataka</strong> within the next phase.
            </p>
          </div>

          {/* Architecture Callout box */}
          <div className="rounded-3xl bg-stone-900 text-stone-200 p-8 border border-amber-500/30 shadow-xl max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" /> Zero-Code State Rollout Guarantee
              </span>
              <h3 className="text-lg font-serif font-bold text-white">
                New states & cities are added via pure Data/Config
              </h3>
              <p className="text-xs text-stone-400 leading-relaxed max-w-xl">
                When our expansion team unlocks Andhra Pradesh or Karnataka next quarter, an admin simply toggles the status from <code className="bg-stone-800 text-amber-300 px-1 rounded">&apos;coming_soon&apos;</code> to <code className="bg-stone-800 text-emerald-400 px-1 rounded">&apos;live&apos;</code>. Full indexable SEO landing pages and state-aware pricing activate instantly!
              </p>
            </div>
            <Link
              href="/admin"
              className="rounded-2xl bg-amber-800 px-6 py-3.5 text-xs font-bold text-white hover:bg-amber-700 transition-colors shrink-0 shadow-lg"
            >
              Test Admin Status Toggle →
            </Link>
          </div>

          {/* States & Cities Cards Grid */}
          {loading ? (
            <div className="text-center py-20 text-sm text-stone-500 font-medium">Loading regional network...</div>
          ) : (
            <div className="space-y-12">
              {locations.map((st) => (
                <div
                  key={st.id}
                  className={`rounded-3xl p-8 sm:p-10 border shadow-xl transition-all ${
                    st.status === "live"
                      ? "bg-white border-emerald-300 shadow-emerald-900/5"
                      : "bg-gradient-to-br from-white to-amber-50/50 border-amber-300 shadow-amber-900/5"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 mb-6 border-b border-stone-200 gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900">{st.name}</h2>
                        <span
                          className={`text-xs font-bold uppercase px-3 py-1 rounded-full border flex items-center gap-1.5 ${
                            st.status === "live"
                              ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                              : "bg-amber-100 text-amber-800 border-amber-300"
                          }`}
                        >
                          {st.status === "live" ? (
                            <>
                              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Live Operations
                            </>
                          ) : (
                            <>
                              <Clock className="h-3 w-3" /> Launching {st.launchQuarter}
                            </>
                          )}
                        </span>
                      </div>
                      <p className="text-sm text-stone-600 mt-2 max-w-2xl">{st.description}</p>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs font-bold text-stone-500 uppercase">State Pricing Multiplier</div>
                      <div className="text-2xl font-serif font-bold text-amber-900">
                        {st.baseMultiplier}x <span className="text-xs font-sans font-normal text-stone-500">Baseline</span>
                      </div>
                    </div>
                  </div>

                  {/* Cities Grid within State */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {st.cities?.map((city: any) => (
                      <div
                        key={city.id}
                        className={`rounded-2xl p-6 border transition-all flex flex-col justify-between ${
                          city.status === "live"
                            ? "bg-stone-50/80 border-stone-200 hover:border-emerald-400 hover:shadow-md"
                            : "bg-amber-100/30 border-amber-200/80 hover:border-amber-400 hover:shadow-md"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <h3 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-1.5">
                              <MapPin className="h-4 w-4 text-amber-700" />
                              {city.name}
                            </h3>
                            <span
                              className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                                city.status === "live"
                                  ? "bg-emerald-100 text-emerald-800"
                                  : "bg-amber-200 text-amber-900"
                              }`}
                            >
                              {city.status === "live" ? "Live" : "Coming Soon"}
                            </span>
                          </div>

                          <p className="text-xs text-stone-600 line-clamp-2 leading-relaxed">
                            {city.heroTagline}
                          </p>

                          {city.address && city.status === "live" && (
                            <div className="text-[11px] text-stone-500 pt-1 border-t border-stone-200/60">
                              📍 {city.address}
                            </div>
                          )}
                        </div>

                        <div className="pt-4 mt-4 border-t border-stone-200/80 flex items-center justify-between">
                          {city.status === "live" ? (
                            <>
                              <span className="text-xs font-bold text-emerald-700">
                                {city.designerCount} Certified Designers
                              </span>
                              <Link
                                href={`/locations/${city.slug}`}
                                className="text-xs font-bold text-amber-900 hover:underline flex items-center gap-1"
                              >
                                City Hub <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </>
                          ) : (
                            <>
                              <span className="text-xs font-bold text-amber-800 flex items-center gap-1">
                                <Bell className="h-3 w-3" /> Priority Access
                              </span>
                              <button
                                onClick={() => handleWaitlistClick(city.name, st.name, st.launchQuarter)}
                                className="rounded-lg bg-amber-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-900 transition-colors shadow-2xs"
                              >
                                Notify Me →
                              </button>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
      <AIChatWidget />
    </div>
  );
}
