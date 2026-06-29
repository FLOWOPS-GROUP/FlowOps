import fs from "fs";
import nodemailer from "nodemailer";

function loadEnvLocal() {
  const path = ".env.local";
  if (!fs.existsSync(path)) {
    console.error("Missing .env.local");
    process.exit(1);
  }
  for (const line of fs.readFileSync(path, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const value = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = value;
  }
}

loadEnvLocal();

const user = process.env.EMAIL_USER?.trim();
const pass = (process.env.EMAIL_PASS ?? "").replace(/\s+/g, "").trim();

if (!user || !pass) {
  console.error("EMAIL_USER or EMAIL_PASS not set in .env.local");
  process.exit(1);
}

console.log("Testing Gmail SMTP for:", user);
console.log("App password length:", pass.length, pass.length === 16 ? "(ok)" : "(expected 16)");

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: { user, pass },
});

try {
  await transporter.verify();
  console.log("SUCCESS: Gmail credentials are valid.");
} catch (err) {
  console.error("FAILED:", err.message);
  console.error("\nFix steps:");
  console.error("1. Sign in to flowopsystems@gmail.com");
  console.error("2. Enable 2-Step Verification: https://myaccount.google.com/security");
  console.error("3. Create a new App Password: https://myaccount.google.com/apppasswords");
  console.error("4. Update EMAIL_PASS in .env.local (no spaces)");
  console.error("5. Restart the dev server");
  process.exit(1);
}
