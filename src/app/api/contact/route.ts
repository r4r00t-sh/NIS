import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { contactSchema } from "@/lib/forms";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const limited = rateLimit(`contact:${ip}`);
  if (!limited.ok) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const json = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", issues: parsed.error.flatten() }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = parsed.data.turnstileToken;
    if (!token) {
      return NextResponse.json({ error: "Verification required" }, { status: 400 });
    }
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: turnstileSecret, response: token }),
    });
    const result = (await verify.json()) as { success?: boolean };
    if (!result.success) {
      return NextResponse.json({ error: "Verification failed" }, { status: 400 });
    }
  }

  const payload = parsed.data;
  const text = [
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone || "—"}`,
    `Company: ${payload.company || "—"}`,
    `Need: ${payload.need}`,
    `Budget: ${payload.budget || "—"}`,
    "",
    payload.message,
  ].join("\n");

  if (!process.env.RESEND_API_KEY) {
    console.log("[contact] RESEND_API_KEY missing. Logging enquiry:\n", text);
    return NextResponse.json({ ok: true, logged: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "NIS Website <beth.t@example.com>",
    to: process.env.CONTACT_TO_EMAIL ?? siteConfig.email,
    replyTo: payload.email,
    subject: `NIS enquiry from ${payload.name}`,
    text,
  });

  return NextResponse.json({ ok: true });
}
