"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { Compass, Filter, Sparkles, MapPin, ArrowRight, Star } from "lucide-react";

export default function PortfolioPage() {
  const [projects, setProjects] = useState<any[]>([]);
  const [cities, setCities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedCityId, setSelectedCityId] = useState<string>("All");
  const [selectedRoomType, setSelectedRoomType] = useState<string>("All");
  const [selectedStyle, setSelectedStyle] = useState<string>("All");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [projRes, locRes] = await Promise.all([
        fetch("/api/projects"),
        fetch("/api/locations"),
      ]);
      const projData = await projRes.json();
      const locData = await locRes.json();

      if (projData.ok && projData.data) {
        setProjects(projData.data);
      }
      if (locData.ok && locData.data) {
        const allCts: any[] = [];
        locData.data.forEach((st: any) => {
          if (st.cities) allCts.push(...st.cities);
        });
        setCities(allCts);
      }
    } catch (e) {
      console.error("Error loading portfolio:", e);
    } finally {
      setLoading(false);
    }
  };

  const filtered = projects.filter((p) => {
    if (selectedCityId !== "All" && p.cityId !== Number(selectedCityId)) return false;
    if (selectedRoomType !== "All" && p.roomType !== selectedRoomType) return false;
    if (selectedStyle !== "All" && p.style !== selectedStyle) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/10 px-4 py-1.5 text-xs font-bold text-amber-900">
              <Compass className="h-4 w-4 text-amber-700" />
              {projects.length > 0 ? `${projects.length} Curated Turnkey Case Studies` : "Live Turnkey Case Studies"}
            </div>
            <h1 className="text-3xl sm:text-6xl font-serif font-bold text-stone-950 tracking-tight">
              Our Turnkey Portfolio
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Explore real apartments, independent villas, and luxury penthouses transformed across Telangana and our upcoming regions. Filter by your city or favorite warm aesthetic.
            </p>
          </div>

          {/* Interactive Before & After Banner */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" /> Featured Before / After Transformation
              </span>
            </div>
            <BeforeAfterSlider
              beforeImage="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&auto=format&fit=crop&q=80"
              afterImage="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&auto=format&fit=crop&q=80"
              beforeLabel="Raw Concrete Shell (Day 1)"
              afterLabel="Fluted Oak Sanctuary (Day 45)"
              title="Kokapet 3 BHK Residence • Interactive Comparison"
            />
          </div>

          {/* Filters Bar */}
          <div className="bg-white rounded-3xl p-6 shadow-md border border-stone-200 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                <Filter className="h-4 w-4 text-amber-700" /> Filter Case Studies
              </span>
              {(selectedCityId !== "All" || selectedRoomType !== "All" || selectedStyle !== "All") && (
                <button
                  onClick={() => {
                    setSelectedCityId("All");
                    setSelectedRoomType("All");
                    setSelectedStyle("All");
                  }}
                  className="text-xs font-semibold text-amber-800 hover:underline"
                >
                  Reset All Filters
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">City Hub</label>
                <select
                  value={selectedCityId}
                  onChange={(e) => setSelectedCityId(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-xs font-semibold text-stone-800 focus:border-amber-700 focus:outline-none"
                >
                  <option value="All">All Cities (Telangana & Upcoming)</option>
                  {cities.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.status === "live" ? "Live" : "Waitlist"})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Room Type</label>
                <select
                  value={selectedRoomType}
                  onChange={(e) => setSelectedRoomType(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-xs font-semibold text-stone-800 focus:border-amber-700 focus:outline-none"
                >
                  <option value="All">All Room Types</option>
                  <option value="Full Home">Full Home</option>
                  <option value="Living Room">Living Room</option>
                  <option value="Kitchen">Kitchen</option>
                  <option value="Master Bedroom">Master Bedroom</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Warm Aesthetic Style</label>
                <select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-xs font-semibold text-stone-800 focus:border-amber-700 focus:outline-none"
                >
                  <option value="All">All Styles</option>
                  <option value="Warm Earthy">Warm Earthy</option>
                  <option value="Scandi Minimal">Scandi Minimal</option>
                  <option value="Modern Luxury">Modern Luxury</option>
                  <option value="Traditional Contemporary">Traditional Contemporary</option>
                </select>
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          {loading ? (
            <div className="text-center py-20 text-stone-500 font-medium text-sm">Loading case studies...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 p-8 space-y-4">
              <h3 className="text-xl font-serif font-bold text-stone-800">No projects found matching these filters</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">Try resetting your filters or check our AI Recommender for tailored styles.</p>
              <button
                onClick={() => {
                  setSelectedCityId("All");
                  setSelectedRoomType("All");
                  setSelectedStyle("All");
                }}
                className="rounded-xl bg-stone-900 text-white px-5 py-2 text-xs font-bold"
              >
                Show All Case Studies
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((project) => (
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

                    {project.city && (
                      <div className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-amber-400" /> {project.city.name}
                      </div>
                    )}
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-serif font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-xs text-stone-600 line-clamp-2 mt-2 leading-relaxed">
                        {project.description}
                      </p>

                      {/* AI Tags */}
                      {project.aiTags?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {project.aiTags.slice(0, 3).map((tag: string, idx: number) => (
                            <span key={idx} className="rounded-md bg-stone-100 px-2 py-0.5 text-[10px] font-medium text-stone-600">
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold text-amber-900 block">{project.budget}</span>
                        <span className="text-[10px] text-stone-400">Fixed Turnkey Price</span>
                      </div>
                      <Link
                        href={`/portfolio/${project.slug}`}
                        className="rounded-xl bg-stone-900 text-white px-3.5 py-2 text-xs font-bold hover:bg-amber-800 transition-colors flex items-center gap-1"
                      >
                        View Case Study <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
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
