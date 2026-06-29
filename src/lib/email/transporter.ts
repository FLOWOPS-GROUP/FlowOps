import nodemailer, { type Transporter } from "nodemailer";

let cached: Transporter | null = null;

/** Gmail app passwords are 16 chars; users often paste them with spaces. */
function normalizeAppPassword(pass: string): string {
  return pass.replace(/\s+/g, "").trim();
}

export function getMailTransporter(): Transporter {
  if (cached) return cached;

  const user = process.env.EMAIL_USER?.trim();
  const pass = normalizeAppPassword(process.env.EMAIL_PASS ?? "");

  if (!user || !pass) {
    throw new Error("Email delivery is not configured. Set EMAIL_USER and EMAIL_PASS.");
  }

  if (pass.length !== 16) {
    console.warn("[email] EMAIL_PASS should be a 16-character Gmail app password.");
  }

  cached = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  return cached;
}

export const CONTACT_INBOX = "flowopsystems@gmail.com";
