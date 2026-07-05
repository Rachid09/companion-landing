export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RESEND_CONTACTS_URL = "https://api.resend.com/contacts";

type SubscribeBody = { email?: unknown; locale?: unknown };

export async function POST(request: Request) {
  let raw: SubscribeBody;
  try {
    raw = (await request.json()) as SubscribeBody;
  } catch {
    return Response.json({ error: "bad_request" }, { status: 400 });
  }

  const email =
    typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return Response.json({ error: "invalid_email" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_AUDIENCE_ID;
  if (!apiKey || !segmentId) {
    console.error(
      "[subscribe] missing RESEND_API_KEY or RESEND_AUDIENCE_ID env var",
    );
    return Response.json({ error: "server_misconfigured" }, { status: 500 });
  }

  try {
    const resendRes = await fetch(RESEND_CONTACTS_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        unsubscribed: false,
        segments: [{ id: segmentId }],
      }),
    });

    const bodyText = await resendRes.text();
    if (!resendRes.ok) {
      const lower = bodyText.toLowerCase();
      const isDup =
        lower.includes("already") ||
        lower.includes("duplicate") ||
        lower.includes("exists");
      if (isDup) return Response.json({ ok: true, duplicate: true });
      console.error(
        "[subscribe] resend error",
        resendRes.status,
        bodyText.slice(0, 500),
      );
      return Response.json({ error: "provider_error" }, { status: 502 });
    }

    return Response.json({ ok: true });
  } catch (e) {
    console.error("[subscribe] unexpected error", e);
    return Response.json({ error: "unexpected" }, { status: 500 });
  }
}
