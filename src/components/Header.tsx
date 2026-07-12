"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sun,
  ChevronDown,
  MapPin,
  Sparkles,
  Calculator,
  Compass,
  ShoppingBag,
  BookOpen,
  LayoutDashboard,
  User,
  LogOut,
  PhoneCall,
  Menu,
  X,
  Radio,
  CheckCircle2,
} from "lucide-react";
import { WaitlistModal } from "./WaitlistModal";

export function Header() {
  const pathname = usePathname();
  const [citiesDropdownOpen, setCitiesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [locations, setLocations] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  // Waitlist Modal State
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Vijayawada");
  const [selectedState, setSelectedState] = useState("Andhra Pradesh");
  const [selectedQuarter, setSelectedQuarter] = useState("Q3 2026");

  useEffect(() => {
    fetchLocations();
    checkAuth();
  }, [pathname]);

  const fetchLocations = async () => {
    try {
      const res = await fetch("/api/locations");
      const data = await res.json();
      if (data.ok && data.data) {
        setLocations(data.data);
      }
    } catch (e) {
      console.error("Error loading header locations:", e);
    }
  };

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (data.ok && data.data?.user) {
        setCurrentUser(data.data.user);
      } else {
        setCurrentUser(null);
      }
    } catch (e) {
      setCurrentUser(null);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setCurrentUser(null);
    setUserDropdownOpen(false);
  };

  const handleQuickDemoLogin = async (email: string) => {
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: email.includes("admin") ? "admin123" : email.includes("designer") ? "designer123" : "demo123" }),
      });
      const data = await res.json();
      if (data.ok) {
        setCurrentUser(data.data.user);
        setUserDropdownOpen(false);
      }
    } catch (e) {
      console.error("Quick demo login error:", e);
    }
  };

  const handleCityClick = (city: any, stateName: string, launchQ: string) => {
    setCitiesDropdownOpen(false);
    setMobileMenuOpen(false);
    if (city.status === "coming_soon") {
      setSelectedCity(city.name);
      setSelectedState(stateName);
      setSelectedQuarter(launchQ || "Upcoming Phase");
      setWaitlistOpen(true);
    }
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

      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-amber-900/10 shadow-xs transition-all">
        {/* Top Announcement Bar */}
        <div className="bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 py-1.5 px-4 text-center text-xs font-medium text-amber-200/90 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-500/30">
            <Radio className="h-3 w-3 text-amber-400 animate-pulse" />
            MULTI-STATE EXPANSION
          </span>
          <span>
            Telangana <strong>Live</strong> across 6 Cities • Launching <strong>Andhra Pradesh (Q3)</strong> & <strong>Karnataka (Q4)</strong>
          </span>
          <Link
            href="/locations"
            className="underline decoration-amber-400 font-semibold hover:text-white transition-colors ml-1 hidden sm:inline"
          >
            Explore Roadmap →
          </Link>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-amber-800 via-amber-700 to-amber-600 text-amber-100 shadow-md group-hover:scale-105 transition-transform">
              <Sun className="h-6 w-6 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-serif font-bold text-stone-900 tracking-tight leading-none group-hover:text-amber-900 transition-colors">
                Little Ray
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-800/90 mt-0.5">
                Interio Studios
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1 sm:gap-2">
            {/* Cities Dropdown */}
            <div className="relative">
              <button
                onClick={() => setCitiesDropdownOpen(!citiesDropdownOpen)}
                onBlur={() => setTimeout(() => setCitiesDropdownOpen(false), 200)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  citiesDropdownOpen || pathname?.startsWith("/locations")
                    ? "bg-amber-800 text-white shadow-sm"
                    : "text-stone-700 hover:bg-stone-200/50"
                }`}
              >
                <MapPin className="h-4 w-4 text-amber-500" />
                <span>Cities & States</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${citiesDropdownOpen ? "rotate-180" : ""}`} />
              </button>

              {citiesDropdownOpen && (
                <div className="absolute left-0 top-full mt-2 w-[520px] rounded-3xl bg-white p-6 shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-150 z-50">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200">
                    <span className="text-xs font-serif font-bold uppercase tracking-wider text-stone-500">
                      Our Operating Network
                    </span>
                    <Link
                      href="/locations"
                      className="text-xs font-semibold text-amber-800 hover:underline flex items-center gap-1"
                    >
                      View Full Expansion Roadmap →
                    </Link>
                  </div>

                  <div className="grid grid-cols-3 gap-5 max-h-[380px] overflow-y-auto pr-1">
                    {locations.map((st) => (
                      <div key={st.id} className="space-y-2.5">
                        <div className="flex items-center gap-1.5 border-b border-stone-100 pb-1.5">
                          <span className="text-xs font-serif font-bold text-stone-900">{st.name}</span>
                          <span
                            className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full ${
                              st.status === "live"
                                ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                                : "bg-amber-100 text-amber-800 border border-amber-300"
                            }`}
                          >
                            {st.status === "live" ? "Live" : st.launchQuarter || "Soon"}
                          </span>
                        </div>

                        <ul className="space-y-1.5">
                          {st.cities?.map((city: any) => (
                            <li key={city.id}>
                              {city.status === "live" ? (
                                <Link
                                  href={`/locations/${city.slug}`}
                                  className="group flex items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 hover:text-amber-900 transition-colors"
                                >
                                  <span className="flex items-center gap-1.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 group-hover:scale-125 transition-transform" />
                                    {city.name}
                                  </span>
                                  <span className="text-[10px] text-emerald-600 font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                    Live →
                                  </span>
                                </Link>
                              ) : (
                                <button
                                  onClick={() => handleCityClick(city, st.name, st.launchQuarter)}
                                  className="w-full text-left group flex items-center justify-between rounded-lg px-2 py-1.5 text-xs font-medium text-stone-500 hover:bg-amber-50/80 hover:text-amber-900 transition-colors border border-dashed border-transparent hover:border-amber-300"
                                >
                                  <span className="flex items-center gap-1.5">
                                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                                    {city.name}
                                  </span>
                                  <span className="text-[9px] bg-amber-100 text-amber-800 px-1 rounded font-bold">
                                    Notify Me
                                  </span>
                                </button>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 pt-4 border-t border-stone-200 bg-stone-50/80 -mx-6 -mb-6 p-4 rounded-b-3xl flex items-center justify-between">
                    <span className="text-xs text-stone-600 font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                      Add new cities purely via Data/Config without new code!
                    </span>
                    <Link
                      href="/admin"
                      className="text-xs font-bold text-stone-900 bg-white border border-stone-300 rounded-full px-3 py-1 hover:border-amber-700 transition-colors shadow-2xs"
                    >
                      Admin Toggle →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/portfolio"
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all flex items-center gap-1.5 ${
                pathname?.startsWith("/portfolio") ? "bg-amber-800 text-white shadow-sm" : "text-stone-700 hover:bg-stone-200/50"
              }`}
            >
              <Compass className="h-4 w-4 text-amber-600" />
              Portfolio
            </Link>

            <Link
              href="/calculator"
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all flex items-center gap-1.5 ${
                pathname === "/calculator" ? "bg-amber-800 text-white shadow-sm" : "text-stone-700 hover:bg-stone-200/50"
              }`}
            >
              <Calculator className="h-4 w-4 text-amber-600" />
              Price Calculator v2
            </Link>

            <Link
              href="/ai-recommender"
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-all flex items-center gap-1.5 ${
                pathname === "/ai-recommender" ? "bg-amber-800 text-white shadow-sm" : "text-stone-700 hover:bg-stone-200/50"
              }`}
            >
              <Sparkles className="h-4 w-4 text-amber-600 fill-amber-500 animate-pulse" />
              AI Recommender
            </Link>

            <Link
              href="/shop"
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-all flex items-center gap-1.5 ${
                pathname?.startsWith("/shop") ? "bg-amber-800 text-white shadow-sm" : "text-stone-700 hover:bg-stone-200/50"
              }`}
            >
              <ShoppingBag className="h-4 w-4 text-amber-600" />
              Shop
            </Link>

            <Link
              href="/blog"
              className={`rounded-full px-3.5 py-2 text-sm font-medium transition-all flex items-center gap-1.5 ${
                pathname?.startsWith("/blog") ? "bg-amber-800 text-white shadow-sm" : "text-stone-700 hover:bg-stone-200/50"
              }`}
            >
              <BookOpen className="h-4 w-4 text-amber-600" />
              Magazine
            </Link>
          </nav>

          {/* Right Action buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* User Account / Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 rounded-full border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-800 hover:border-amber-700 transition-all shadow-2xs"
              >
                {currentUser ? (
                  <>
                    <img src={currentUser.avatarUrl} alt={currentUser.name} className="h-5 w-5 rounded-full object-cover" />
                    <span className="max-w-[100px] truncate">{currentUser.name.split(" ")[0]}</span>
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[9px] uppercase tracking-wider text-amber-800 font-bold">
                      {currentUser.role}
                    </span>
                  </>
                ) : (
                  <>
                    <User className="h-4 w-4 text-amber-700" />
                    <span>Account / Demo Role</span>
                  </>
                )}
                <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
              </button>

              {userDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl bg-white p-4 shadow-2xl border border-stone-200 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {currentUser && (
                    <div className="pb-3 mb-3 border-b border-stone-100">
                      <div className="text-xs font-bold text-stone-900 truncate">{currentUser.name}</div>
                      <div className="text-[11px] text-stone-500 truncate">{currentUser.email}</div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <Link
                      href={currentUser && (currentUser.role === "admin" || currentUser.role === "designer") ? "/admin" : "/dashboard"}
                      onClick={() => setUserDropdownOpen(false)}
                      className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                    >
                      <LayoutDashboard className="h-4 w-4 text-amber-600" />
                      {currentUser && currentUser.role === "admin" ? "Admin CRM Dashboard" : "Customer Dashboard"}
                    </Link>

                    {currentUser?.role !== "admin" && (
                      <Link
                        href="/admin"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-amber-50 hover:text-amber-900 transition-colors"
                      >
                        <LayoutDashboard className="h-4 w-4 text-amber-600" />
                        Go to Admin Portal
                      </Link>
                    )}
                  </div>

                  <div className="mt-3 pt-3 border-t border-stone-100">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-2 px-1">
                      Quick Demo Role Switcher
                    </span>
                    <div className="grid grid-cols-3 gap-1">
                      <button
                        onClick={() => handleQuickDemoLogin("admin@littleray.in")}
                        className="rounded-lg bg-stone-100 py-1.5 text-[10px] font-bold text-stone-800 hover:bg-amber-800 hover:text-white transition-colors"
                      >
                        Admin
                      </button>
                      <button
                        onClick={() => handleQuickDemoLogin("designer@littleray.in")}
                        className="rounded-lg bg-stone-100 py-1.5 text-[10px] font-bold text-stone-800 hover:bg-amber-800 hover:text-white transition-colors"
                      >
                        Designer
                      </button>
                      <button
                        onClick={() => handleQuickDemoLogin("demo@littleray.in")}
                        className="rounded-lg bg-stone-100 py-1.5 text-[10px] font-bold text-stone-800 hover:bg-amber-800 hover:text-white transition-colors"
                      >
                        Customer
                      </button>
                    </div>
                  </div>

                  {currentUser && (
                    <button
                      onClick={handleLogout}
                      className="mt-3 w-full flex items-center justify-center gap-1.5 rounded-xl bg-red-50 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 transition-colors"
                    >
                      <LogOut className="h-3.5 w-3.5" />
                      Log Out
                    </button>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/consultation"
              className="rounded-full bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 px-5 py-2.5 text-xs font-semibold text-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all flex items-center gap-2"
            >
              <PhoneCall className="h-3.5 w-3.5" />
              Book Free Consultation
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden rounded-2xl p-2.5 text-stone-700 hover:bg-stone-200/50 transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-stone-200 px-4 py-6 space-y-4 animate-in slide-in-from-top duration-200">
            <Link
              href="/locations"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between rounded-2xl bg-amber-50 p-3 text-sm font-bold text-amber-900 border border-amber-200"
            >
              <span className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-amber-600" />
                Where We Operate / Expansion Roadmap
              </span>
              <span>→</span>
            </Link>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl bg-stone-100 p-3 text-xs font-semibold text-stone-800"
              >
                <Compass className="h-4 w-4 text-amber-600" />
                Portfolio
              </Link>
              <Link
                href="/calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl bg-stone-100 p-3 text-xs font-semibold text-stone-800"
              >
                <Calculator className="h-4 w-4 text-amber-600" />
                Price Calculator
              </Link>
              <Link
                href="/ai-recommender"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl bg-stone-100 p-3 text-xs font-semibold text-stone-800"
              >
                <Sparkles className="h-4 w-4 text-amber-600" />
                AI Recommender
              </Link>
              <Link
                href="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl bg-stone-100 p-3 text-xs font-semibold text-stone-800"
              >
                <ShoppingBag className="h-4 w-4 text-amber-600" />
                Shop Catalogue
              </Link>
              <Link
                href="/blog"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl bg-stone-100 p-3 text-xs font-semibold text-stone-800"
              >
                <BookOpen className="h-4 w-4 text-amber-600" />
                Magazine
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-2 rounded-xl bg-stone-100 p-3 text-xs font-semibold text-stone-800"
              >
                <LayoutDashboard className="h-4 w-4 text-amber-600" />
                Admin Dashboard
              </Link>
            </div>

            <div className="pt-3 border-t border-stone-200">
              <Link
                href="/consultation"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-amber-800 py-3 text-sm font-semibold text-white shadow-md"
              >
                <PhoneCall className="h-4 w-4" />
                Book Free Consultation
              </Link>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
