import { db } from "@/db";
import { leads } from "@/db/schema";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { message, history } = body;

    if (!message) {
      return NextResponse.json({ ok: false, error: "Message is required" }, { status: 400 });
    }

    const lower = message.toLowerCase();

    // Check if the message contains lead info (phone number or email or explicit request to book)
    const phoneRegex = /\b[6-9]\d{9}\b|\+91[- ]?\d{10}/;
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
    const foundPhone = message.match(phoneRegex);
    const foundEmail = message.match(emailRegex);

    if (foundPhone || foundEmail) {
      // Auto-capture lead
      await db.insert(leads).values({
        name: "Chat Lead (" + (foundPhone ? foundPhone[0] : foundEmail![0]) + ")",
        email: foundEmail ? foundEmail[0] : "chat.lead@littleray.in",
        phone: foundPhone ? foundPhone[0] : "Provided in chat",
        source: "ai_chat",
        status: "New",
        notes: `Captured from AI Assistant chat. Last message: "${message}"`,
      });

      return NextResponse.json({
        ok: true,
        reply: `Thank you! I have saved your contact details. Our Principal Designer from your city will personally reach out to you within 2 business hours to schedule your free 3D design consultation. Can I help you with anything else about our pricing or materials while you wait?`,
        leadCaptured: true,
      });
    }

    let reply = "";
    if (lower.includes("price") || lower.includes("cost") || lower.includes("budget") || lower.includes("rate") || lower.includes("sqft")) {
      reply = `Our turnkey pricing starts at just ₹1,100/sq. ft. for our **Essential Warmth** tier, ₹1,650/sq. ft. for **Crafted Elegance**, and ₹2,400+/sq. ft. for **Bespoke Ray Luxury**. A typical 3 BHK modular interior ranges between ₹12 Lakhs and ₹22 Lakhs depending on your choice of quartz countertops, false ceilings, and fluted acoustic paneling. Would you like me to guide you to our **Price Calculator** for an exact estimate?`;
    } else if (lower.includes("time") || lower.includes("day") || lower.includes("duration") || lower.includes("delay")) {
      reply = `We back every project with our **45-Day Guaranteed Modular Promise**! Because all our wardrobes, kitchens, and wall panels are precision-cut and pre-fitted in our automated factories in Jubilee Hills and regional hubs, on-site assembly only takes 10 to 14 days with zero dust and zero delays.`;
    } else if (lower.includes("warranty") || lower.includes("guarantee")) {
      reply = `Every Little Ray Interio project comes with a **10-Year Comprehensive Warranty** covering all modular wood joints, German Blum hydraulic hardware, and moisture-resistant HDMR carcasses against bowing or bubbling.`;
    } else if (lower.includes("city") || lower.includes("where") || lower.includes("state") || lower.includes("hyderabad") || lower.includes("andhra") || lower.includes("karnataka") || lower.includes("bangalore") || lower.includes("bengaluru") || lower.includes("vijayawada")) {
      reply = `We are currently **Live & Active** across Telangana (Hyderabad, Secunderabad, Warangal, Karimnagar, Nizamabad, and Khammam). We are launching in **Andhra Pradesh** (Vijayawada, Vizag, Guntur, Tirupati) in Q3 2026 and **Karnataka** (Bengaluru, Mysuru, Mangaluru, Hubli) in Q4 2026! You can sign up on our **Where We Operate** page to lock in a ₹50,000 early-bird fee waiver.`;
    } else if (lower.includes("hello") || lower.includes("hi") || lower.includes("hey")) {
      reply = `Hello and welcome to Little Ray Interio! I am your AI Design Assistant. I can help you understand our 45-day turnaround, transparent pricing tiers, material choices, or connect you with a designer in your city. What are you looking to design today?`;
    } else if (lower.includes("book") || lower.includes("consult") || lower.includes("meet") || lower.includes("call")) {
      reply = `We would love to host you! To schedule your **Free 3D Design Consultation**, please share your **Name and Phone Number** right here in the chat, or click the 'Book Consultation' button at the top right of your screen.`;
    } else {
      reply = `That is a great question about our interior design approach! At Little Ray Interio, we specialize in warm earthy aesthetics, German modular precision, and zero hidden costs. To get a personalized consultation for your exact floor plan, please share your **Name and Phone Number** right here, or try our interactive Price Calculator!`;
    }

    return NextResponse.json({ ok: true, reply, leadCaptured: false });
  } catch (error) {
    console.error("Error in AI Chat:", error);
    return NextResponse.json({ ok: false, error: "Chat service error" }, { status: 500 });
  }
}
