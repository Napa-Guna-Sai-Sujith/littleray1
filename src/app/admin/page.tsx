"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import {
  LayoutDashboard,
  Users,
  MapPin,
  Compass,
  Star,
  ShoppingBag,
  Bell,
  CheckCircle2,
  RefreshCw,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Sliders,
  AlertCircle,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<"pipeline" | "expansion" | "projects" | "waitlist" | "logs">("pipeline");
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [statusUpdating, setStatusUpdating] = useState<number | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [seedMsg, setSeedMsg] = useState("");

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/data");
      const json = await res.json();
      if (json.ok && json.data) {
        setData(json.data);
      }
    } catch (e) {
      console.error("Admin load error:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateLeadStatus = async (leadId: number, newStatus: string) => {
    try {
      const res = await fetch("/api/admin/data", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "update_lead_status", leadId, newStatus }),
      });
      const json = await res.json();
      if (json.ok) {
        // update local state
        setData((prev: any) => ({
          ...prev,
          leads: prev.leads.map((l: any) => (l.id === leadId ? { ...l, status: newStatus } : l)),
        }));
      }
    } catch (e) {
      console.error("Lead update error:", e);
    }
  };

  const handleToggleLocationStatus = async (type: "state" | "city", id: number, currentStatus: string) => {
    setStatusUpdating(id);
    const newStatus = currentStatus === "live" ? "coming_soon" : "live";
    try {
      const res = await fetch("/api/locations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, id, status: newStatus }),
      });
      const json = await res.json();
      if (json.ok) {
        await fetchAdminData();
      }
    } catch (e) {
      console.error("Location toggle error:", e);
    } finally {
      setStatusUpdating(null);
    }
  };

  const handleRunSeed = async () => {
    setSeeding(true);
    setSeedMsg("");
    try {
      const res = await fetch("/api/seed", { method: "POST" });
      const json = await res.json();
      if (json.ok) {
        setSeedMsg("✓ Database refreshed with 23+ projects, 18 products, & demo leads!");
        await fetchAdminData();
      } else {
        setSeedMsg("Error: " + (json.error || "Failed"));
      }
    } catch (e) {
      setSeedMsg("Network error during seed.");
    } finally {
      setSeeding(false);
    }
  };

  const pipelineStages = ["New", "Contacted", "Site Visit", "Quoted", "Booked", "In Progress", "Delivered"];

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-10 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Top Admin Header Bar */}
          <div className="bg-stone-900 text-white rounded-3xl p-8 shadow-2xl border border-amber-500/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-3.5 py-1 text-xs font-bold text-amber-300 border border-amber-500/30">
                <LayoutDashboard className="h-4 w-4 text-amber-400" />
                Little Ray Operations & CRM Portal
              </div>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
                Role-Based Admin Desk
              </h1>
              <p className="text-xs text-stone-400 max-w-xl leading-relaxed">
                Manage CRM leads, track VIP waitlist signups, and toggle regional state/city expansion status purely via data without writing page code.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <button
                onClick={handleRunSeed}
                disabled={seeding}
                className="rounded-2xl bg-amber-800 hover:bg-amber-700 text-white px-5 py-3 text-xs font-bold transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${seeding ? "animate-spin" : ""}`} />
                {seeding ? "Re-seeding DB..." : "Refresh Demo Seed Data"}
              </button>
              <Link
                href="/"
                className="rounded-2xl bg-white/10 hover:bg-white/20 text-white px-5 py-3 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                Go to Public Site →
              </Link>
            </div>
          </div>

          {seedMsg && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 text-xs font-bold text-emerald-800 flex items-center justify-between">
              <span>{seedMsg}</span>
              <button onClick={() => setSeedMsg("")} className="text-stone-400 hover:text-stone-700">✕</button>
            </div>
          )}

          {/* Quick Metrics Grid */}
          {data && (
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4">
              <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Total Leads</span>
                <div className="text-2xl font-serif font-bold text-stone-900">{data.leads?.length || 0}</div>
                <div className="text-[10px] text-emerald-600 font-semibold">Active CRM Pipeline</div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Waitlist Signups</span>
                <div className="text-2xl font-serif font-bold text-amber-800">{data.waitlist?.length || 0}</div>
                <div className="text-[10px] text-stone-500 font-medium">AP & Karnataka Phase</div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Case Studies</span>
                <div className="text-2xl font-serif font-bold text-stone-900">{data.projects?.length || 0}</div>
                <div className="text-[10px] text-stone-500 font-medium">Live Turnkey Portfolio</div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Verified Reviews</span>
                <div className="text-2xl font-serif font-bold text-stone-900">{data.reviews?.length || 0}</div>
                <div className="text-[10px] text-amber-600 font-semibold">4.9 / 5.0 Avg Rating</div>
              </div>
              <div className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs space-y-1 col-span-2 sm:col-span-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-stone-400">Cities Network</span>
                <div className="text-2xl font-serif font-bold text-emerald-800">{data.cities?.length || 0}</div>
                <div className="text-[10px] text-stone-500 font-medium">Multi-State Config</div>
              </div>
            </div>
          )}

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 border-b border-stone-200 pb-3 overflow-x-auto no-scrollbar">
            {[
              { id: "pipeline", label: "📈 CRM Lead Pipeline", count: data?.leads?.length },
              { id: "expansion", label: "🗺️ Multi-State Rollout Control", count: data?.cities?.length },
              { id: "waitlist", label: "🚀 Priority Waitlist Signups", count: data?.waitlist?.length },
              { id: "projects", label: "🏗️ Portfolio Case Studies", count: data?.projects?.length },
              { id: "logs", label: "🔔 SMS/Email Notification Logs", count: data?.logs?.length },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition-all flex items-center gap-2 whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-amber-800 text-white shadow-md"
                    : "bg-white border border-stone-300 text-stone-700 hover:border-amber-700"
                }`}
              >
                <span>{tab.label}</span>
                {tab.count !== undefined && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${activeTab === tab.id ? "bg-amber-900 text-amber-100" : "bg-stone-100 text-stone-800"}`}>
                    {tab.count}
                  </span>
                )}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 text-stone-500 font-medium text-sm">
              Loading operations data from PostgreSQL...
            </div>
          ) : !data ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 text-red-600 font-bold text-sm">
              Failed to load admin data. Please try refreshing or re-seeding.
            </div>
          ) : (
            <div className="space-y-8">
              {/* TAB 1: CRM LEAD PIPELINE */}
              {activeTab === "pipeline" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-stone-900">CRM Lead Pipeline Kanban View</h3>
                      <p className="text-xs text-stone-500 mt-0.5">Drag or change lead stage to track customer progress from new inquiry to 45-day turnkey delivery.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4 overflow-x-auto pb-4">
                    {pipelineStages.map((stage) => {
                      const stageLeads = data.leads?.filter((l: any) => l.status === stage) || [];
                      return (
                        <div key={stage} className="bg-stone-100/90 rounded-2xl p-4 border border-stone-200/80 min-w-[240px] flex flex-col space-y-3">
                          <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                            <span className="text-xs font-serif font-bold text-stone-800">{stage}</span>
                            <span className="rounded-full bg-amber-800 text-white px-2 py-0.5 text-[10px] font-bold">
                              {stageLeads.length}
                            </span>
                          </div>

                          <div className="space-y-3 flex-1 overflow-y-auto max-h-[500px] pr-1">
                            {stageLeads.length === 0 ? (
                              <div className="text-[11px] text-stone-400 italic py-4 text-center">No leads in {stage}</div>
                            ) : (
                              stageLeads.map((lead: any) => (
                                <div key={lead.id} className="bg-white rounded-xl p-3.5 border border-stone-200 shadow-2xs space-y-2">
                                  <div className="flex items-start justify-between">
                                    <div className="font-bold text-xs text-stone-900">{lead.name}</div>
                                    <span className="text-[9px] bg-amber-100 text-amber-900 font-bold px-1.5 py-0.5 rounded uppercase">
                                      {lead.source}
                                    </span>
                                  </div>

                                  <div className="text-[11px] text-stone-600 space-y-0.5">
                                    <div>📱 {lead.phone}</div>
                                    {lead.email && <div className="truncate">📧 {lead.email}</div>}
                                    {lead.city && <div>📍 {lead.city.name}</div>}
                                    {lead.budgetRange && <div className="text-amber-800 font-bold">💰 {lead.budgetRange}</div>}
                                  </div>

                                  {lead.notes && (
                                    <div className="text-[10px] bg-stone-50 p-2 rounded text-stone-600 italic line-clamp-2 border border-stone-100">
                                      {lead.notes}
                                    </div>
                                  )}

                                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[10px]">
                                    <span className="text-stone-400">Move stage:</span>
                                    <select
                                      value={lead.status}
                                      onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value)}
                                      className="rounded bg-stone-100 border border-stone-300 px-1.5 py-0.5 text-[10px] font-bold text-stone-800 focus:outline-none"
                                    >
                                      {pipelineStages.map((st) => (
                                        <option key={st} value={st}>{st}</option>
                                      ))}
                                    </select>
                                  </div>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: MULTI-STATE EXPANSION ROLLOUT CONTROL */}
              {activeTab === "expansion" && (
                <div className="space-y-8 animate-in fade-in duration-200">
                  <div className="bg-amber-50 rounded-3xl p-6 border border-amber-300 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-bold text-amber-900 uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4" /> Core Architectural Expansion Model
                      </div>
                      <h3 className="text-lg font-serif font-bold text-stone-900">
                        Toggle States & Cities Live Status Purely via Config
                      </h3>
                      <p className="text-xs text-stone-600 leading-relaxed max-w-2xl">
                        Click the status toggle below to instantly switch any city (like Vijayawada, Visakhapatnam, or Bengaluru) from <code className="bg-white px-1 font-bold">&apos;coming_soon&apos;</code> to <code className="bg-white px-1 font-bold text-emerald-700">&apos;live&apos;</code>. Full SEO landing pages and state-aware pricing activate immediately across the entire web app!
                      </p>
                    </div>
                    <Link
                      href="/locations"
                      target="_blank"
                      className="rounded-xl bg-stone-900 text-white px-5 py-3 text-xs font-bold hover:bg-stone-800 shrink-0"
                    >
                      View Live Map UI →
                    </Link>
                  </div>

                  <div className="space-y-6">
                    {data.states?.map((st: any) => {
                      const stCities = data.cities?.filter((c: any) => c.stateId === st.id) || [];
                      return (
                        <div key={st.id} className="bg-white rounded-3xl p-7 border border-stone-200 shadow-md space-y-6">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-5 border-b border-stone-200 gap-4">
                            <div>
                              <div className="flex items-center gap-3">
                                <h3 className="text-2xl font-serif font-bold text-stone-900">{st.name}</h3>
                                <span
                                  className={`text-xs font-bold uppercase px-3 py-1 rounded-full border ${
                                    st.status === "live"
                                      ? "bg-emerald-100 text-emerald-800 border-emerald-300"
                                      : "bg-amber-100 text-amber-800 border-amber-300"
                                  }`}
                                >
                                  {st.status === "live" ? "Live State" : `Soon (${st.launchQuarter})`}
                                </span>
                              </div>
                              <p className="text-xs text-stone-500 mt-1">{st.description}</p>
                            </div>

                            <div className="flex items-center gap-3 shrink-0">
                              <span className="text-xs font-bold text-stone-600">Base Rate: {st.baseMultiplier}x</span>
                              <button
                                onClick={() => handleToggleLocationStatus("state", st.id, st.status)}
                                disabled={statusUpdating === st.id}
                                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm ${
                                  st.status === "live"
                                    ? "bg-stone-800 text-white hover:bg-stone-700"
                                    : "bg-emerald-600 text-white hover:bg-emerald-700"
                                }`}
                              >
                                {statusUpdating === st.id ? "Updating..." : st.status === "live" ? "Set to Coming Soon" : "⚡ Flip State Live"}
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {stCities.map((city: any) => (
                              <div
                                key={city.id}
                                className={`rounded-2xl p-4 border transition-all flex items-center justify-between ${
                                  city.status === "live"
                                    ? "bg-stone-50/90 border-emerald-200"
                                    : "bg-amber-50/50 border-amber-200"
                                }`}
                              >
                                <div className="space-y-1 pr-3 min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="font-serif font-bold text-sm text-stone-900 truncate">{city.name}</span>
                                    <span
                                      className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded ${
                                        city.status === "live" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                                      }`}
                                    >
                                      {city.status}
                                    </span>
                                  </div>
                                  <div className="text-[11px] text-stone-500 truncate">{city.heroTagline}</div>
                                </div>

                                <button
                                  onClick={() => handleToggleLocationStatus("city", city.id, city.status)}
                                  disabled={statusUpdating === city.id}
                                  className={`rounded-xl px-3 py-1.5 text-[11px] font-bold shrink-0 transition-colors ${
                                    city.status === "live"
                                      ? "bg-stone-200 text-stone-800 hover:bg-stone-300"
                                      : "bg-emerald-600 text-white hover:bg-emerald-700 shadow-2xs"
                                  }`}
                                >
                                  {statusUpdating === city.id ? "..." : city.status === "live" ? "Set Soon" : "⚡ Launch Live"}
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: WAITLIST SIGNUPS */}
              {activeTab === "waitlist" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-stone-900">VIP Priority Waitlist Signups</h3>
                      <p className="text-xs text-stone-500">Homeowners who unlocked ₹50,000 design fee waivers for our upcoming Andhra & Karnataka launch.</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-md">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-stone-900 text-white font-bold text-xs uppercase tracking-wider">
                        <tr>
                          <th className="p-4">Customer Name</th>
                          <th className="p-4">Contact Details</th>
                          <th className="p-4">City & State</th>
                          <th className="p-4">Target Launch Quarter</th>
                          <th className="p-4">Waiver Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {data.waitlist?.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="p-8 text-center text-stone-400 italic">No waitlist signups registered yet.</td>
                          </tr>
                        ) : (
                          data.waitlist?.map((entry: any) => (
                            <tr key={entry.id} className="hover:bg-stone-50 transition-colors">
                              <td className="p-4 font-bold text-stone-900">{entry.name}</td>
                              <td className="p-4 font-mono text-xs">
                                <div>📱 {entry.phone}</div>
                                <div className="text-stone-500">📧 {entry.email}</div>
                              </td>
                              <td className="p-4 font-bold text-amber-900">
                                {entry.city}, {entry.state}
                              </td>
                              <td className="p-4 font-semibold text-stone-700">{entry.interestedQuarter || "Upcoming Phase"}</td>
                              <td className="p-4">
                                <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-1 text-xs font-bold border border-emerald-300">
                                  ✓ ₹50,000 Waiver Locked
                                </span>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 4: PORTFOLIO CASE STUDIES */}
              {activeTab === "projects" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-xl font-serif font-bold text-stone-900">Portfolio Case Studies ({data.projects?.length || 0})</h3>
                      <p className="text-xs text-stone-500">Real turnkey transformations showcased across public pages and style quizzes.</p>
                    </div>
                    <Link href="/portfolio" className="rounded-xl bg-stone-900 text-white px-4 py-2 text-xs font-bold">
                      View Public Gallery →
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.projects?.map((proj: any) => (
                      <div key={proj.id} className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-sm flex flex-col justify-between">
                        <div className="aspect-[16/10] bg-stone-900 overflow-hidden relative">
                          <img src={proj.afterImageUrl} alt={proj.title} className="w-full h-full object-cover" />
                          <div className="absolute top-2 left-2 flex gap-1">
                            <span className="bg-stone-900/80 text-amber-300 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              {proj.style}
                            </span>
                            <span className="bg-white/90 text-stone-900 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              {proj.roomType}
                            </span>
                          </div>
                        </div>
                        <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                          <div>
                            <h4 className="font-serif font-bold text-sm text-stone-900 leading-snug">{proj.title}</h4>
                            <p className="text-xs text-stone-500 line-clamp-2 mt-1">{proj.description}</p>
                          </div>
                          <div className="pt-3 border-t border-stone-100 flex justify-between text-xs font-bold text-amber-900">
                            <span>{proj.budget}</span>
                            <span>⏱️ {proj.durationDays} Days</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 5: NOTIFICATION LOGS */}
              {activeTab === "logs" && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-stone-900">Automated Notification Hooks Log</h3>
                    <p className="text-xs text-stone-500">Simulated Twilio SMS and SendGrid email dispatches triggered when customers book consultations.</p>
                  </div>

                  <div className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-md">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-stone-900 text-white font-bold text-xs uppercase tracking-wider">
                        <tr>
                          <th className="p-4">Type</th>
                          <th className="p-4">Recipient</th>
                          <th className="p-4">Subject / Header</th>
                          <th className="p-4">Message Payload</th>
                          <th className="p-4">Status & Timestamp</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100">
                        {data.logs?.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="p-8 text-center text-stone-400 italic">No notifications dispatched yet. Try booking a consultation!</td>
                          </tr>
                        ) : (
                          data.logs?.map((log: any) => (
                            <tr key={log.id} className="hover:bg-stone-50 transition-colors">
                              <td className="p-4 font-bold uppercase">
                                <span className={`px-2.5 py-1 rounded-full text-[10px] ${log.type === "sms" ? "bg-amber-100 text-amber-900" : "bg-blue-100 text-blue-900"}`}>
                                  {log.type === "sms" ? "📱 SMS" : "📧 Email"}
                                </span>
                              </td>
                              <td className="p-4 font-mono font-bold text-stone-800">{log.recipient}</td>
                              <td className="p-4 font-bold text-stone-900">{log.subject}</td>
                              <td className="p-4 text-xs text-stone-600 max-w-md whitespace-pre-wrap">{log.body}</td>
                              <td className="p-4">
                                <span className="text-emerald-700 font-bold flex items-center gap-1 text-xs">
                                  ✓ {log.status}
                                </span>
                                <div className="text-[10px] text-stone-400 mt-0.5 font-mono">
                                  {new Date(log.createdAt || Date.now()).toLocaleTimeString()}
                                </div>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
