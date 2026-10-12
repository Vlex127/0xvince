import { NextResponse } from "next/server"
import { sendBrevoEmail } from "@/lib/brevo"
import { escapeHtml } from "@/lib/html"
import { rateLimit, clientIp } from "@/lib/rate-limit"

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const ip = clientIp(request.headers)
  const rl = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000)
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "too many messages — please try again later" },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } },
    )
  }

  let body: { email?: string; subject?: string; message?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: "invalid request body" }, { status: 400 })
  }

  const message = (body.message ?? "").trim()
  if (!message) return NextResponse.json({ ok: false, error: "missing message" }, { status: 400 })
  if (message.length > 500) return NextResponse.json({ ok: false, error: "message too long" }, { status: 400 })

  const subject = (body.subject ?? "general inquiry").trim().slice(0, 80)
  const email = (body.email ?? "").trim()
  if (email && !EMAIL_RE.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid email" }, { status: 400 })
  }

  const sentAt = new Date().toLocaleString("en-US")
  const safeSubject = escapeHtml(subject)
  const safeEmail = escapeHtml(email || "no email given")
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>")
  const html = `
    <div style="font-family: monospace; background: #050507; color: #EDEDF2; padding: 24px;">
      <h2 style="color: #8F7DFF;">${safeSubject}</h2>
      <p style="color: #8A8A9A;">From: ${safeEmail} · ${escapeHtml(sentAt)}</p>
      <div style="border-left: 3px solid #6C5CE7; padding-left: 12px; margin-top: 16px;">
        ${safeMessage}
      </div>
    </div>
  `
  const result = await sendBrevoEmail({
    subject: `[portfolio] ${subject}`,
    replyTo: email || undefined,
    html,
    text: [`New message — ${subject}`, `From: ${email || "no email given"}`, `Sent: ${sentAt}`, "", message].join("\n"),
  })
  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.error === "email not configured" ? 503 : 502 }
    )
  }
  return NextResponse.json({ ok: true })
}
