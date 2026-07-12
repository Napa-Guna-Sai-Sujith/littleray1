import { db } from "@/db";
import { testimonials, cities } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const allReviews = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    const allCities = await db.select().from(cities);

    const enriched = allReviews.map((r) => ({
      ...r,
      city: allCities.find((c) => c.id === r.cityId) || null,
    }));

    return NextResponse.json({ ok: true, data: enriched });
  } catch (error) {
    console.error("Error fetching reviews:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch reviews" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { customerName, customerRole, cityId, rating, comment, projectTag, photoUrl } = body;

    if (!customerName || !comment) {
      return NextResponse.json({ ok: false, error: "Name and comment are required" }, { status: 400 });
    }

    const inserted = await db
      .insert(testimonials)
      .values({
        customerName,
        customerRole: customerRole || "Verified Customer",
        cityId: cityId ? Number(cityId) : null,
        rating: rating ? Number(rating) : 5,
        comment,
        projectTag: projectTag || "Home Interior Project",
        photoUrl: photoUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
        isVerified: true,
      })
      .returning();

    return NextResponse.json({ ok: true, data: inserted[0] });
  } catch (error) {
    console.error("Error submitting review:", error);
    return NextResponse.json({ ok: false, error: "Failed to submit review" }, { status: 500 });
  }
}
