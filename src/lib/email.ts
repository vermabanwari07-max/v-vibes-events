import nodemailer from "nodemailer";

export interface EmailResult {
  sent: boolean;
  status: string;
}

function isSmtpConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

export async function sendEnquiryAcknowledgement(params: {
  to: string;
  name: string;
  referenceCode: string;
  eventType: string;
  eventDate?: string;
}): Promise<EmailResult> {
  if (!isSmtpConfigured()) {
    return { sent: false, status: "skipped (SMTP not configured)" };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const from = process.env.SMTP_FROM || `"V Vibes Events & Services" <${process.env.SMTP_USER}>`;

    await transporter.sendMail({
      from,
      to: params.to,
      subject: `We Received Your Event Enquiry (${params.referenceCode}) — V Vibes Events & Services`,
      html: `
        <div style="font-family: Georgia, serif; background:#0c0a09; color:#faf8f5; padding:32px; border:1px solid #c9a962;">
          <p style="color:#c9a962; letter-spacing:3px; font-size:12px; text-transform:uppercase; margin:0 0 12px;">V Vibes Events &amp; Services · Jaipur</p>
          <h1 style="font-size:26px; margin:0 0 16px; color:#ffffff;">Thank You, ${escapeHtml(params.name)}</h1>
          <p style="font-family: Arial, sans-serif; color:#d6d3d1; line-height:1.6;">
            We have received your enquiry for <strong>${escapeHtml(params.eventType)}</strong>${params.eventDate ? ` scheduled around <strong>${escapeHtml(params.eventDate)}</strong>` : ""}.
            Your reference number is <strong style="color:#e8d08b;">${escapeHtml(params.referenceCode)}</strong>.
          </p>
          <p style="font-family: Arial, sans-serif; color:#d6d3d1; line-height:1.6;">
            Our event coordination desk in Jaipur will review your requirements and reach out shortly. For immediate assistance, call us at <strong>0141-4014373</strong> or <strong>9314429277 / 8696948897</strong>.
          </p>
          <p style="color:#c9a962; margin-top:24px; font-style:italic;">Creating Experiences. Building Memories.</p>
        </div>
      `,
    });

    return { sent: true, status: "sent" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown SMTP error";
    return { sent: false, status: `failed (${message})` };
  }
}

export async function sendVendorAcknowledgement(params: {
  to: string;
  businessName: string;
  category: string;
}): Promise<EmailResult> {
  if (!isSmtpConfigured()) {
    return { sent: false, status: "skipped (SMTP not configured)" };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const from = process.env.SMTP_FROM || `"V Vibes Events & Services" <${process.env.SMTP_USER}>`;

    await transporter.sendMail({
      from,
      to: params.to,
      subject: `Vendor Registration Received — V Vibes Events & Services`,
      html: `
        <div style="font-family: Georgia, serif; background:#0c0a09; color:#faf8f5; padding:32px; border:1px solid #c9a962;">
          <p style="color:#c9a962; letter-spacing:3px; font-size:12px; text-transform:uppercase; margin:0 0 12px;">V Vibes Vendor Network</p>
          <h1 style="font-size:24px; margin:0 0 16px; color:#ffffff;">Welcome, ${escapeHtml(params.businessName)}</h1>
          <p style="font-family: Arial, sans-serif; color:#d6d3d1; line-height:1.6;">
            Thank you for applying to join our vendor network under <strong>${escapeHtml(params.category)}</strong>.
            Our partner onboarding team is reviewing your credentials and portfolio and will contact you upon approval.
          </p>
          <p style="color:#c9a962; margin-top:24px; font-style:italic;">Grow Your Business With V Vibes Events &amp; Services.</p>
        </div>
      `,
    });

    return { sent: true, status: "sent" };
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown SMTP error";
    return { sent: false, status: `failed (${message})` };
  }
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
