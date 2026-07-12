import { runSeed } from "@/db/seed";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await runSeed();
    return NextResponse.json({ ok: true, message: "Database seeded successfully via GET!" });
  } catch (error: any) {
    console.error("API Seed Error:", error);
    return NextResponse.json({ ok: false, error: error?.message || "Failed to seed" }, { status: 500 });
  }
}

export async function POST() {
  try {
    await runSeed();
    return NextResponse.json({ ok: true, message: "Database seeded successfully via POST!" });
  } catch (error: any) {
    console.error("API Seed Error:", error);
    return NextResponse.json({ ok: false, error: error?.message || "Failed to seed" }, { status: 500 });
  }
}
