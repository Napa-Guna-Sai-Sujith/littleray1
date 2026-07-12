"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Sliders,
  Palette,
  Home,
  ShieldCheck,
  Compass,
} from "lucide-react";

export default function AIRecommenderPage() {
  const [colorPalette, setColorPalette] = useState("Warm Earthy");
  const [roomType, setRoomType] = useState("Full Home");
  const [budget, setBudget] = useState("₹10L - ₹20 Lakhs");
  const [priority, setPriority] = useState("Aesthetic & Lighting");

  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<any>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/ai-recommender", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ colorPalette, roomType, budget, priority }),
      });
      const data = await res.json();
      if (data.ok && data.data) {
        setRecommendation(data.data);
      }
    } catch (e) {
      console.error("Recommender error:", e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/10 px-4 py-1.5 text-xs font-bold text-amber-900 border border-amber-800/20">
              <Sparkles className="h-4 w-4 text-amber-700 fill-amber-600 animate-pulse" />
              Little Ray AI Style Engine
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-950 tracking-tight">
              AI Design Recommender
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Answer 4 quick questions about your taste and requirements to receive exact matching case studies, color swatch palettes, and architectural material recommendations tailored to your space.
            </p>
          </div>

          {!recommendation ? (
            <form onSubmit={handleGenerate} className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 shadow-2xl border border-stone-200 space-y-10">
              {/* Question 1 */}
              <div className="space-y-4">
                <label className="block text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-800 text-xs text-white">1</span>
                  What aesthetic & color palette resonates with you?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { title: "Warm Earthy", desc: "Fluted oak, terracotta, sand tones & warm cove LEDs.", color: "bg-amber-700" },
                    { title: "Scandi Minimal", desc: "Sage green, birch wood, clean lines & uncluttered utility.", color: "bg-emerald-800" },
                    { title: "Modern Luxury", desc: "Italian bookmatched marble, brass inlay & velvet seating.", color: "bg-stone-900" },
                    { title: "Traditional Contemporary", desc: "Teakwood swings, brass Kakatiya motifs & modern lighting.", color: "bg-amber-950" },
                  ].map((item) => {
                    const isSel = colorPalette === item.title;
                    return (
                      <div
                        key={item.title}
                        onClick={() => setColorPalette(item.title)}
                        className={`cursor-pointer rounded-2xl p-5 border-2 transition-all space-y-2.5 ${
                          isSel
                            ? "border-amber-700 bg-amber-50/80 shadow-md ring-2 ring-amber-500/20"
                            : "border-stone-200 bg-white hover:border-stone-300"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className={`h-4 w-4 rounded-full ${item.color}`} />
                          <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[10px] text-white ${isSel ? "bg-amber-800" : "bg-stone-300"}`}>
                            ✓
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-stone-900">{item.title}</h4>
                        <p className="text-xs text-stone-500 leading-relaxed">{item.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Question 2 */}
              <div className="space-y-4 pt-6 border-t border-stone-200">
                <label className="block text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-800 text-xs text-white">2</span>
                  What primary space are you designing?
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {["Living Room", "Kitchen", "Master Bedroom", "Full Home"].map((room) => {
                    const isSel = roomType === room;
                    return (
                      <button
                        type="button"
                        key={room}
                        onClick={() => setRoomType(room)}
                        className={`rounded-2xl p-4 text-center font-bold text-sm border-2 transition-all ${
                          isSel
                            ? "border-amber-700 bg-amber-50/80 text-amber-900 shadow-sm"
                            : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                        }`}
                      >
                        {room}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 3 */}
              <div className="space-y-4 pt-6 border-t border-stone-200">
                <label className="block text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-800 text-xs text-white">3</span>
                  What is your target budget bracket?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {["Under ₹10 Lakhs", "₹10L - ₹20 Lakhs", "₹20 Lakhs+"].map((bdg) => {
                    const isSel = budget === bdg;
                    return (
                      <button
                        type="button"
                        key={bdg}
                        onClick={() => setBudget(bdg)}
                        className={`rounded-2xl p-4 text-center font-bold text-sm border-2 transition-all ${
                          isSel
                            ? "border-amber-700 bg-amber-50/80 text-amber-900 shadow-sm"
                            : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                        }`}
                      >
                        {bdg}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Question 4 */}
              <div className="space-y-4 pt-6 border-t border-stone-200">
                <label className="block text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-800 text-xs text-white">4</span>
                  What is your highest execution priority?
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "Storage & Utility (Modular pull-downs)",
                    "Aesthetic & Lighting (Fluted wood & cove LEDs)",
                    "Child & Pet Friendly (Anti-scratch laminates)",
                    "Quick 30-Day Move-in (Priority factory execution)",
                  ].map((prio) => {
                    const cleanPrio = prio.split(" (")[0];
                    const isSel = priority === cleanPrio;
                    return (
                      <button
                        type="button"
                        key={prio}
                        onClick={() => setPriority(cleanPrio)}
                        className={`rounded-2xl p-4 text-left font-bold text-xs sm:text-sm border-2 transition-all flex items-center justify-between ${
                          isSel
                            ? "border-amber-700 bg-amber-50/80 text-amber-900 shadow-sm"
                            : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                        }`}
                      >
                        <span>{prio}</span>
                        <span className={`h-4 w-4 rounded-full flex items-center justify-center text-[10px] text-white shrink-0 ${isSel ? "bg-amber-800" : "bg-stone-300"}`}>
                          ✓
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-6 border-t border-stone-200 flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 px-10 py-4 text-base font-bold text-white shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {loading ? (
                    "Analyzing Style DNA..."
                  ) : (
                    <>
                      Generate Custom AI Curation <Sparkles className="h-5 w-5" />
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-12 animate-in fade-in duration-300">
              {/* Recommendation Rationale Card */}
              <div className="rounded-3xl bg-stone-900 text-white p-8 sm:p-12 shadow-2xl border border-amber-500/30 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-stone-800">
                  <div>
                    <span className="rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-bold text-amber-300 border border-amber-500/30 inline-flex items-center gap-1.5 mb-2">
                      <Sparkles className="h-3.5 w-3.5 text-amber-400" /> Curation Complete
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white">{recommendation.headline}</h2>
                  </div>
                  <button
                    onClick={() => setRecommendation(null)}
                    className="rounded-2xl bg-stone-800 px-5 py-2.5 text-xs font-bold text-stone-300 hover:bg-stone-700 transition-colors flex items-center gap-1.5 shrink-0 self-start"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Retake Quiz
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-8 space-y-4">
                    <h3 className="text-base font-serif font-bold text-amber-300">Why This Matches Your Lifestyle:</h3>
                    <p className="text-sm sm:text-base text-stone-300 leading-relaxed whitespace-pre-wrap">
                      {recommendation.rationale}
                    </p>

                    <div className="pt-4 space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">Recommended Specifications & Hardware:</h4>
                      <div className="flex flex-wrap gap-2">
                        {recommendation.recommendedMaterials?.map((mat: string, idx: number) => (
                          <span key={idx} className="rounded-xl bg-stone-800/90 border border-stone-700 px-3 py-1.5 text-xs font-medium text-stone-200">
                            ✓ {mat}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Color Swatches */}
                  <div className="lg:col-span-4 bg-stone-800/80 rounded-2xl p-6 border border-stone-700 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <Palette className="h-4 w-4" /> Recommended Palette Swatches
                    </h4>
                    <div className="grid grid-cols-4 gap-2">
                      {recommendation.colorScheme?.map((hex: string, idx: number) => (
                        <div key={idx} className="space-y-1 text-center">
                          <div className="h-14 w-full rounded-xl shadow-inner border border-white/20" style={{ backgroundColor: hex }} />
                          <span className="text-[10px] font-mono text-stone-400">{hex}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-stone-700 text-xs text-stone-300">
                      <strong>Guaranteed Timeline:</strong> {recommendation.estimatedDuration || "45 Days"}
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-stone-400 flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                    Our principal designers can adapt this exact style to your 2D/3D floor plan for free.
                  </div>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <Link
                      href="/calculator"
                      className="w-full sm:w-auto rounded-2xl bg-white/10 px-6 py-3 text-xs font-bold text-white hover:bg-white/20 transition-all text-center"
                    >
                      Check Cost in Calculator →
                    </Link>
                    <Link
                      href="/consultation"
                      className="w-full sm:w-auto rounded-2xl bg-amber-500 text-stone-950 px-6 py-3 text-xs font-bold hover:bg-amber-400 transition-all text-center"
                    >
                      Book Free 3D Consultation
                    </Link>
                  </div>
                </div>
              </div>

              {/* Matched Portfolio Projects Grid */}
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-serif font-bold text-stone-900">Exact Matched Case Studies from Our Portfolio</h3>
                  <Link href="/portfolio" className="text-xs font-bold text-amber-800 hover:underline">View All Projects →</Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {recommendation.matchedProjects?.map((project: any) => (
                    <div key={project.id} className="rounded-3xl bg-white overflow-hidden shadow-lg border border-stone-200 flex flex-col justify-between">
                      <div className="relative aspect-[16/10] bg-stone-900 overflow-hidden">
                        <img src={project.afterImageUrl} alt={project.title} className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 flex gap-1.5">
                          <span className="rounded-full bg-stone-900/80 px-3 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-md">
                            {project.style}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="text-lg font-serif font-bold text-stone-900 leading-snug">{project.title}</h4>
                          <p className="text-xs text-stone-600 mt-2 leading-relaxed">{project.description}</p>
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
            </div>
          )}
        </div>
      </main>

      <Footer />
      <AIChatWidget />
    </div>
  );
}
