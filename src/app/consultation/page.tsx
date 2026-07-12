"use client";

import React, { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import {
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  Phone,
  Sparkles,
  ShieldCheck,
  User,
  Mail,
  Sliders,
  BellRing,
} from "lucide-react";

export default function ConsultationPage() {
  const [locations, setLocations] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedCityId, setSelectedCityId] = useState<number>(1);
  const [selectedStateId, setSelectedStateId] = useState<number>(1);
  const [preferredSlot, setPreferredSlot] = useState("Morning 10 AM - 1 PM");
  const [budgetRange, setBudgetRange] = useState("₹15L - ₹25 Lakhs");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [createdLead, setCreatedLead] = useState<any>(null);

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const res = await fetch("/api/locations");
      const data = await res.json();
      if (data.ok && data.data) {
        setLocations(data.data);
        if (data.data.length > 0 && data.data[0].cities?.length > 0) {
          setSelectedStateId(data.data[0].id);
          setSelectedCityId(data.data[0].cities[0].id);
        }
      }
    } catch (e) {
      console.error("Error loading locations:", e);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          cityId: selectedCityId,
          stateId: selectedStateId,
          preferredSlot,
          budgetRange,
          notes: notes || `Requested slot: ${preferredSlot}`,
          source: "consultation",
        }),
      });

      const data = await res.json();
      if (data.ok) {
        setSubmitted(true);
        setCreatedLead(data.data);
      } else {
        setError(data.error || "Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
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
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/10 px-4 py-1.5 text-xs font-bold text-amber-900">
              <Calendar className="h-4 w-4 text-amber-700" />
              Direct Studio Scheduling
            </div>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-950 tracking-tight">
              Book Your Free 3D Consultation
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Connect with our principal designers in your city. Receive complimentary 2D/3D layout planning, material samples inspection, and exact price lock with zero commitment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Form / Confirmation */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-stone-200">
              {submitted ? (
                <div className="text-center py-8 space-y-6 animate-in fade-in duration-300">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                    <CheckCircle2 className="h-12 w-12" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-serif font-bold text-stone-900">Consultation Confirmed!</h3>
                    <p className="text-sm text-stone-600 max-w-md mx-auto">
                      Thank you, <strong className="text-stone-900">{name}</strong>. We have assigned your profile to our regional design lead. Your appointment is locked for <strong className="text-amber-900">{preferredSlot}</strong>.
                    </p>
                  </div>

                  {/* Simulated Notification Badge */}
                  <div className="rounded-2xl bg-stone-900 text-stone-200 p-5 border border-amber-500/30 text-left space-y-3 max-w-md mx-auto">
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-400">
                      <BellRing className="h-4 w-4 animate-bounce" /> Automated CRM Hooks Fired:
                    </div>
                    <div className="space-y-1.5 text-xs text-stone-300 font-mono">
                      <div>✓ Twilio SMS sent to {phone}</div>
                      {email && <div>✓ SendGrid Confirmation sent to {email}</div>}
                      <div>✓ Lead #{createdLead?.id || Math.floor(Math.random() * 800 + 100)} created in Admin Pipeline</div>
                    </div>
                  </div>

                  <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3">
                    <button
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                      }}
                      className="rounded-2xl bg-stone-900 text-white px-6 py-3.5 text-xs font-bold hover:bg-amber-800 transition-colors shadow-md"
                    >
                      Schedule Another Appointment
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && <div className="rounded-xl bg-red-50 p-3 text-xs text-red-700">{error}</div>}

                  <div>
                    <h3 className="text-lg font-serif font-bold text-stone-900">1. Your Contact Information</h3>
                    <p className="text-xs text-stone-500 mt-1">We respect your privacy and never spam.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Radhika Varma"
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">WhatsApp Phone *</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98490 XXXXX"
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="radhika@example.com"
                      className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <h3 className="text-lg font-serif font-bold text-stone-900">2. Location & Slot Selection</h3>
                    <p className="text-xs text-stone-500 mt-1">Select your city and preferred consultation window.</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">State & Region</label>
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
                            {st.name} ({st.status === "live" ? "Live" : st.launchQuarter})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 mb-1">City Hub / Experience Center</label>
                      <select
                        value={selectedCityId}
                        onChange={(e) => setSelectedCityId(Number(e.target.value))}
                        className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm font-semibold text-stone-800 focus:border-amber-700 focus:outline-none"
                      >
                        {locations
                          .find((st) => st.id === Number(selectedStateId))
                          ?.cities?.map((ct: any) => (
                            <option key={ct.id} value={ct.id}>
                              {ct.name} ({ct.status === "live" ? "Live Studio" : "Priority Waitlist"})
                            </option>
                          ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-2">Preferred Consultation Slot</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {["Morning 10 AM - 1 PM", "Afternoon 2 PM - 5 PM", "Evening 5 PM - 8 PM"].map((slot) => {
                        const isSel = preferredSlot === slot;
                        return (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => setPreferredSlot(slot)}
                            className={`rounded-xl p-3.5 text-center text-xs font-bold border-2 transition-all ${
                              isSel
                                ? "border-amber-700 bg-amber-50/80 text-amber-900 shadow-2xs"
                                : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                            }`}
                          >
                            <Clock className="h-3.5 w-3.5 inline mr-1 text-amber-700" />
                            {slot.split(" ")[0]} ({slot.split(" ")[1]} {slot.split(" ")[2]})
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <h3 className="text-lg font-serif font-bold text-stone-900">3. Project Scope & Budget</h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {["₹10L - ₹15 Lakhs", "₹15L - ₹25 Lakhs", "₹25 Lakhs+"].map((bdg) => {
                      const isSel = budgetRange === bdg;
                      return (
                        <button
                          type="button"
                          key={bdg}
                          onClick={() => setBudgetRange(bdg)}
                          className={`rounded-xl p-3.5 text-center text-xs font-bold border-2 transition-all ${
                            isSel
                              ? "border-amber-700 bg-amber-50/80 text-amber-900 shadow-2xs"
                              : "border-stone-200 bg-white text-stone-700 hover:border-stone-300"
                          }`}
                        >
                          {bdg}
                        </button>
                      );
                    })}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 mb-1">Floor Plan Details / Special Requests (Optional)</label>
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="e.g. My apartment is in Jubilee Hills, looking for warm fluted wood console..."
                      className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-2xl bg-gradient-to-r from-amber-800 via-amber-700 to-amber-800 py-4 text-base font-bold text-white shadow-xl hover:scale-[1.01] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? "Locking Consultation Slot..." : "Confirm & Lock Free Consultation Slot →"}
                  </button>
                </form>
              )}
            </div>

            {/* Right Information & Guarantees Panel */}
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl bg-stone-900 text-white p-8 shadow-xl border border-amber-500/30 space-y-6">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" /> What Happens After You Book?
                </span>

                <div className="space-y-5 text-xs sm:text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-800 text-white font-bold text-xs">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Instant SMS & Email Confirmation</h4>
                      <p className="text-stone-400 mt-1 leading-relaxed">
                        You will receive an automated verification text with your assigned Principal Designer&apos;s direct number and portfolio.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-800 text-white font-bold text-xs">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Complimentary 2D/3D Space Planning</h4>
                      <p className="text-stone-400 mt-1 leading-relaxed">
                        During your consultation, our designer will walk you through live material samples, Blum soft-close fittings, and 3D mockups.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-800 text-white font-bold text-xs">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-white">Exact Fixed Quote with Zero Escalation</h4>
                      <p className="text-stone-400 mt-1 leading-relaxed">
                        Once designs are approved, our 45-day guaranteed factory manufacturing begins with zero cost surprises.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-800 flex items-center gap-3 text-xs text-stone-300 font-medium">
                  <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
                  <span>Backed by our 10-Year Blum Hardware & Marine Plywood Warranty across South India.</span>
                </div>
              </div>

              {/* Quick Studio Callout */}
              <div className="rounded-3xl bg-amber-50 p-6 border border-amber-200 text-center space-y-2">
                <div className="text-xs font-bold text-amber-900 uppercase">Prefer speaking right now?</div>
                <div className="text-lg font-serif font-bold text-stone-900">+91 40 4850 9900</div>
                <p className="text-xs text-stone-600">Open Monday to Sunday • 10:00 AM to 8:00 PM</p>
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
