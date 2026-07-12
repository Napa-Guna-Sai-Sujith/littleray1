import { db } from "@/db";
import { portfolioProjects } from "@/db/schema";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { colorPalette, roomType, budget, priority } = body;

    const allProjects = await db.select().from(portfolioProjects);

    // Score and rank projects
    const scored = allProjects.map((project) => {
      let score = 0;
      if (project.style.toLowerCase() === colorPalette?.toLowerCase()) score += 40;
      if (project.roomType.toLowerCase() === roomType?.toLowerCase()) score += 35;
      if (roomType === "Full Home" || project.roomType === "Full Home") score += 15;
      if (project.isFeatured) score += 10;
      return { project, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const topMatches = scored.slice(0, 4).map((s) => s.project);

    // Generate tailored AI recommendation advice
    let recommendationHeadline = `Your Ideal Match: ${colorPalette || "Warm Earthy"} Craftsmanship`;
    let rationale = `Based on your preference for ${colorPalette || "Warm Earthy"} tones and ${roomType || "Living spaces"}, we recommend a layered texture approach. Incorporating fluted architectural wood paneling along with soft 2700K ambient cove LED lighting will give your space instant warmth and depth without feeling cramped.`;
    
    if (priority === "Storage & Utility") {
      rationale += ` Since you prioritized storage & utility, our recommendation includes ceiling-height modular wardrobes with integrated pull-down lifts and hidden magnetic touch-latch cabinets that keep counters 100% clutter-free.`;
    } else if (priority === "Child & Pet Friendly") {
      rationale += ` To make the home durable for kids and pets, we recommend anti-scratch, stain-resistant pu-matte laminates and rounded acoustic furniture corners that combine safety with luxury.`;
    } else if (priority === "Quick 30-Day Move-in") {
      rationale += ` Thanks to our pre-engineered German factory manufacturing in Jubilee Hills, your entire modular setup can be cut and pre-fitted at the workshop for rapid 10-day on-site assembly without delays.`;
    }

    const recommendedMaterials = [
      "Concealed 2700K Circadian Cove LEDs",
      "German Blum Soft-Close Hydraulic Hardware",
      "Moisture-Resistant High-Density MR Plywood",
      "Fluted Oak / Ash Wood Acoustic Panels",
      "Stain-Resistant Quartz Countertops",
    ];

    const colorScheme =
      colorPalette === "Scandi Minimal"
        ? ["#E8ECE9", "#B8C4BB", "#F5F5F3", "#4A524D"]
        : colorPalette === "Modern Luxury"
        ? ["#1C1E21", "#C5A059", "#2E3338", "#F2F0EB"]
        : colorPalette === "Traditional Contemporary"
        ? ["#5E3A24", "#C89D7C", "#F4ECE1", "#2B2118"]
        : ["#D97742", "#E8C5A8", "#2C2825", "#F7F3EE"]; // Warm Earthy default

    return NextResponse.json({
      ok: true,
      data: {
        headline: recommendationHeadline,
        rationale,
        matchedProjects: topMatches,
        recommendedMaterials,
        colorScheme,
        estimatedDuration: priority === "Quick 30-Day Move-in" ? "30 - 35 Days" : "45 Days Guaranteed",
      },
    });
  } catch (error) {
    console.error("Error in AI Recommender:", error);
    return NextResponse.json({ ok: false, error: "Failed to generate AI recommendations" }, { status: 500 });
  }
}
