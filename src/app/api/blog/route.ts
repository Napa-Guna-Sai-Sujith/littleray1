import { db } from "@/db";
import { blogPosts } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const slug = searchParams.get("slug");
    const category = searchParams.get("category");

    const allPosts = await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));

    if (slug) {
      const found = allPosts.find((p) => p.slug === slug);
      if (!found) return NextResponse.json({ ok: false, error: "Article not found" }, { status: 404 });
      return NextResponse.json({ ok: true, data: found });
    }

    let filtered = allPosts.filter((p) => p.isPublished);
    if (category && category !== "All") {
      filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    return NextResponse.json({ ok: true, data: filtered });
  } catch (error) {
    console.error("Error fetching blog posts:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch blog posts" }, { status: 500 });
  }
}
