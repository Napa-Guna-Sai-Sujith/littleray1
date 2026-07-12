import { db } from "@/db";
import { leads, notificationLogs } from "@/db/schema";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, phone, cityId, stateId, source, budgetRange, preferredSlot, notes } = body;

    if (!name || !phone) {
      return NextResponse.json({ ok: false, error: "Name and phone are required" }, { status: 400 });
    }

    // 1. Insert Lead into CRM pipeline
    const inserted = await db
      .insert(leads)
      .values({
        name,
        email: email || "no-email@littleray.in",
        phone,
        cityId: cityId ? Number(cityId) : null,
        stateId: stateId ? Number(stateId) : null,
        source: source || "consultation",
        status: "New",
        budgetRange: budgetRange || "Not specified",
        preferredSlot: preferredSlot || "Any available slot",
        notes: notes || "Booked via website consultation form",
      })
      .returning();

    // 2. Simulate Twilio SMS Notification Hook
    await db.insert(notificationLogs).values({
      recipient: phone,
      type: "sms",
      subject: "Consultation Confirmed",
      body: `Hi ${name}, your Free Consultation with Little Ray Interio is booked for slot: ${preferredSlot || "Priority Assignment"}. Our designer will call you shortly!`,
      status: "sent",
    });

    // 3. Simulate SendGrid Email Notification Hook
    if (email) {
      await db.insert(notificationLogs).values({
        recipient: email,
        type: "email",
        subject: "Your Little Ray Interio Design Consultation is Confirmed!",
        body: `Dear ${name},\n\nWe have received your request for a Free 3D Design Consultation. Our regional design lead has been assigned to your profile.\n\nSlot: ${preferredSlot || "As requested"}\nBudget Bracket: ${budgetRange || "To be discussed"}\n\nWarm regards,\nLittle Ray Interio Team`,
        status: "sent",
      });
    }

    return NextResponse.json({ ok: true, data: inserted[0] });
  } catch (error) {
    console.error("Error booking consultation:", error);
    return NextResponse.json({ ok: false, error: "Failed to book consultation" }, { status: 500 });
  }
}
