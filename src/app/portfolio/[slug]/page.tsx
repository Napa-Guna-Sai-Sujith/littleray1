import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { portfolioProjects, cities, states } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import {
  Compass,
  Clock,
  Sparkles,
  MapPin,
  CheckCircle2,
  Calculator,
  ArrowLeft,
  Calendar,
  ShieldCheck,
} from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await db.select().from(portfolioProjects).where(eq(portfolioProjects.slug, slug));
    if (res.length > 0) {
      return {
        title: `${res[0].title} | Little Ray Interio Case Study`,
        description: res[0].description,
      };
    }
  } catch {}
  return { title: "Portfolio Case Study | Little Ray Interio" };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let project: any = null;
  let city: any = null;
  let state: any = null;
  let relatedProjects: any[] = [];

  try {
    const res = await db.select().from(portfolioProjects).where(eq(portfolioProjects.slug, slug));
    if (res.length > 0) {
      project = res[0];
      if (project.cityId) {
        const ctRes = await db.select().from(cities).where(eq(cities.id, project.cityId));
        if (ctRes.length > 0) {
          city = ctRes[0];
          const stRes = await db.select().from(states).where(eq(states.id, city.stateId));
          state = stRes[0] || null;
        }
      }

      relatedProjects = await db
        .select()
        .from(portfolioProjects)
        .where(eq(portfolioProjects.style, project.style))
        .limit(3);
    }
  } catch {}

  if (!project) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
        <Header />
        <main className="flex-1 grid place-items-center p-8 text-center space-y-4">
          <h1 className="text-3xl font-serif font-bold">Case Study Not Found</h1>
          <p className="text-stone-600">The portfolio project you are looking for does not exist.</p>
          <Link href="/portfolio" className="rounded-xl bg-stone-900 text-white px-6 py-3 text-sm font-bold">
            Back to Portfolio →
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Breadcrumb & Navigation */}
          <div className="flex items-center justify-between">
            <Link href="/portfolio" className="text-xs font-bold text-stone-600 hover:text-amber-800 flex items-center gap-1.5 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to All Projects
            </Link>
            {city && (
              <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300 flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-emerald-600" /> {city.name}, {state?.name || "Telangana"}
              </span>
            )}
          </div>

          {/* Title Banner */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-amber-800 px-3.5 py-1 text-xs font-bold text-white shadow-2xs">
                {project.style}
              </span>
              <span className="rounded-full bg-stone-900 px-3.5 py-1 text-xs font-bold text-stone-200">
                {project.roomType}
              </span>
              <span className="rounded-full bg-amber-100 text-amber-900 px-3 py-1 text-xs font-bold">
                ⏱️ {project.durationDays} Days Execution
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-950 tracking-tight">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-stone-700 max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </div>

          {/* Interactive Before & After Slider */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-700" /> Before / After Transformation Comparison
              </h3>
              <span className="text-xs text-stone-500 font-medium hidden sm:block">
                Drag the vertical divider to compare raw shell vs modular finish
              </span>
            </div>

            <BeforeAfterSlider
              beforeImage={project.beforeImageUrl}
              afterImage={project.afterImageUrl}
              beforeLabel="Raw Concrete Shell (Day 1)"
              afterLabel={`Little Ray ${project.style} Finish (Day ${project.durationDays})`}
            />
          </div>

          {/* Specs & AI Tags Box */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-md space-y-6">
                <h3 className="text-xl font-serif font-bold text-stone-900">Project Highlights & Scope</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2 border-t border-stone-100">
                  <div>
                    <span className="text-xs font-bold text-stone-400 uppercase">Fixed Turnkey Budget</span>
                    <div className="text-2xl font-serif font-bold text-amber-900 mt-1">{project.budget}</div>
                    <span className="text-[11px] text-stone-500">Zero price escalation guarantee</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-400 uppercase">Turnaround Time</span>
                    <div className="text-2xl font-serif font-bold text-stone-900 mt-1">{project.durationDays} Days</div>
                    <span className="text-[11px] text-stone-500">From factory cut to handover</span>
                  </div>
                  <div>
                    <span className="text-xs font-bold text-stone-400 uppercase">Warranty Coverage</span>
                    <div className="text-2xl font-serif font-bold text-emerald-700 mt-1">10 Years</div>
                    <span className="text-[11px] text-stone-500">Blum hardware & marine core</span>
                  </div>
                </div>

                <div className="pt-6 border-t border-stone-100 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                    AI Architectural Tags:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.aiTags?.map((tag: string, idx: number) => (
                      <span key={idx} className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-1.5 text-xs font-semibold text-amber-900">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Gallery Images */}
              {project.galleryImages?.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-xl font-serif font-bold text-stone-900">Project Gallery Views</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.galleryImages.map((img: string, idx: number) => (
                      <div key={idx} className="rounded-2xl overflow-hidden shadow-md bg-stone-900 aspect-[16/10]">
                        <img src={img} alt={`${project.title} view ${idx + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Sticky CTA Card */}
            <div className="lg:col-span-4 sticky top-28 bg-stone-900 text-white rounded-3xl p-8 shadow-2xl border border-amber-500/30 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" /> Want This Exact Style?
                </span>
                <h3 className="text-2xl font-serif font-bold text-white">Recreate {project.style} in Your Home</h3>
                <p className="text-xs text-stone-400 leading-relaxed">
                  Our principal designers can adapt this exact material palette and modular storage configuration for your floor plan.
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <Link
                  href={`/calculator?style=${project.style}`}
                  className="w-full rounded-2xl bg-amber-500 text-stone-950 py-3.5 text-xs font-bold hover:bg-amber-400 transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <Calculator className="h-4 w-4" /> Calculate Your Home Estimate
                </Link>
                <Link
                  href="/consultation"
                  className="w-full rounded-2xl bg-white/10 text-white py-3.5 text-xs font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                >
                  <Calendar className="h-4 w-4 text-amber-400" /> Book Consultation with Designer
                </Link>
              </div>

              <div className="pt-4 border-t border-stone-800 text-[11px] text-stone-400 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>100% transparent pricing and 45-day guaranteed delivery.</span>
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
