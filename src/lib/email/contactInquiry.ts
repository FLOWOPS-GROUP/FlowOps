import { escapeHtml } from "@/lib/validation/sanitize";
import type { ContactFormInput } from "@/lib/validation/contact";
import { CONTACT_INBOX, getMailTransporter } from "./transporter";

const SUBJECT = "New Inquiry from FlowOps Website";

function buildHtmlBody(data: ContactFormInput, submittedAt: string): string {
  const phone = data.phone ?? "Not provided";
  const business = data.business ?? "Not provided";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${SUBJECT}</title>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f8fafc;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
          <tr>
            <td style="background:linear-gradient(135deg,#1e3a8a,#2563eb);padding:24px 28px;">
              <h1 style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">New Website Inquiry</h1>
              <p style="margin:8px 0 0;font-size:13px;color:rgba(255,255,255,0.85);">FlowOps Systems contact form</p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="font-size:14px;line-height:1.6;">
                <tr><td style="padding:10px 0;border-bottom:1px solid #e2e8f0;"><strong style="color:#475569;display:inline-block;width:110px;">Name:</strong> ${escapeHtml(data.name)}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid #e2e8f0;"><strong style="color:#475569;display:inline-block;width:110px;">Email:</strong> <a href="mailto:${escapeHtml(data.email)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(data.email)}</a></td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid #e2e8f0;"><strong style="color:#475569;display:inline-block;width:110px;">Phone:</strong> ${escapeHtml(phone)}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid #e2e8f0;"><strong style="color:#475569;display:inline-block;width:110px;">Business:</strong> ${escapeHtml(business)}</td></tr>
                <tr><td style="padding:10px 0;border-bottom:1px solid #e2e8f0;"><strong style="color:#475569;display:inline-block;width:110px;vertical-align:top;">Message:</strong> <span style="white-space:pre-wrap;">${escapeHtml(data.message)}</span></td></tr>
                <tr><td style="padding:10px 0;"><strong style="color:#475569;display:inline-block;width:110px;">Submitted At:</strong> ${escapeHtml(submittedAt)}</td></tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px;background-color:#f8fafc;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;">
              This message was sent from the FlowOps Systems website contact form.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function buildPlainTextBody(data: ContactFormInput, submittedAt: string): string {
  return [
    "New Inquiry from FlowOps Website",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone ?? "Not provided"}`,
    `Business: ${data.business ?? "Not provided"}`,
    `Message: ${data.message}`,
    `Submitted At: ${submittedAt}`,
  ].join("\n");
}

export async function sendContactInquiryEmail(data: ContactFormInput): Promise<void> {
  const transporter = getMailTransporter();
  const submittedAt = new Date().toLocaleString("en-GB", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "Africa/Nairobi",
  });

  await transporter.sendMail({
    from: {
      name: "FlowOps Website",
      address: process.env.EMAIL_USER!.trim(),
    },
    to: CONTACT_INBOX,
    replyTo: {
      name: data.name,
      address: data.email,
    },
    subject: SUBJECT,
    text: buildPlainTextBody(data, submittedAt),
    html: buildHtmlBody(data, submittedAt),
  });
}
