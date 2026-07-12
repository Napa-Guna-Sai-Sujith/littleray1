"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { jsPDF } from "jspdf";
import {
  User,
  Calculator,
  Calendar,
  Compass,
  Download,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  LogOut,
} from "lucide-react";

export default function CustomerDashboardPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [quotes, setQuotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfileAndQuotes();
  }, []);

  const fetchProfileAndQuotes = async () => {
    try {
      const meRes = await fetch("/api/auth/me");
      const meData = await meRes.json();
      if (meData.ok && meData.data?.user) {
        setCurrentUser(meData.data.user);
        const qRes = await fetch(`/api/calculator?userId=${meData.data.user.id}`);
        const qData = await qRes.json();
        if (qData.ok && qData.data) {
          setQuotes(qData.data);
        }
      } else {
        // if not logged in, we can also fetch recent quotes if any, or show demo mode
        const qRes = await fetch(`/api/calculator`);
        const qData = await qRes.json();
        if (qData.ok && qData.data) {
          setQuotes(qData.data.slice(0, 5));
        }
      }
    } catch (e) {
      console.error("Dashboard error:", e);
    } finally {
      setLoading(false);
    }
  };

  const downloadQuotePDF = (quote: any) => {
    const doc = new jsPDF();
    doc.setFillColor(41, 37, 36);
    doc.rect(0, 0, 210, 42, "F");
    doc.setTextColor(251, 191, 36);
    doc.setFontSize(22);
    doc.text("LITTLE RAY INTERIO", 14, 20);
    doc.setTextColor(245, 245, 244);
    doc.setFontSize(10);
    doc.text("Turnkey Modular Home Interiors & German Precision Execution", 14, 28);
    doc.text(`Official Saved Quote #${quote.id}`, 14, 35);

    doc.setTextColor(41, 37, 36);
    doc.setFontSize(14);
    doc.text("Saved Estimate Summary", 14, 55);

    doc.setFontSize(10);
    doc.text(`Client Name: ${quote.guestName || currentUser?.name || "Valued Client"}`, 14, 65);
    doc.text(`Configuration: ${quote.bhkSize} (${quote.sqft} Sq. Ft.)`, 14, 72);
    doc.text(`Material Tier: ${quote.materialTier?.toUpperCase()}`, 14, 79);
    doc.text(`State Multiplier: ${quote.stateMultiplier || 1.0}x`, 120, 65);
    doc.text(`Status: ${quote.status}`, 120, 72);

    doc.setDrawColor(214, 211, 209);
    doc.line(14, 85, 196, 85);

    let y = 98;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(13);
    doc.text("TOTAL ESTIMATED PROJECT COST:", 14, y);
    doc.text(`Rs. ${quote.totalEstimatedCost.toLocaleString()}`, 130, y);

    y += 20;
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Includes 10-Year Comprehensive Blum Warranty and 45-Day Guaranteed Turnaround.", 14, y);

    doc.save(`Little_Ray_Quote_${quote.id}.pdf`);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Profile Header */}
          <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-10 shadow-2xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <img
                src={currentUser?.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80"}
                alt="Avatar"
                className="h-16 w-16 rounded-2xl object-cover border-2 border-amber-400"
              />
              <div className="space-y-1">
                <span className="rounded-full bg-amber-500/20 px-3 py-0.5 text-[10px] font-bold text-amber-300 border border-amber-500/30 uppercase">
                  {currentUser?.role || "Customer Account"}
                </span>
                <h1 className="text-2xl sm:text-4xl font-serif font-bold text-white">
                  Welcome, {currentUser?.name || "Sneha & Vikram K."}
                </h1>
                <p className="text-xs text-stone-400">{currentUser?.email || "demo@littleray.in"} • 45-Day Turnaround Client</p>
              </div>
            </div>

            <div className="flex gap-3 shrink-0">
              <Link
                href="/calculator"
                className="rounded-2xl bg-amber-500 text-stone-950 px-5 py-3 text-xs font-bold hover:bg-amber-400 transition-all flex items-center gap-1.5 shadow-md"
              >
                <Calculator className="h-4 w-4" /> New Price Estimate
              </Link>
              <Link
                href="/consultation"
                className="rounded-2xl bg-white/10 text-white px-5 py-3 text-xs font-bold hover:bg-white/20 transition-all flex items-center gap-1.5"
              >
                <Calendar className="h-4 w-4 text-amber-400" /> Book Consultation
              </Link>
            </div>
          </div>

          {/* Quick Stats / Status Banner */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-md flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-800">
                <Calculator className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Saved Quotes</span>
                <h3 className="text-2xl font-serif font-bold text-stone-900">{quotes.length} Estimates</h3>
                <p className="text-[11px] text-emerald-600 font-semibold mt-0.5">Ready for 3D Verification</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-md flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-700">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Warranty Status</span>
                <h3 className="text-2xl font-serif font-bold text-stone-900">10-Year Blum Active</h3>
                <p className="text-[11px] text-stone-500 mt-0.5">Pre-registered with German channels</p>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-stone-200 shadow-md flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-stone-900 text-amber-400">
                <Clock className="h-6 w-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider">Turnaround Promise</span>
                <h3 className="text-2xl font-serif font-bold text-stone-900">45-Day Guarantee</h3>
                <p className="text-[11px] text-stone-500 mt-0.5">Or rent reimbursement active</p>
              </div>
            </div>
          </div>

          {/* Saved Quotes Table */}
          <div className="space-y-4">
            <h3 className="text-2xl font-serif font-bold text-stone-900">Your Saved Price Estimates ({quotes.length})</h3>
            <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-md">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-stone-900 text-white font-bold text-xs uppercase tracking-wider">
                  <tr>
                    <th className="p-4">Quote ID</th>
                    <th className="p-4">Property & Size</th>
                    <th className="p-4">Material Tier</th>
                    <th className="p-4">Total Estimated Cost</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-stone-500">Loading your saved estimates...</td>
                    </tr>
                  ) : quotes.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="p-8 text-center text-stone-400 italic">No saved estimates yet. Try our interactive Price Calculator!</td>
                    </tr>
                  ) : (
                    quotes.map((q) => (
                      <tr key={q.id} className="hover:bg-stone-50 transition-colors">
                        <td className="p-4 font-mono font-bold text-stone-800">#{q.id}</td>
                        <td className="p-4 font-bold text-stone-900">
                          {q.bhkSize} <span className="text-xs font-normal text-stone-500">({q.sqft} sqft)</span>
                        </td>
                        <td className="p-4 uppercase font-bold text-amber-900">{q.materialTier}</td>
                        <td className="p-4 font-serif font-bold text-stone-950 text-base">
                          ₹{q.totalEstimatedCost?.toLocaleString()}
                        </td>
                        <td className="p-4">
                          <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-1 text-xs font-bold border border-emerald-300">
                            ✓ {q.status || "Saved"}
                          </span>
                        </td>
                        <td className="p-4 text-right space-x-2">
                          <button
                            onClick={() => downloadQuotePDF(q)}
                            className="rounded-xl bg-stone-900 text-white px-3.5 py-1.5 text-xs font-bold hover:bg-amber-800 transition-colors inline-flex items-center gap-1"
                          >
                            <Download className="h-3.5 w-3.5" /> PDF
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <AIChatWidget />
    </div>
  );
}
