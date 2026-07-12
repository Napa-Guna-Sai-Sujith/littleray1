"use client";

import React, { useState } from "react";
import { Sparkles, CheckCircle2, MapPin, Bell } from "lucide-react";

interface WaitlistInlineFormProps {
  defaultCity?: string;
  defaultState?: string;
  defaultQuarter?: string;
}

export function WaitlistInlineForm({
  defaultCity = "Vijayawada",
  defaultState = "Andhra Pradesh",
  defaultQuarter = "Q3 2026",
}: WaitlistInlineFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState(defaultCity);
  const [state, setState] = useState(defaultState);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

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
        setError(data.error || "Please try again.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl bg-[#FAF7F2] p-8 text-stone-900 shadow-2xl border-2 border-amber-500/40">
      {submitted ? (
        <div className="text-center py-8 space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-2xl font-serif font-bold text-stone-900">Spot Confirmed!</h3>
          <p className="text-sm text-stone-600">
            You are on the priority list for <strong className="text-amber-800">{city}, {state}</strong> ({defaultQuarter}). Your <strong className="text-amber-800">₹50,000 design fee waiver</strong> certificate is secured.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 rounded-xl bg-stone-900 px-6 py-2.5 text-xs font-semibold text-white shadow-md"
          >
            Register Another Family Member
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800">
            <Bell className="h-4 w-4 text-amber-600 animate-pulse" />
            Lock In Priority Launch Spot
          </div>

          <div>
            <h3 className="text-xl font-serif font-bold text-stone-900">
              Get Notified When We Launch in <span className="text-amber-700 underline">{defaultCity || city}</span>
            </h3>
            <p className="text-xs text-stone-600 mt-1">
              Join 400+ homeowners across {defaultState || state} who have locked in early access benefits.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {error && <div className="rounded-xl bg-red-50 p-2.5 text-xs text-red-700">{error}</div>}

            <div>
              <label className="block text-xs font-semibold text-stone-600 mb-1">Your Full Name *</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Vikram Reddy"
                className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98490 XXXXX"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">Email *</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-amber-700 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">City</label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-stone-100 px-3.5 py-2 text-xs font-bold text-stone-800"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">State</label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full rounded-xl border border-stone-300 bg-stone-100 px-3.5 py-2 text-xs font-bold text-stone-800"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-amber-800 to-amber-900 py-3.5 text-sm font-bold text-white shadow-lg hover:from-amber-900 hover:to-amber-950 transition-all flex items-center justify-center gap-2"
            >
              {loading ? "Locking Priority..." : "Unlock ₹50,000 Waiver & Join List"}
              <Sparkles className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
