import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { isPublicHost, publicReferrer } from "@/lib/analytics";
import { isKnownVisitPath } from "@/lib/public-pages";

export async function POST(req: NextRequest) {
  const origin = req.headers.get("origin");
  if (!origin || !["https://chavacodes4u.com", "https://www.chavacodes4u.com"].includes(origin) ||
      !isPublicHost(req.nextUrl.hostname) || req.headers.get("sec-gpc") === "1" ||
      req.headers.get("dnt") === "1") {
    return NextResponse.json({ ok: false, reason: "ignored" }, { status: 403 });
  }
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey || process.env.NEXT_PUBLIC_VISIT_EMAILS === "false") {
    return NextResponse.json({ ok: false, reason: "disabled" });
  }
  let payload: { page?: unknown; referrer?: unknown };
  try {
    const raw = await req.text();
    if (raw.length > 2048) return NextResponse.json({ ok: false }, { status: 413 });
    payload = JSON.parse(raw);
    if (!payload || !isKnownVisitPath(payload.page)) return NextResponse.json({ ok: false }, { status: 400 });
  } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const time = new Date().toLocaleString("en-US", {
    timeZone: "America/Los_Angeles", dateStyle: "medium", timeStyle: "short",
  });
  try {
    const { error } = await new Resend(apiKey).emails.send({
      from: "onboarding@resend.dev",
      to: "chavacodes4u@gmail.com",
      subject: `Page activity: ${payload.page} — chavacodes4u.com`,
      text: `Page: ${payload.page}\nTime: ${time} PT\nReferring site: ${publicReferrer(payload.referrer) || "Direct / unknown"}\nThis is a page activity signal, not a unique or verified human visitor.`,
    });
    return NextResponse.json({ ok: !error }, { status: error ? 502 : 200 });
  } catch { return NextResponse.json({ ok: false }, { status: 502 }); }
}
