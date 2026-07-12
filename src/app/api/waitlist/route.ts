import { db } from "@/db";
import { waitlistSignups } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const data = await db.select().from(waitlistSignups).orderBy(desc(waitlistSignups.createdAt));
    return NextResponse.json({ ok: true, data });
  } catch (error) {
    console.error("Error fetching waitlist:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch waitlist" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, city, state, interestedQuarter } = body;

    if (!name || !email || !phone || !city || !state) {
      return NextResponse.json({ ok: false, error: "Please fill all required fields" }, { status: 400 });
    }

    const inserted = await db
      .insert(waitlistSignups)
      .values({
        name,
        email,
        phone,
        city,
        state,
        interestedQuarter: interestedQuarter || "Upcoming Phase",
      })
      .returning();

    return NextResponse.json({ ok: true, data: inserted[0] });
  } catch (error) {
    console.error("Error creating waitlist entry:", error);
    return NextResponse.json({ ok: false, error: "Failed to submit waitlist signup" }, { status: 500 });
  }
}
