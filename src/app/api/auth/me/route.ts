import { db } from "@/db";
import { sessions, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const cookieHeader = req.headers.get("cookie") || "";
    let token = "";

    const match = cookieHeader.match(/auth_token=([^;]+)/);
    if (match) {
      token = match[1];
    } else {
      const authHeader = req.headers.get("authorization") || "";
      if (authHeader.startsWith("Bearer ")) {
        token = authHeader.replace("Bearer ", "");
      }
    }

    if (!token) {
      return NextResponse.json({ ok: false, error: "Not authenticated" }, { status: 401 });
    }

    const foundSessions = await db.select().from(sessions).where(eq(sessions.token, token));
    if (foundSessions.length === 0) {
      return NextResponse.json({ ok: false, error: "Invalid session" }, { status: 401 });
    }

    const session = foundSessions[0];
    if (new Date(session.expiresAt) < new Date()) {
      return NextResponse.json({ ok: false, error: "Session expired" }, { status: 401 });
    }

    const foundUsers = await db.select().from(users).where(eq(users.id, session.userId));
    if (foundUsers.length === 0) {
      return NextResponse.json({ ok: false, error: "User not found" }, { status: 404 });
    }

    const user = foundUsers[0];
    return NextResponse.json({
      ok: true,
      data: {
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          avatarUrl: user.avatarUrl,
        },
      },
    });
  } catch (error) {
    console.error("Auth me error:", error);
    return NextResponse.json({ ok: false, error: "Failed to verify session" }, { status: 500 });
  }
}
