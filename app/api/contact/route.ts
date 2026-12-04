import nodemailer from "nodemailer";
import { contactInfo } from "@/src/data/contact";

export const runtime = "nodejs";

const MAX_BODY_LENGTH = 10_000;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || origin !== new URL(request.url).origin) {
    return Response.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_LENGTH) {
    return Response.json({ error: "The message is too large." }, { status: 413 });
  }

  let payload: unknown;
  try {
    const rawBody = await request.text();
    if (rawBody.length > MAX_BODY_LENGTH) {
      return Response.json({ error: "The message is too large." }, { status: 413 });
    }
    payload = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Please submit a valid message." }, { status: 400 });
  }

  if (!payload || typeof payload !== "object") {
    return Response.json({ error: "Please submit a valid message." }, { status: 400 });
  }

  const fields = payload as Record<string, unknown>;
  if (typeof fields.companyWebsite === "string" && fields.companyWebsite.trim()) {
    return Response.json({ ok: true });
  }

  const name = typeof fields.name === "string" ? fields.name.trim() : "";
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  const subject = typeof fields.subject === "string" ? fields.subject.trim() : "";
  const message = typeof fields.message === "string" ? fields.message.trim() : "";

  if (
    name.length < 1 || name.length > 100 || /[\r\n]/.test(name) ||
    email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    subject.length < 1 || subject.length > 150 || /[\r\n]/.test(subject) ||
    message.length < 10 || message.length > 5000
  ) {
    return Response.json({ error: "Please check the form fields and try again." }, { status: 400 });
  }

  const gmailUser = process.env.GMAIL_USER?.trim();
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, "");
  if (!gmailUser || !gmailAppPassword) {
    return Response.json({ error: "The contact form is not configured yet. Please email me directly." }, { status: 503 });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailAppPassword },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });

    await transporter.sendMail({
      from: { name: "Portfolio contact form", address: gmailUser },
      to: process.env.CONTACT_TO?.trim() || contactInfo.email,
      replyTo: { name, address: email },
      subject: `Portfolio contact: ${subject}`,
      text: `New message from your portfolio contact form\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact email delivery failed.", error instanceof Error ? error.name : "UnknownError");
    return Response.json({ error: "I couldn’t send your message just now. Please email me directly." }, { status: 502 });
  }
}
