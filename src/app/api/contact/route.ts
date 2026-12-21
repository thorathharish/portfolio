import { NextRequest, NextResponse } from "next/server";

const RESEND_ENDPOINT = "https://api.resend.com/emails";
const TO_EMAIL = "thorathharish3@gmail.com";
const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

// Best-effort per-IP rate limit. Serverless instances do not share memory, so
// this stops casual abuse and bot floods rather than a determined attacker.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 3;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, subject, message, company } = body;

    // Honeypot: hidden from people, irresistible to naive bots.
    if (typeof company === "string" && company.trim() !== "") {
      return NextResponse.json({ error: "Message rejected." }, { status: 400 });
    }

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address" },
        { status: 400 }
      );
    }

    if (
      String(name).length > 200 ||
      String(subject).length > 200 ||
      String(message).length > 5000
    ) {
      return NextResponse.json(
        { error: "That message is too long. Please keep it under 5000 characters." },
        { status: 413 }
      );
    }

    const forwarded = request.headers.get("x-forwarded-for") || "";
    const ip = forwarded.split(",")[0].trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json(
        {
          error:
            "Too many messages from this address. Please try again later, or email me directly at thorathharish3@gmail.com.",
        },
        { status: 429 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("Contact form: RESEND_API_KEY is not configured");
      return NextResponse.json(
        {
          error:
            "The contact form cannot send right now. Please email me directly at thorathharish3@gmail.com.",
        },
        { status: 500 }
      );
    }

    const res = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject: `Portfolio contact from ${name}: ${subject}`,
        text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("Contact form: Resend rejected the message", res.status, detail);
      return NextResponse.json(
        {
          error:
            "The message could not be sent. Please email me directly at thorathharish3@gmail.com.",
        },
        { status: 502 }
      );
    }

    const sent = await res.json().catch(() => ({}) as { id?: string });
    return NextResponse.json(
      { message: "Message sent. I'll get back to you soon.", id: sent?.id },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
