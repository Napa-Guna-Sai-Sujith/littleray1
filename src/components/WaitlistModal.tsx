"use client";

import React, { useState } from "react";
import { X, Sparkles, CheckCircle2, MapPin, Calendar, Bell } from "lucide-react";

interface WaitlistModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCity?: string;
  defaultState?: string;
  defaultQuarter?: string;
}

export function WaitlistModal({
  isOpen,
  onClose,
  defaultCity = "Vijayawada",
  defaultState = "Andhra Pradesh",
  defaultQuarter = "Q3 2026",
}: WaitlistModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(defaultCity);
  const [state, setState] = useState(defaultState);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          city,
          state,
          interestedQuarter: defaultQuarter,
        }),
      });

      const data = await res.json();
      if (data.ok) {
        setSubmitted(true);
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg rounded-3xl bg-[#FDFBF7] p-8 shadow-2xl border border-amber-900/10">
        <button
          onClick={onClose}
          className="absolute right-6 top-6 rounded-full p-2 text-stone-500 hover:bg-stone-200/60 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/10 text-amber-600 mb-4">
              <CheckCircle2 className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-stone-900">You Are on the VIP Priority List!</h3>
            <p className="mt-3 text-stone-600 max-w-md mx-auto">
              We have locked your spot for our upcoming launch in <strong className="text-amber-800">{city}, {state}</strong>. You have successfully unlocked a <strong className="text-amber-800">₹50,000 design fee waiver</strong> and priority slot allocation when doors open!
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-100/80 px-4 py-2 text-xs font-semibold text-amber-900">
              <Sparkles className="h-4 w-4 text-amber-600" />
              Target Launch: {defaultQuarter}
            </div>
            <div className="mt-8">
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full rounded-xl bg-stone-900 py-3.5 text-sm font-semibold text-amber-100 shadow-md hover:bg-stone-800 transition-all"
              >
                Return to Exploration
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-800 mb-4 border border-amber-500/20">
              <Bell className="h-3.5 w-3.5 text-amber-600 animate-pulse" />
              Expansion Roadmap Waitlist
            </div>
            <h3 className="text-2xl font-serif font-bold text-stone-900">
              Notify Me When Little Ray Launches in <span className="text-amber-700 underline decoration-amber-300">{defaultCity || city}</span>!
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              We are expanding across <strong className="text-stone-800">{defaultState || state}</strong> in <strong className="text-amber-800">{defaultQuarter}</strong>. Join the early-access list for a free 3D design consultation and ₹50,000 design fee waiver upon launch.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="rounded-xl bg-red-50 p-3 text-xs text-red-700 border border-red-200">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Vikram Reddy"
                  className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                    Phone Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98490 XXXXX"
                    className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="vikram@example.com"
                    className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 focus:border-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                    City of Interest
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-stone-100 px-4 py-3 text-sm text-stone-800 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-500 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full rounded-xl border border-stone-300 bg-stone-100 px-4 py-3 text-sm text-stone-800 font-medium"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-amber-700 to-amber-800 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber-900/20 hover:from-amber-800 hover:to-amber-900 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? "Locking Your Priority Access..." : "Unlock Early Bird Waiver & Join Waitlist"}
                <Sparkles className="h-4 w-4" />
              </button>
            </form>

            <div className="mt-4 flex items-center justify-center gap-4 text-xs text-stone-500">
              <span className="flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-amber-600" />
                State-aware pricing
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5 text-amber-600" />
                No spam guarantee
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
