"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { jsPDF } from "jspdf";
import {
  Calculator,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Download,
  ShieldCheck,
  Building2,
  Sliders,
  Layers,
  MapPin,
  Check,
  HelpCircle,
} from "lucide-react";

export default function CalculatorPage() {
  const [step, setStep] = useState(1);
  const [locations, setLocations] = useState<any[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);

  // Step 1: Property Info & State
  const [bhkSize, setBhkSize] = useState("3 BHK");
  const [sqft, setSqft] = useState(1450);
  const [selectedStateId, setSelectedStateId] = useState<number>(1); // Telangana
  const [selectedCityId, setSelectedCityId] = useState<number>(1); // Hyderabad

  // Step 2: Rooms Selection
  const [selectedRooms, setSelectedRooms] = useState<string[]>([
    "Living Room",
    "Master Bedroom",
    "Modular Kitchen",
    "Dining Area",
    "Guest Bedroom",
  ]);

  // Step 3: Material Tier
  const [materialTier, setMaterialTier] = useState("premium"); // budget | premium | luxury

  // Step 4: Add-ons
  const [addOns, setAddOns] = useState<string[]>([
    "False Ceiling & Cove LED",
    "Modular Kitchen Chimney & Quartz Top",
    "Modular Wardrobe Package",
  ]);

  // Step 5: Save/Submit Info
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [quoteSaved, setQuoteSaved] = useState(false);
  const [savedQuoteId, setSavedQuoteId] = useState<number | null>(null);

  useEffect(() => {
    fetchLocations();
    checkAuth();
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await fetch("/api/locations");
      const data = await res.json();
      if (data.ok && data.data) {
        setLocations(data.data);
        if (data.data.length > 0) {
          setSelectedStateId(data.data[0].id);
          if (data.data[0].cities?.length > 0) {
            setSelectedCityId(data.data[0].cities[0].id);
          }
        }
      }
    } catch (e) {
      console.error("Error loading locations for calculator:", e);
    }
  };

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me");
      const data = await res.json();
      if (data.ok && data.data?.user) {
        setCurrentUser(data.data.user);
        setGuestName(data.data.user.name);
        setGuestEmail(data.data.user.email);
        setGuestPhone(data.data.user.phone || "");
      }
    } catch (e) {}
  };

  // Calculations
  const currentState = locations.find((st) => st.id === Number(selectedStateId)) || {
    name: "Telangana",
    baseMultiplier: 1.0,
  };
  const currentCity = currentState.cities?.find((ct: any) => ct.id === Number(selectedCityId)) || {
    name: "Hyderabad",
  };

  const rates: Record<string, number> = {
    budget: 1100,
    premium: 1650,
    luxury: 2400,
  };
  const baseRate = rates[materialTier] || 1650;
  const stateMultiplier = currentState.baseMultiplier || 1.0;
  const baseCost = Math.round(sqft * baseRate * stateMultiplier);

  const addOnPrices: Record<string, number> = {
    "False Ceiling & Cove LED": Math.round(sqft * 160),
    "Modular Wardrobe Package": 135000,
    "Modular Kitchen Chimney & Quartz Top": 85000,
    "Smart Storage & Loft Units": 65000,
    "Pooja Unit with Backlit Jali": 42000,
    "Wall Paneling & Acoustic Baffles": 78000,
    "Automated Circadian Lighting Package": 55000,
  };

  const addOnsCost = addOns.reduce((acc, item) => acc + (addOnPrices[item] || 0), 0);
  const totalEstimatedCost = baseCost + addOnsCost;

  const toggleRoom = (room: string) => {
    if (selectedRooms.includes(room)) {
      setSelectedRooms(selectedRooms.filter((r) => r !== room));
    } else {
      setSelectedRooms([...selectedRooms, room]);
    }
  };

  const toggleAddOn = (item: string) => {
    if (addOns.includes(item)) {
      setAddOns(addOns.filter((i) => i !== item));
    } else {
      setAddOns([...addOns, item]);
    }
  };

  const handleSubmitQuote = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/calculator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUser ? currentUser.id : null,
          guestName: guestName || "Guest User",
          guestEmail: guestEmail || "guest@littleray.in",
          guestPhone: guestPhone || "Not provided",
          cityId: selectedCityId,
          stateId: selectedStateId,
          bhkSize,
          sqft,
          materialTier,
          selectedRooms,
          addOns,
        }),
      });

      const data = await res.json();
      if (data.ok) {
        setQuoteSaved(true);
        setSavedQuoteId(data.data.id);
      }
    } catch (err) {
      console.error("Error saving quote:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const downloadPDFEstimate = () => {
    const doc = new jsPDF();

    // Brand Header
    doc.setFillColor(41, 37, 36); // Stone 900
    doc.rect(0, 0, 210, 42, "F");
    doc.setTextColor(251, 191, 36); // Amber 400
    doc.setFontSize(22);
    doc.text("LITTLE RAY INTERIO", 14, 20);
    doc.setTextColor(245, 245, 244);
    doc.setFontSize(10);
    doc.text("Turnkey Modular Home Interiors & German Precision Execution", 14, 28);
    doc.text(`Official Estimate Quote #${savedQuoteId || Math.floor(Math.random() * 89999 + 10000)}`, 14, 35);

    doc.setTextColor(41, 37, 36);
    doc.setFontSize(14);
    doc.text("Project & Client Details", 14, 55);

    doc.setFontSize(10);
    doc.text(`Client Name: ${guestName || "Valued Client"}`, 14, 65);
    doc.text(`Phone: ${guestPhone || "Not Provided"}`, 14, 72);
    doc.text(`Email: ${guestEmail || "Not Provided"}`, 14, 79);
    doc.text(`Location: ${currentCity.name}, ${currentState.name}`, 120, 65);
    doc.text(`Property Configuration: ${bhkSize} (${sqft} Sq. Ft.)`, 120, 72);
    doc.text(`State Multiplier: ${currentState.baseMultiplier || 1.0}x (${currentState.name} index)`, 120, 79);

    doc.setDrawColor(214, 211, 209);
    doc.line(14, 85, 196, 85);

    doc.setFontSize(14);
    doc.text("Itemized Cost Estimate Breakdown", 14, 95);

    let y = 106;
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text("Scope Item & Material Tier", 14, y);
    doc.text("Specification / Rate", 110, y);
    doc.text("Estimated Cost (INR)", 160, y);
    doc.setFont("helvetica", "normal");
    y += 10;

    // Base cost line
    doc.text(`Turnkey Modular Base Interior (${materialTier.toUpperCase()})`, 14, y);
    doc.text(`${sqft} sqft @ Rs.${baseRate}/sqft x ${stateMultiplier}x`, 110, y);
    doc.text(`Rs. ${baseCost.toLocaleString()}`, 160, y);
    y += 10;

    // Add-ons
    addOns.forEach((addon) => {
      doc.text(`+ ${addon}`, 14, y);
      doc.text("German factory modular unit", 110, y);
      doc.text(`Rs. ${(addOnPrices[addon] || 0).toLocaleString()}`, 160, y);
      y += 9;
    });

    y += 5;
    doc.setDrawColor(41, 37, 36);
    doc.setLineWidth(0.5);
    doc.line(14, y, 196, y);
    y += 10;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("TOTAL ESTIMATED PROJECT INVESTMENT:", 14, y);
    doc.text(`Rs. ${totalEstimatedCost.toLocaleString()}`, 160, y);
    doc.setFont("helvetica", "normal");

    y += 20;
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Our 45-Day Guaranteed Delivery & Warranty Terms:", 14, y);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    y += 8;
    doc.text("1. 10-Year Comprehensive Warranty covering German Blum hydraulic lift fittings and anti-bowing wood channels.", 14, y);
    y += 6;
    doc.text("2. 45-Day Guaranteed Turnaround: If assembly takes over 45 days after design sign-off, Little Ray pays your rent.", 14, y);
    y += 6;
    doc.text("3. Zero Hidden Costs Guarantee: All factory manufacturing rates, transit, and installation are included above.", 14, y);
    y += 6;
    doc.text("4. State-Aware Calibration: Pre-treated boiling-water-proof (BWP) grade plywood configured for local humidity.", 14, y);

    y += 25;
    doc.setFontSize(10);
    doc.text("Authorized Signature & Studio Desk:", 14, y);
    doc.text("Rayna Varma — Head of Operations, Little Ray Interio", 14, y + 6);
    doc.text("Plot 42, Road No. 36, Jubilee Hills, Hyderabad • Phone: +91 40 4850 9900", 14, y + 12);

    doc.save(`Little_Ray_Quote_${savedQuoteId || "Estimate"}.pdf`);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/10 px-4 py-1.5 text-xs font-bold text-amber-900">
              <Calculator className="h-4 w-4 text-amber-700" />
              Interactive Price Calculator v2
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-950 tracking-tight">
              State-Aware Turnkey Interior Estimate
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Recalculate your exact interior cost in real-time as you select your layout, rooms, material finish tier, and state expansion multiplier.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Steps Panel */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200 space-y-8">
              {/* Step indicator pills */}
              <div className="flex items-center justify-between border-b border-stone-200 pb-5 overflow-x-auto no-scrollbar gap-2">
                {[
                  { num: 1, label: "Property & State" },
                  { num: 2, label: "Rooms Selection" },
                  { num: 3, label: "Material Tier" },
                  { num: 4, label: "Add-ons" },
                  { num: 5, label: "Save & Download" },
                ].map((st) => (
                  <button
                    key={st.num}
                    onClick={() => setStep(st.num)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                      step === st.num
                        ? "bg-amber-800 text-white shadow-sm"
                        : step > st.num
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-stone-100 text-stone-500"
                    }`}
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-black/15 text-[10px]">
                      {step > st.num ? "✓" : st.num}
                    </span>
                    <span>{st.label}</span>
                  </button>
                ))}
              </div>

              {/* Step 1: Property size & State */}
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Step 1: Property Size & Location</h3>
                    <p className="text-xs text-stone-500 mt-1">Select your property type and state to apply regional labor/material calibration.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {["1 BHK", "2 BHK", "3 BHK", "4+ BHK / Villa"].map((bhk) => (
                      <button
                        key={bhk}
                        onClick={() => {
                          setBhkSize(bhk);
                          if (bhk === "1 BHK") setSqft(680);
                          if (bhk === "2 BHK") setSqft(1050);
                          if (bhk === "3 BHK") setSqft(1450);
                          if (bhk === "4+ BHK / Villa") setSqft(2600);
                        }}
                        className={`rounded-2xl p-4 text-center border-2 transition-all font-bold text-sm ${
                          bhkSize === bhk
                            ? "border-amber-700 bg-amber-50/80 text-amber-900 shadow-sm"
                            : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                        }`}
                      >
                        {bhk}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-bold text-stone-700">
                      <span>Total Built-up Area:</span>
                      <span className="text-amber-900">{sqft} Sq. Ft.</span>
                    </div>
                    <input
                      type="range"
                      min="400"
                      max="5000"
                      step="50"
                      value={sqft}
                      onChange={(e) => setSqft(Number(e.target.value))}
                      className="w-full accent-amber-800 h-2 bg-stone-200 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[11px] text-stone-400">
                      <span>400 sqft</span>
                      <span>1500 sqft</span>
                      <span>5000+ sqft</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-200">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">State & Multiplier</label>
                      <select
                        value={selectedStateId}
                        onChange={(e) => {
                          const stId = Number(e.target.value);
                          setSelectedStateId(stId);
                          const st = locations.find((l) => l.id === stId);
                          if (st && st.cities?.length > 0) {
                            setSelectedCityId(st.cities[0].id);
                          }
                        }}
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-800 focus:border-amber-700 focus:outline-none"
                      >
                        {locations.map((st) => (
                          <option key={st.id} value={st.id}>
                            {st.name} ({st.status === "live" ? "Live" : st.launchQuarter}) — {st.baseMultiplier}x Base
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1.5">City Experience Hub</label>
                      <select
                        value={selectedCityId}
                        onChange={(e) => setSelectedCityId(Number(e.target.value))}
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-800 focus:border-amber-700 focus:outline-none"
                      >
                        {currentState.cities?.map((ct: any) => (
                          <option key={ct.id} value={ct.id}>
                            {ct.name} ({ct.status === "live" ? "Live Studio" : "Coming Soon Waitlist"})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      onClick={() => setStep(2)}
                      className="rounded-2xl bg-stone-900 text-white px-6 py-3 text-sm font-bold hover:bg-amber-800 transition-colors flex items-center gap-2"
                    >
                      Next: Choose Rooms <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Rooms Selection */}
              {step === 2 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Step 2: Scope of Work / Rooms</h3>
                    <p className="text-xs text-stone-500 mt-1">Select the rooms and spaces included in your turnkey modular execution.</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      "Living Room",
                      "Master Bedroom",
                      "Modular Kitchen",
                      "Dining Area",
                      "Kids / Guest Bedroom",
                      "Bathrooms Modular Vanity",
                      "Foyer & Shoe Rack",
                      "Balcony Lounge & Bar",
                    ].map((room) => {
                      const isSel = selectedRooms.includes(room);
                      return (
                        <button
                          key={room}
                          onClick={() => toggleRoom(room)}
                          className={`rounded-2xl p-4 text-left border-2 transition-all flex items-start justify-between ${
                            isSel
                              ? "border-amber-700 bg-amber-50/80 text-stone-900 shadow-xs"
                              : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                          }`}
                        >
                          <span className="text-xs font-bold leading-tight">{room}</span>
                          <span className={`h-4 w-4 rounded flex items-center justify-center text-[10px] text-white shrink-0 ${isSel ? "bg-amber-800" : "bg-stone-300"}`}>
                            ✓
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-4 border-t border-stone-200">
                    <button
                      onClick={() => setStep(1)}
                      className="rounded-2xl border border-stone-300 px-5 py-2.5 text-xs font-bold text-stone-700 hover:bg-stone-100"
                    >
                      <ArrowLeft className="h-4 w-4 inline mr-1" /> Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      className="rounded-2xl bg-stone-900 text-white px-6 py-3 text-sm font-bold hover:bg-amber-800 transition-colors flex items-center gap-2"
                    >
                      Next: Choose Material Tier <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Material Tier */}
              {step === 3 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Step 3: Choose Your Material Finish Tier</h3>
                    <p className="text-xs text-stone-500 mt-1">From budget-friendly high durability to Italian marble and natural veneer.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {[
                      {
                        tier: "budget",
                        title: "Essential Warmth",
                        rate: "₹1,100 / sqft",
                        desc: "Matte laminate finishes, HDMR core cabinetry, soft-close German runners, and modular kitchen essentials.",
                      },
                      {
                        tier: "premium",
                        title: "Crafted Elegance",
                        rate: "₹1,650 / sqft",
                        desc: "PU-Matte & acrylic finishes, quartz kitchen top, fluted TV console paneling, and false ceiling with cove LEDs.",
                      },
                      {
                        tier: "luxury",
                        title: "Bespoke Ray Luxury",
                        rate: "₹2,400+ / sqft",
                        desc: "Book-matched Italian marble, natural wood veneer, motorized wardrobe lifts, and custom circadian lighting.",
                      },
                    ].map((item) => {
                      const isSel = materialTier === item.tier;
                      return (
                        <div
                          key={item.tier}
                          onClick={() => setMaterialTier(item.tier)}
                          className={`cursor-pointer rounded-2xl p-5 border-2 transition-all flex flex-col justify-between ${
                            isSel
                              ? "border-amber-700 bg-amber-50/90 shadow-md ring-2 ring-amber-500/20"
                              : "border-stone-200 bg-white hover:border-stone-300"
                          }`}
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold uppercase tracking-wider text-amber-900">{item.title}</span>
                              <div className={`h-5 w-5 rounded-full flex items-center justify-center text-xs text-white ${isSel ? "bg-amber-800" : "bg-stone-300"}`}>
                                ✓
                              </div>
                            </div>
                            <div className="text-xl font-serif font-bold text-stone-950">{item.rate}</div>
                            <p className="text-xs text-stone-600 leading-relaxed">{item.desc}</p>
                          </div>
                          <div className="mt-4 pt-3 border-t border-stone-200/60 text-[11px] font-bold text-amber-800 flex items-center gap-1">
                            <ShieldCheck className="h-3.5 w-3.5" /> 10-Yr Blum Warranty
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-4 border-t border-stone-200">
                    <button
                      onClick={() => setStep(2)}
                      className="rounded-2xl border border-stone-300 px-5 py-2.5 text-xs font-bold text-stone-700 hover:bg-stone-100"
                    >
                      <ArrowLeft className="h-4 w-4 inline mr-1" /> Back
                    </button>
                    <button
                      onClick={() => setStep(4)}
                      className="rounded-2xl bg-stone-900 text-white px-6 py-3 text-sm font-bold hover:bg-amber-800 transition-colors flex items-center gap-2"
                    >
                      Next: Custom Add-ons <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4: Add-ons */}
              {step === 4 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Step 4: Premium Modular Add-ons</h3>
                    <p className="text-xs text-stone-500 mt-1">Select specialized architectural features to include in your turnkey quote.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {Object.entries(addOnPrices).map(([name, price]) => {
                      const isSel = addOns.includes(name);
                      return (
                        <button
                          key={name}
                          onClick={() => toggleAddOn(name)}
                          className={`rounded-2xl p-4 text-left border-2 transition-all flex items-center justify-between ${
                            isSel
                              ? "border-amber-700 bg-amber-50/80 text-stone-900 shadow-xs"
                              : "border-stone-200 bg-white text-stone-600 hover:border-stone-300"
                          }`}
                        >
                          <div className="pr-3">
                            <div className="text-xs font-bold text-stone-900">{name}</div>
                            <div className="text-[11px] font-semibold text-amber-800 mt-0.5">₹{price.toLocaleString()}</div>
                          </div>
                          <span className={`h-5 w-5 rounded-full flex items-center justify-center text-xs text-white shrink-0 ${isSel ? "bg-amber-800" : "bg-stone-300"}`}>
                            ✓
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex justify-between pt-4 border-t border-stone-200">
                    <button
                      onClick={() => setStep(3)}
                      className="rounded-2xl border border-stone-300 px-5 py-2.5 text-xs font-bold text-stone-700 hover:bg-stone-100"
                    >
                      <ArrowLeft className="h-4 w-4 inline mr-1" /> Back
                    </button>
                    <button
                      onClick={() => setStep(5)}
                      className="rounded-2xl bg-stone-900 text-white px-6 py-3 text-sm font-bold hover:bg-amber-800 transition-colors flex items-center gap-2"
                    >
                      Review & Generate PDF <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 5: Review & Save Quote */}
              {step === 5 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">Step 5: Lock In Your Estimate & Download PDF</h3>
                    <p className="text-xs text-stone-500 mt-1">Provide contact details to save this exact price bracket to your account and download your PDF estimate.</p>
                  </div>

                  {quoteSaved ? (
                    <div className="rounded-3xl bg-amber-50 p-8 text-center space-y-4 border border-amber-300">
                      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                        <CheckCircle2 className="h-10 w-10" />
                      </div>
                      <h4 className="text-2xl font-serif font-bold text-stone-900">Quote Saved Successfully!</h4>
                      <p className="text-sm text-stone-600 max-w-md mx-auto">
                        Your exact estimate of <strong className="text-amber-900">₹{totalEstimatedCost.toLocaleString()}</strong> has been saved with quote ID <strong>#{savedQuoteId}</strong>. A regional designer from {currentCity.name} will reach out to verify your floor plan.
                      </p>

                      <div className="flex flex-col sm:flex-row justify-center gap-3 pt-4">
                        <button
                          onClick={downloadPDFEstimate}
                          className="rounded-2xl bg-stone-900 text-white px-6 py-3.5 text-sm font-bold hover:bg-amber-800 transition-all flex items-center justify-center gap-2 shadow-lg"
                        >
                          <Download className="h-4 w-4" /> Download Branded PDF Estimate
                        </button>
                        <button
                          onClick={() => {
                            setQuoteSaved(false);
                            setStep(1);
                          }}
                          className="rounded-2xl bg-white border border-stone-300 px-6 py-3.5 text-sm font-bold text-stone-800 hover:bg-stone-100"
                        >
                          Calculate Another Property
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitQuote} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">Your Name *</label>
                          <input
                            type="text"
                            required
                            value={guestName}
                            onChange={(e) => setGuestName(e.target.value)}
                            placeholder="e.g. Vikram Reddy"
                            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-stone-700 mb-1">WhatsApp Phone *</label>
                          <input
                            type="tel"
                            required
                            value={guestPhone}
                            onChange={(e) => setGuestPhone(e.target.value)}
                            placeholder="+91 98490 XXXXX"
                            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-stone-700 mb-1">Email Address (Optional for receipt)</label>
                        <input
                          type="email"
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="vikram@example.com"
                          className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                        />
                      </div>

                      <div className="flex justify-between pt-4 border-t border-stone-200">
                        <button
                          type="button"
                          onClick={() => setStep(4)}
                          className="rounded-2xl border border-stone-300 px-5 py-2.5 text-xs font-bold text-stone-700 hover:bg-stone-100"
                        >
                          <ArrowLeft className="h-4 w-4 inline mr-1" /> Back
                        </button>
                        <div className="flex gap-3">
                          <button
                            type="button"
                            onClick={downloadPDFEstimate}
                            className="rounded-2xl bg-stone-200 text-stone-800 px-5 py-3 text-xs font-bold hover:bg-stone-300 transition-colors flex items-center gap-1.5"
                          >
                            <Download className="h-4 w-4" /> Download PDF Now
                          </button>
                          <button
                            type="submit"
                            disabled={submitting}
                            className="rounded-2xl bg-gradient-to-r from-amber-800 to-amber-900 text-white px-6 py-3 text-sm font-bold hover:from-amber-900 hover:to-amber-950 transition-all shadow-md disabled:opacity-50"
                          >
                            {submitting ? "Saving Quote..." : "Save Quote & Request Consultation →"}
                          </button>
                        </div>
                      </div>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Right Live Summary Sticky Card */}
            <div className="lg:col-span-5 sticky top-28 bg-stone-900 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-500/30 space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-stone-800">
                <span className="text-xs font-serif font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" /> Live Estimate Breakdown
                </span>
                <span className="rounded bg-amber-500/20 px-2.5 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-500/30">
                  {currentState.name} ({stateMultiplier}x)
                </span>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex justify-between items-center text-stone-300">
                  <span>Configuration & Area:</span>
                  <span className="font-bold text-white">{bhkSize} ({sqft} sqft)</span>
                </div>
                <div className="flex justify-between items-center text-stone-300">
                  <span>Finish Tier ({materialTier.toUpperCase()}):</span>
                  <span className="font-bold text-white">₹{baseRate} / sqft</span>
                </div>
                <div className="flex justify-between items-center text-stone-300">
                  <span>Base Turnkey Cost:</span>
                  <span className="font-bold text-white">₹{baseCost.toLocaleString()}</span>
                </div>

                {addOns.length > 0 && (
                  <div className="pt-3 border-t border-stone-800 space-y-2">
                    <span className="text-[11px] font-bold uppercase text-stone-400 block">Selected Add-ons ({addOns.length}):</span>
                    {addOns.map((addon) => (
                      <div key={addon} className="flex justify-between text-xs text-amber-200/90">
                        <span className="truncate max-w-[200px]">• {addon}</span>
                        <span>₹{(addOnPrices[addon] || 0).toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-5 border-t border-stone-800 bg-stone-800/60 p-4 rounded-2xl border border-stone-700/80 space-y-1">
                <div className="text-xs text-stone-400 uppercase font-bold">Total Estimated Investment</div>
                <div className="text-3xl font-serif font-bold text-amber-400">
                  ₹{totalEstimatedCost.toLocaleString()}
                </div>
                <div className="text-[11px] text-stone-400 pt-1 flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Includes 10-Yr Blum Warranty & 45-Day Guarantee
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={downloadPDFEstimate}
                  className="w-full rounded-2xl bg-white text-stone-900 py-3.5 text-xs font-bold hover:bg-stone-100 transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <Download className="h-4 w-4 text-amber-800" /> Download Branded PDF Estimate
                </button>
                <div className="text-center text-[10px] text-stone-400">
                  Exact rates calibrated for {currentCity.name}, {currentState.name}.
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <AIChatWidget />
    </div>
  );
}
