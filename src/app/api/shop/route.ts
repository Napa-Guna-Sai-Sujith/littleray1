import { db } from "@/db";
import { products } from "@/db/schema";
import { desc } from "drizzle-orm";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const slug = searchParams.get("slug");

    const allProducts = await db.select().from(products).orderBy(desc(products.id));

    if (slug) {
      const found = allProducts.find((p) => p.slug === slug);
      if (!found) return NextResponse.json({ ok: false, error: "Product not found" }, { status: 404 });
      return NextResponse.json({ ok: true, data: found });
    }

    let filtered = allProducts;
    if (category && category !== "All") {
      filtered = filtered.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }

    return NextResponse.json({ ok: true, data: filtered });
  } catch (error) {
    console.error("Error fetching shop products:", error);
    return NextResponse.json({ ok: false, error: "Failed to fetch shop products" }, { status: 500 });
  }
}
