import { db } from "@/db";
import { sessions } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const cookieHeader = req.headers.get("cookie") || "";
    const match = cookieHeader.match(/auth_token=([^;]+)/);
    if (match) {
      const token = match[1];
      await db.delete(sessions).where(eq(sessions.token, token));
    }

    const response = NextResponse.json({ ok: true, message: "Logged out" });
    response.cookies.delete("auth_token");
    return response;
  } catch (error) {
    console.error("Logout error:", error);
    return NextResponse.json({ ok: false, error: "Logout failed" }, { status: 500 });
  }
}
