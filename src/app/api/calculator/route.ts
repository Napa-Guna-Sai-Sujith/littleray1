import { db } from "@/db";
import { quotes, states } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (userId) {
      const userQuotes = await db
        .select()
        .from(quotes)
        .where(eq(quotes.userId, Number(userId)))
        .orderBy(desc(quotes.createdAt));
      return NextResponse.json({ ok: true, data: userQuotes });
    }

    const allQuotes = await db.select().from(quotes).orderBy(desc(quotes.createdAt));
    return NextResponse.json({ ok: true, data: allQuotes });
  } catch (error) {
    console.error("Error fetching quotes:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch quotes" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      userId,
      guestName,
      guestEmail,
      guestPhone,
      cityId,
      stateId,
      bhkSize,
      sqft,
      materialTier,
      selectedRooms,
      addOns,
    } = body;

    if (!bhkSize || !sqft || !materialTier) {
      return NextResponse.json({ ok: false, error: "BHK size, sqft, and material tier are required" }, { status: 400 });
    }

    // Determine state multiplier
    let stateMultiplier = 1.0;
    if (stateId) {
      const st = await db.select().from(states).where(eq(states.id, Number(stateId)));
      if (st.length > 0 && st[0].baseMultiplier) {
        stateMultiplier = st[0].baseMultiplier;
      }
    }

    // Base rate per sqft
    const rates: Record<string, number> = {
      budget: 1100, // Essential Warmth
      premium: 1650, // Crafted Elegance
      luxury: 2400, // Bespoke Ray
    };

    const baseRate = rates[materialTier] || 1650;
    const baseCost = Math.round(Number(sqft) * baseRate * stateMultiplier);

    // Calculate add-ons cost
    const addOnPrices: Record<string, number> = {
      "False Ceiling & Cove LED": Math.round(Number(sqft) * 160),
      "Modular Wardrobe Package": 135000,
      "Modular Kitchen Chimney & Quartz Top": 85000,
      "Smart Storage & Loft Units": 65000,
      "Pooja Unit with Backlit Jali": 42000,
      "Wall Paneling & Acoustic Baffles": 78000,
      "Automated Circadian Lighting Package": 55000,
    };

    let addOnsCost = 0;
    const addOnList: string[] = Array.isArray(addOns) ? addOns : [];
    for (const item of addOnList) {
      if (addOnPrices[item]) {
        addOnsCost += addOnPrices[item];
      }
    }

    const totalEstimatedCost = baseCost + addOnsCost;

    const inserted = await db
      .insert(quotes)
      .values({
        userId: userId ? Number(userId) : null,
        guestName: guestName || "Guest User",
        guestEmail: guestEmail || null,
        guestPhone: guestPhone || null,
        cityId: cityId ? Number(cityId) : null,
        stateId: stateId ? Number(stateId) : null,
        bhkSize,
        sqft: Number(sqft),
        materialTier,
        selectedRooms: Array.isArray(selectedRooms) ? selectedRooms : [],
        addOns: addOnList,
        totalEstimatedCost,
        stateMultiplier,
        status: userId || guestEmail ? "Submitted" : "Saved",
      })
      .returning();

    return NextResponse.json({
      ok: true,
      data: {
        ...inserted[0],
        breakdown: {
          baseCost,
          addOnsCost,
          totalEstimatedCost,
          baseRate,
          stateMultiplier,
        },
      },
    });
  } catch (error) {
    console.error("Error creating quote:", error);
    return NextResponse.json({ ok: false, error: "Failed to generate quote" }, { status: 500 });
  }
}
