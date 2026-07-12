import { db } from "@/db";
import { portfolioProjects, cities, states } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const cityId = searchParams.get("cityId");
    const slug = searchParams.get("slug");
    const roomType = searchParams.get("roomType");
    const style = searchParams.get("style");

    const allProjects = await db.select().from(portfolioProjects).orderBy(desc(portfolioProjects.id));
    const allCities = await db.select().from(cities);
    const allStates = await db.select().from(states);

    // Attach city and state details to each project
    let enriched = allProjects.map((p) => ({
      ...p,
      city: allCities.find((c) => c.id === p.cityId) || null,
      state: allStates.find((s) => s.id === p.stateId) || null,
    }));

    if (slug) {
      const found = enriched.find((p) => p.slug === slug);
      if (!found) return NextResponse.json({ ok: false, error: "Project not found" }, { status: 404 });
      return NextResponse.json({ ok: true, data: found });
    }

    if (cityId) {
      enriched = enriched.filter((p) => p.cityId === Number(cityId));
    }
    if (roomType && roomType !== "All") {
      enriched = enriched.filter((p) => p.roomType.toLowerCase() === roomType.toLowerCase());
    }
    if (style && style !== "All") {
      enriched = enriched.filter((p) => p.style.toLowerCase() === style.toLowerCase());
    }

    return NextResponse.json({ ok: true, data: enriched });
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch portfolio projects" }, { status: 500 });
  }
}
