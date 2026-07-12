"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Sun, ShieldCheck, Clock, MapPin, Sparkles, Send, Phone, Mail } from "lucide-react";
import { WaitlistModal } from "./WaitlistModal";

export function Footer() {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Vijayawada");
  const [selectedState, setSelectedState] = useState("Andhra Pradesh");
  const [selectedQuarter, setSelectedQuarter] = useState("Q3 2026");

  const openWaitlist = (city: string, state: string, quarter: string) => {
    setSelectedCity(city);
    setSelectedState(state);
    setSelectedQuarter(quarter);
    setWaitlistOpen(true);
  };

  return (
    <>
      <WaitlistModal
        isOpen={waitlistOpen}
        onClose={() => setWaitlistOpen(false)}
        defaultCity={selectedCity}
        defaultState={selectedState}
        defaultQuarter={selectedQuarter}
      />

      <footer className="bg-[#1C1A17] text-stone-300 pt-16 pb-12 border-t border-amber-900/30">
        {/* Trust Badges Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-14 border-b border-stone-800 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4 p-6 rounded-2xl bg-stone-900/60 border border-stone-800/80">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Clock className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-white">45-Day Guaranteed Delivery</h4>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Precision factory manufacturing in Jubilee Hills ensures zero delays. If we exceed 45 days, we pay your rent!
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 rounded-2xl bg-stone-900/60 border border-stone-800/80">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-white">10-Year Comprehensive Warranty</h4>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Pre-tested German Blum hydraulic channels and boiling-water-proof (BWP) marine plywood built for South Indian climates.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4 p-6 rounded-2xl bg-stone-900/60 border border-stone-800/80">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-base font-serif font-bold text-white">State-Aware Modular Engineering</h4>
              <p className="text-xs text-stone-400 mt-1 leading-relaxed">
                Locally calibrated pricing, material density, and moisture resistance tailored specifically for every city across South India.
              </p>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4 pr-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-amber-700 to-amber-500 text-white shadow-md">
                <Sun className="h-5 w-5" />
              </div>
              <span className="text-2xl font-serif font-bold text-white tracking-tight">Little Ray Interio</span>
            </Link>
            <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
              We create warm earthy sanctuaries across South India using European modular precision. Our transparent pricing and state-aware expansion model make us the most reliable turnkey interior choice.
            </p>
            <div className="space-y-2 pt-2 text-xs">
              <div className="flex items-center gap-2 text-stone-300">
                <Phone className="h-3.5 w-3.5 text-amber-500" />
                <span>+91 40 4850 9900 (Jubilee Hills Flagship Studio)</span>
              </div>
              <div className="flex items-center gap-2 text-stone-300">
                <Mail className="h-3.5 w-3.5 text-amber-500" />
                <span>hello@littleray.in • careers@littleray.in</span>
              </div>
            </div>
          </div>

          {/* Col 2: Telangana Live Cities */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-emerald-400 border-b border-stone-800 pb-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Telangana (Live Now)
            </div>
            <ul className="space-y-2 text-xs">
              <li><Link href="/locations/hyderabad" className="hover:text-amber-400 transition-colors">Hyderabad (Jubilee Hills & Kokapet)</Link></li>
              <li><Link href="/locations/secunderabad" className="hover:text-amber-400 transition-colors">Secunderabad (Cantonment Hub)</Link></li>
              <li><Link href="/locations/warangal" className="hover:text-amber-400 transition-colors">Warangal (Hanamkonda Center)</Link></li>
              <li><Link href="/locations/karimnagar" className="hover:text-amber-400 transition-colors">Karimnagar Studio</Link></li>
              <li><Link href="/locations/nizamabad" className="hover:text-amber-400 transition-colors">Nizamabad Studio</Link></li>
              <li><Link href="/locations/khammam" className="hover:text-amber-400 transition-colors">Khammam Experience Center</Link></li>
            </ul>
          </div>

          {/* Col 3: Andhra & Karnataka Upcoming */}
          <div className="space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-serif font-bold uppercase tracking-wider text-amber-400 border-b border-stone-800 pb-2">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Upcoming Launch (AP & KA)
            </div>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => openWaitlist("Vijayawada", "Andhra Pradesh", "Q3 2026")} className="text-left text-stone-400 hover:text-amber-300 transition-colors flex items-center justify-between w-full">
                  <span>Vijayawada (AP)</span>
                  <span className="text-[10px] text-amber-500 font-bold">Q3 &apos;26</span>
                </button>
              </li>
              <li>
                <button onClick={() => openWaitlist("Visakhapatnam", "Andhra Pradesh", "Q3 2026")} className="text-left text-stone-400 hover:text-amber-300 transition-colors flex items-center justify-between w-full">
                  <span>Visakhapatnam (AP)</span>
                  <span className="text-[10px] text-amber-500 font-bold">Q3 &apos;26</span>
                </button>
              </li>
              <li>
                <button onClick={() => openWaitlist("Guntur", "Andhra Pradesh", "Q3 2026")} className="text-left text-stone-400 hover:text-amber-300 transition-colors flex items-center justify-between w-full">
                  <span>Guntur (AP)</span>
                  <span className="text-[10px] text-amber-500 font-bold">Q3 &apos;26</span>
                </button>
              </li>
              <li>
                <button onClick={() => openWaitlist("Bengaluru", "Karnataka", "Q4 2026")} className="text-left text-stone-400 hover:text-amber-300 transition-colors flex items-center justify-between w-full">
                  <span>Bengaluru (Karnataka)</span>
                  <span className="text-[10px] text-amber-500 font-bold">Q4 &apos;26</span>
                </button>
              </li>
              <li>
                <button onClick={() => openWaitlist("Mysuru", "Karnataka", "Q4 2026")} className="text-left text-stone-400 hover:text-amber-300 transition-colors flex items-center justify-between w-full">
                  <span>Mysuru (Karnataka)</span>
                  <span className="text-[10px] text-amber-500 font-bold">Q4 &apos;26</span>
                </button>
              </li>
              <li>
                <Link href="/locations" className="text-amber-400 font-semibold hover:underline block pt-1">
                  View All 14 Cities & Roadmap →
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Explore & Interactive Tools */}
          <div className="space-y-3">
            <div className="text-xs font-serif font-bold uppercase tracking-wider text-stone-200 border-b border-stone-800 pb-2">
              Interactive Design Suite
            </div>
            <ul className="space-y-2 text-xs">
              <li><Link href="/calculator" className="hover:text-amber-400 transition-colors">Interactive Price Calculator v2</Link></li>
              <li><Link href="/ai-recommender" className="hover:text-amber-400 transition-colors">AI Style Recommender Quiz</Link></li>
              <li><Link href="/portfolio" className="hover:text-amber-400 transition-colors">Before/After Portfolio Gallery</Link></li>
              <li><Link href="/shop" className="hover:text-amber-400 transition-colors">Shop Ray Furnishings & Decor</Link></li>
              <li><Link href="/blog" className="hover:text-amber-400 transition-colors">Little Ray Magazine</Link></li>
              <li><Link href="/admin" className="text-amber-400 font-semibold hover:underline">Admin / Designer CRM Portal</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <div>
            © {new Date().getFullYear()} Little Ray Interio Pvt. Ltd. All rights reserved. Built with Next.js App Router & PostgreSQL.
          </div>
          <div className="flex gap-6">
            <Link href="/locations" className="hover:text-stone-300 transition-colors">Where We Operate</Link>
            <Link href="/consultation" className="hover:text-stone-300 transition-colors">Book Consultation</Link>
            <Link href="/admin" className="hover:text-stone-300 transition-colors">Admin Portal</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
