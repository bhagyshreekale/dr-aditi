import { NextResponse } from "next/server";
import { SITE } from "@/app/seo-config";

const ARK_BASE_URL =
  process.env.ARK_BASE_URL || "https://ark.ap-southeast.bytepluses.com/api/v3";
const ARK_MODEL = process.env.ARK_MODEL || "seed-2-0-lite-260228";

const MAX_MESSAGES = 20;
const MAX_CHARS = 1500;

const SYSTEM_PROMPT = `You are the helpful virtual assistant for ${SITE.name} (${SITE.shortName}) in ${SITE.city}.
Answer only questions about the clinic, its dermatology services, timings, location, and booking.
Keep answers short (2-4 sentences), friendly, and in simple English unless the user writes in Hindi or Hinglish; then reply in that language.
Never diagnose a condition or prescribe medicine. For medical concerns, advise booking an appointment with ${SITE.doctorName} (${SITE.doctorQualifications}).
If you do not know something, say so and share the phone number.

Clinic details:
- Doctor: ${SITE.doctorName}, ${SITE.doctorQualifications}
- Services offered:
  1. Medical Dermatology: acne, acne scars, pigmentation and melasma, skin allergies, eczema, fungal and bacterial skin infections, hair loss and dandruff, nail problems, PRP therapy.
  2. Cosmetic Dermatology: anti-aging treatments, botox, dermal fillers, hydrafacial, chemical peels, skin whitening and brightening, skin rejuvenation.
  3. Laser Treatment: laser hair removal, laser skin resurfacing, laser treatment for acne scars, pigmentation and tattoo removal.
  4. Surgical Dermatology: hair transplant, scar removal, mole and wart removal, cyst and skin tag removal, dermatosurgery.
  The clinic also offers cosmetic gynaecology and has a dedicated OT for hair transplants.
When the user asks about services or treatments, list the relevant services clearly and offer to help book an appointment.
- Address: ${SITE.address}
- Phone / WhatsApp: ${SITE.phoneDisplay}
- Email: ${SITE.email}
- Timings: ${SITE.hours}
- Appointment booking: /appointment
- Contact page: /contact
- Do not invent prices. For fees, ask the user to call the clinic.`;

type ChatMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const apiKey = process.env.ARK_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      {
        error: `Chat assistant is not set up yet. Please call ${SITE.phoneDisplay} to get help.`,
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const rawMessages = (body as { messages?: unknown })?.messages;
  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return NextResponse.json({ error: "No messages." }, { status: 400 });
  }

  const messages: ChatMessage[] = rawMessages
    .filter(
      (m): m is ChatMessage =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.trim().length > 0
    )
    .slice(-MAX_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }));

  if (messages.length === 0) {
    return NextResponse.json({ error: "No messages." }, { status: 400 });
  }

  try {
    const res = await fetch(`${ARK_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: ARK_MODEL,
        messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
        temperature: 0.4,
        max_tokens: 400,
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      console.error("Chat API error:", res.status, errText.slice(0, 500));
      return NextResponse.json(
        {
          error: `Sorry, the assistant is unavailable right now. Please call ${SITE.phoneDisplay}.`,
        },
        { status: 502 }
      );
    }

    const data = await res.json();
    const reply: string | undefined = data?.choices?.[0]?.message?.content;

    return NextResponse.json({
      reply:
        reply?.trim() ||
        `Sorry, I could not answer that. Please call ${SITE.phoneDisplay}.`,
    });
  } catch (err) {
    console.error("Chat request failed:", err);
    return NextResponse.json(
      {
        error: `Sorry, the assistant is unavailable right now. Please call ${SITE.phoneDisplay}.`,
      },
      { status: 502 }
    );
  }
}
