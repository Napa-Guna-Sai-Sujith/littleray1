"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AIChatWidget } from "@/components/AIChatWidget";
import { BookOpen, Clock, ArrowRight, User } from "lucide-react";

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/blog");
      const data = await res.json();
      if (data.ok && data.data) {
        setPosts(data.data);
      }
    } catch (e) {
      console.error("Error loading blog:", e);
    } finally {
      setLoading(false);
    }
  };

  const filtered = selectedCategory === "All"
    ? posts
    : posts.filter((p) => p.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col font-sans">
      <Header />

      <main className="flex-1 py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-900/10 px-4 py-1.5 text-xs font-bold text-amber-900">
              <BookOpen className="h-4 w-4 text-amber-700" />
              Little Ray Magazine
            </div>
            <h1 className="text-3xl sm:text-6xl font-serif font-bold text-stone-950 tracking-tight">
              Design Tips & Expansion News
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              Explore how our German modular factories execute in 45 days, budgeting guides for 3 BHK homes, and our official expansion roadmap across Andhra Pradesh and Karnataka.
            </p>
          </div>

          {/* Categories */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 justify-center">
            {["All", "Design Tips", "Budget Guide", "Material 101", "Expansion News"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-amber-800 text-white shadow-sm"
                    : "bg-white border border-stone-300 text-stone-700 hover:border-amber-700"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Posts Grid */}
          {loading ? (
            <div className="text-center py-20 text-stone-500 font-medium text-sm">Loading articles...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filtered.map((post) => (
                <div
                  key={post.id}
                  className="group rounded-3xl bg-white overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-stone-200 flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-stone-900">
                    <img
                      src={post.coverImageUrl}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="rounded-full bg-stone-900/80 px-3 py-1 text-[10px] font-bold text-amber-300 backdrop-blur-md">
                        {post.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-4 text-xs text-stone-400 font-medium">
                        <span className="flex items-center gap-1">
                          <User className="h-3.5 w-3.5 text-amber-700" /> {post.authorName}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-amber-700" /> {post.readTimeMinutes} min read
                        </span>
                      </div>

                      <h3 className="text-xl font-serif font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug">
                        {post.title}
                      </h3>
                      <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {post.tags?.slice(0, 2).map((t: string, idx: number) => (
                          <span key={idx} className="text-[10px] bg-stone-100 text-stone-600 px-2 py-0.5 rounded font-medium">
                            #{t}
                          </span>
                        ))}
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="rounded-xl bg-stone-900 text-white px-4 py-2 text-xs font-bold hover:bg-amber-800 transition-colors flex items-center gap-1"
                      >
                        Read Article <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
      <AIChatWidget />
    </div>
  );
}
