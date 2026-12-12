import { NextResponse } from "next/server";
import { AISENSY_CAMPAIGN_NAME, SESSION } from "@/lib/session";

type RegisterBody = {
  name?: unknown;
  phone?: unknown;
  consent?: unknown;
  company?: unknown;
};

function normalizePhone(raw: string): { ok: true; phone: string } | { ok: false; message: string } {
  const digits = raw.replace(/\D/g, "");

  if (digits.length === 10) {
    return { ok: true, phone: `91${digits}` };
  }

  if (digits.length >= 11 && digits.length <= 15) {
    return { ok: true, phone: digits };
  }

  return {
    ok: false,
    message:
      "Please enter a valid WhatsApp number with country code, or a 10-digit Indian mobile number.",
  };
}

export async function POST(request: Request) {
  let body: RegisterBody;

  try {
    body = (await request.json()) as RegisterBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request. Please try again." },
      { status: 400 },
    );
  }

  const company = typeof body.company === "string" ? body.company.trim() : "";
  if (company) {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const phoneRaw = typeof body.phone === "string" ? body.phone.trim() : "";
  const consent = body.consent === true;

  if (name.length < 2 || name.length > 80) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name (2 to 80 characters)." },
      { status: 400 },
    );
  }

  if (!consent) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please agree to receive WhatsApp messages about this session.",
      },
      { status: 400 },
    );
  }

  const phoneResult = normalizePhone(phoneRaw);
  if (!phoneResult.ok) {
    return NextResponse.json(
      { ok: false, error: phoneResult.message },
      { status: 400 },
    );
  }

  const apiKey = process.env.AISENSY_API_KEY;
  if (!apiKey) {
    console.error("AISENSY_API_KEY is not configured");
    return NextResponse.json(
      {
        ok: false,
        error: "Registration is temporarily unavailable. Please try again later.",
      },
      { status: 502 },
    );
  }

  let aisensyResponse: Response;
  try {
    aisensyResponse = await fetch(
      "https://backend.aisensy.com/campaign/t1/api/v2",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          apiKey,
          campaignName: AISENSY_CAMPAIGN_NAME,
          destination: phoneResult.phone,
          userName: name,
          source: "ethiquegroup.com webinar form",
          templateParams: [
            name,
            SESSION.title,
            SESSION.displayDateTime,
            SESSION.zoomLink,
          ],
          attributes: {
            webinar_session: SESSION.id,
          },
        }),
      },
    );
  } catch (error) {
    console.error("AiSensy request failed", error);
    return NextResponse.json(
      {
        ok: false,
        error: "We could not send your WhatsApp confirmation. Please try again.",
      },
      { status: 502 },
    );
  }

  if (!aisensyResponse.ok) {
    const responseText = await aisensyResponse.text();
    console.error(
      "AiSensy non-2xx",
      aisensyResponse.status,
      responseText.slice(0, 500),
    );
    return NextResponse.json(
      {
        ok: false,
        error: "We could not send your WhatsApp confirmation. Please try again.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
