import { db } from "@/db";
import {
  leads,
  portfolioProjects,
  testimonials,
  blogPosts,
  products,
  waitlistSignups,
  notificationLogs,
  states,
  cities,
  users,
} from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const allLeads = await db.select().from(leads).orderBy(desc(leads.createdAt));
    const allProjects = await db.select().from(portfolioProjects).orderBy(desc(portfolioProjects.createdAt));
    const allReviews = await db.select().from(testimonials).orderBy(desc(testimonials.createdAt));
    const allPosts = await db.select().from(blogPosts).orderBy(desc(blogPosts.createdAt));
    const allProducts = await db.select().from(products).orderBy(desc(products.createdAt));
    const allWaitlist = await db.select().from(waitlistSignups).orderBy(desc(waitlistSignups.createdAt));
    const allLogs = await db.select().from(notificationLogs).orderBy(desc(notificationLogs.createdAt));
    const allStates = await db.select().from(states);
    const allCities = await db.select().from(cities);
    const allUsers = await db.select().from(users);

    const enrichedLeads = allLeads.map((l) => ({
      ...l,
      city: allCities.find((c) => c.id === l.cityId) || null,
      state: allStates.find((s) => s.id === l.stateId) || null,
    }));

    return NextResponse.json({
      ok: true,
      data: {
        leads: enrichedLeads,
        projects: allProjects,
        reviews: allReviews,
        posts: allPosts,
        products: allProducts,
        waitlist: allWaitlist,
        logs: allLogs,
        states: allStates,
        cities: allCities,
        users: allUsers,
      },
    });
  } catch (error) {
    console.error("Error fetching admin data:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch admin dashboard data" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    const { action, leadId, newStatus } = body;

    if (action === "update_lead_status" && leadId && newStatus) {
      const updated = await db
        .update(leads)
        .set({ status: newStatus, updatedAt: new Date() })
        .where(eq(leads.id, Number(leadId)))
        .returning();

      return NextResponse.json({ ok: true, data: updated[0] });
    }

    return NextResponse.json({ ok: false, error: "Invalid admin action" }, { status: 400 });
  } catch (error) {
    console.error("Error updating admin data:", error);
    return NextResponse.json({ ok: false, error: "Failed to update record" }, { status: 500 });
  }
}
