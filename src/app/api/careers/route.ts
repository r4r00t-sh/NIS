import { NextResponse } from "next/server";
import { Resend } from "resend";
import { siteConfig } from "@/config/site";
import { careersSchema } from "@/lib/forms";
import { rateLimit } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const limited = rateLimit(`careers:${ip}`);
  if (!limited.ok) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const json = await request.json().catch(() => null);
  const parsed = careersSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", issues: parsed.error.flatten() }, { status: 400 });
  }

  if (parsed.data.website) {
    return NextResponse.json({ ok: true });
  }

  const text = [
    `Name: ${parsed.data.name}`,
    `Email: ${parsed.data.email}`,
    `Phone: ${parsed.data.phone || "—"}`,
    `Role: ${parsed.data.role || "—"}`,
    "",
    parsed.data.message,
  ].join("\n");

  if (!process.env.RESEND_API_KEY) {
    console.log("[careers] RESEND_API_KEY missing. Logging application:\n", text);
    return NextResponse.json({ ok: true, logged: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  await resend.emails.send({
    from: process.env.CONTACT_FROM_EMAIL ?? "NIS Website <beth.t@example.com>",
    to: process.env.CONTACT_TO_EMAIL ?? siteConfig.email,
    replyTo: parsed.data.email,
    subject: `NIS career note from ${parsed.data.name}`,
    text,
  });

  return NextResponse.json({ ok: true });
}
