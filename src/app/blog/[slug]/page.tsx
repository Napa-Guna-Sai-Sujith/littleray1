import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { Clock, User, ArrowLeft, Calendar, Sparkles, Share2 } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    if (res.length > 0) {
      return {
        title: `${res[0].title} | Little Ray Magazine`,
        description: res[0].excerpt,
      };
    }
  } catch {}
  return { title: "Magazine Article | Little Ray Interio" };
}

export default async function BlogPostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let post: any = null;
  let relatedPosts: any[] = [];

  try {
    const res = await db.select().from(blogPosts).where(eq(blogPosts.slug, slug));
    if (res.length > 0) {
      post = res[0];
      relatedPosts = await db
        .select()
        .from(blogPosts)
        .where(eq(blogPosts.category, post.category))
        .limit(3);
    }
  } catch {}

  if (!post) {
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
        <Header />
        <main className="flex-1 grid place-items-center p-8 text-center space-y-4">
          <h1 className="text-3xl font-serif font-bold">Article Not Found</h1>
          <p className="text-stone-600">We could not find the magazine article you were looking for.</p>
          <Link href="/blog" className="rounded-xl bg-stone-900 text-white px-6 py-3 text-sm font-bold">
            Back to Magazine →
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  // Simple markdown-ish line renderer for our seed articles
  const renderFormattedContent = (raw: string) => {
    return raw
      .trim()
      .split("\n")
      .map((line, index) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={index} className="h-4" />;
        if (trimmed.startsWith("# ")) {
          return (
            <h2 key={index} className="text-2xl sm:text-3xl font-serif font-bold text-stone-950 mt-8 mb-4">
              {trimmed.replace("# ", "")}
            </h2>
          );
        }
        if (trimmed.startsWith("## ")) {
          return (
            <h3 key={index} className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-6 mb-3">
              {trimmed.replace("## ", "")}
            </h3>
          );
        }
        if (trimmed.startsWith("- ")) {
          return (
            <li key={index} className="ml-5 list-disc text-sm sm:text-base text-stone-700 leading-relaxed my-1.5">
              {trimmed.replace("- ", "").replace(/\*\*(.*?)\*\*/g, "$1")}
            </li>
          );
        }
        return (
          <p key={index} className="text-sm sm:text-base text-stone-700 leading-relaxed my-3">
            {trimmed.replace(/\*\*(.*?)\*\*/g, "$1")}
          </p>
        );
      });
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <Link
            href="/blog"
            className="text-xs font-bold text-stone-600 hover:text-amber-800 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Magazine Articles
          </Link>

          {/* Article Header */}
          <div className="space-y-4">
            <span className="rounded-full bg-amber-800 text-white px-3.5 py-1 text-xs font-bold inline-block">
              {post.category}
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-950 tracking-tight leading-[1.15]">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-stone-500 border-b border-stone-200 pb-6">
              <span className="flex items-center gap-1.5 font-bold text-stone-800">
                <User className="h-4 w-4 text-amber-700" /> By {post.authorName}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-amber-700" /> {post.readTimeMinutes} min read
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-amber-700" /> {new Date(post.createdAt || Date.now()).toLocaleDateString("en-IN", { month: "long", day: "numeric", year: "numeric" })}
              </span>
            </div>
          </div>

          {/* Cover Image */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-stone-200 aspect-[16/9] bg-stone-900">
            <img src={post.coverImageUrl} alt={post.title} className="w-full h-full object-cover" />
          </div>

          {/* Body Content */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-md border border-stone-200 space-y-4">
            {renderFormattedContent(post.content)}

            {post.tags?.length > 0 && (
              <div className="pt-8 border-t border-stone-200 flex flex-wrap gap-2 items-center">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-400 mr-2">Tags:</span>
                {post.tags.map((tag: string, idx: number) => (
                  <span key={idx} className="rounded-lg bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Lead Magnet CTA Card inside article */}
          <div className="rounded-3xl bg-stone-900 text-white p-8 sm:p-10 shadow-2xl border border-amber-500/30 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                <Sparkles className="h-4 w-4" /> Want to Apply These Design Tips?
              </span>
              <h3 className="text-2xl font-serif font-bold text-white">Get a Free 3D Consultation & Estimate</h3>
              <p className="text-xs text-stone-300 leading-relaxed">
                Our principal designers can translate the exact modular materials and lighting mentioned above into your personal floor plan.
              </p>
            </div>
            <div className="flex flex-col gap-3 shrink-0 w-full sm:w-auto">
              <Link
                href="/consultation"
                className="rounded-2xl bg-amber-500 text-stone-950 px-6 py-3.5 text-xs font-bold hover:bg-amber-400 transition-all text-center"
              >
                Book Free Consultation →
              </Link>
              <Link
                href="/calculator"
                className="rounded-2xl bg-white/10 text-white px-6 py-3.5 text-xs font-bold hover:bg-white/20 transition-all text-center"
              >
                Check Price Calculator v2
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      <AIChatWidget />
    </div>
  );
}
