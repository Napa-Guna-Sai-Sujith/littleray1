import { db } from "@/db";
import { states, cities } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const allStates = await db.select().from(states).orderBy(asc(states.id));
    const allCities = await db.select().from(cities).orderBy(asc(cities.id));

    // Group cities by state
    const statesWithCities = allStates.map((state) => ({
      ...state,
      cities: allCities.filter((c) => c.stateId === state.id),
    }));

    return NextResponse.json({ ok: true, data: statesWithCities });
  } catch (error) {
    console.error("Error fetching locations:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch locations" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { type, id, status, launchQuarter, baseMultiplier, description } = body;

    if (!type || !id || !status) {
      return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
    }

    if (type === "state") {
      const updateData: Record<string, unknown> = { status };
      if (launchQuarter !== undefined) updateData.launchQuarter = launchQuarter;
      if (baseMultiplier !== undefined) updateData.baseMultiplier = Number(baseMultiplier);
      if (description !== undefined) updateData.description = description;

      const updated = await db
        .update(states)
        .set(updateData)
        .where(eq(states.id, Number(id)))
        .returning();

      return NextResponse.json({ ok: true, data: updated[0] });
    } else if (type === "city") {
      const updateData: Record<string, unknown> = { status };
      if (body.heroTagline !== undefined) updateData.heroTagline = body.heroTagline;
      if (body.designerCount !== undefined) updateData.designerCount = Number(body.designerCount);

      const updated = await db
        .update(cities)
        .set(updateData)
        .where(eq(cities.id, Number(id)))
        .returning();

      return NextResponse.json({ ok: true, data: updated[0] });
    }

    return NextResponse.json({ ok: false, error: "Invalid type" }, { status: 400 });
  } catch (error) {
    console.error("Error updating location status:", error);
    return NextResponse.json({ ok: false, error: "Failed to update status" }, { status: 500 });
  }
}
