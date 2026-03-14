import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import { db } from "@workspace/db";
import { bookingsTable } from "@workspace/db";
import { CreateBookingBody, CreateBookingResponse } from "@workspace/api-zod";

const router: IRouter = Router();

const STUDIO_EMAIL = "harshtattoozone77@gmail.com";
const STUDIO_NAME = "Harsh Tattoo Zone";
const STUDIO_ADDRESS = "Shop No.1, Wakipada, Chandika Niwas, Opp Naka, Naigaon East, Vasai-Virar, Bapane, Maharashtra 401208, India";
const STUDIO_PHONE = "+91 75591 68449";

function buildHtmlEmail(booking: {
  name: string;
  phone: string;
  email?: string;
  date: string;
  time?: string;
  tattooStyle: string;
  bodyPart?: string;
  size?: string;
  description: string;
  referenceImage?: string;
  bookingId: string;
}): string {
  const row = (label: string, value: string) =>
    value
      ? `<tr>
           <td style="padding:8px 12px;color:#9f9f9f;font-size:13px;font-weight:600;text-transform:uppercase;letter-spacing:0.05em;width:130px;vertical-align:top">${label}</td>
           <td style="padding:8px 12px;color:#ffffff;font-size:14px;vertical-align:top">${value}</td>
         </tr>`
      : "";

  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0a0a0c;font-family:'Helvetica Neue',Arial,sans-serif">
  <div style="max-width:600px;margin:0 auto;padding:30px 20px">

    <!-- Header -->
    <div style="text-align:center;padding:32px;background:#0d0d10;border:1px solid rgba(255,255,255,0.06);border-radius:16px 16px 0 0;border-bottom:none">
      <div style="font-size:26px;font-weight:900;letter-spacing:0.2em;color:#ffffff;margin-bottom:4px">HARSH</div>
      <div style="font-size:10px;letter-spacing:0.4em;color:#9f9f9f;text-transform:uppercase">TATTOO ZONE</div>
      <div style="margin:16px auto 0;height:2px;width:60px;background:linear-gradient(90deg,transparent,#e11d48,transparent)"></div>
    </div>

    <!-- Alert Bar -->
    <div style="background:#e11d48;padding:14px 24px;text-align:center">
      <span style="color:#ffffff;font-size:13px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase">
        🔔 New Appointment Request
      </span>
    </div>

    <!-- Booking ID -->
    <div style="background:#0d0d10;border-left:1px solid rgba(255,255,255,0.06);border-right:1px solid rgba(255,255,255,0.06);padding:20px 24px;text-align:center">
      <div style="font-size:11px;color:#6b6b6b;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:6px">Booking ID</div>
      <div style="font-size:22px;font-weight:800;color:#e11d48;letter-spacing:0.15em;font-family:monospace">${booking.bookingId}</div>
    </div>

    <!-- Customer Details -->
    <div style="background:#0d0d10;border:1px solid rgba(255,255,255,0.06);border-top:none;padding:24px">
      <div style="font-size:11px;color:#e11d48;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:12px;font-weight:700">Customer Information</div>
      <table style="width:100%;border-collapse:collapse">
        ${row("Name", booking.name)}
        ${row("Phone", booking.phone)}
        ${row("Email", booking.email || "—")}
      </table>
    </div>

    <!-- Appointment Details -->
    <div style="background:#0d0d10;border:1px solid rgba(255,255,255,0.06);border-top:none;padding:24px;margin-top:1px">
      <div style="font-size:11px;color:#e11d48;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:12px;font-weight:700">Appointment Details</div>
      <table style="width:100%;border-collapse:collapse">
        ${row("Date", booking.date)}
        ${row("Time", booking.time || "Flexible")}
        ${row("Style", booking.tattooStyle)}
        ${row("Body Part", booking.bodyPart || "—")}
        ${row("Size", booking.size || "—")}
      </table>
    </div>

    <!-- Description -->
    <div style="background:#0d0d10;border:1px solid rgba(255,255,255,0.06);border-top:none;padding:24px;margin-top:1px">
      <div style="font-size:11px;color:#e11d48;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:12px;font-weight:700">Tattoo Description</div>
      <div style="color:#d4d4d4;font-size:14px;line-height:1.7;background:rgba(255,255,255,0.03);border-left:3px solid #e11d48;padding:14px 16px;border-radius:0 8px 8px 0">
        ${booking.description.replace(/\n/g, "<br>")}
      </div>
      ${booking.referenceImage ? `<div style="margin-top:12px;font-size:13px;color:#9f9f9f">Reference: ${booking.referenceImage}</div>` : ""}
    </div>

    <!-- Footer -->
    <div style="background:#080809;border:1px solid rgba(255,255,255,0.04);border-top:none;padding:20px 24px;border-radius:0 0 16px 16px;text-align:center">
      <div style="font-size:12px;color:#6b6b6b;line-height:1.8">
        <strong style="color:#9f9f9f">${STUDIO_NAME}</strong><br>
        ${STUDIO_ADDRESS}<br>
        ${STUDIO_PHONE} &nbsp;|&nbsp; ${STUDIO_EMAIL}
      </div>
    </div>

  </div>
</body>
</html>`;
}

async function sendBookingEmail(booking: Parameters<typeof buildHtmlEmail>[0]) {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;

  if (!gmailUser || !gmailPass) {
    throw new Error("Email credentials not configured (GMAIL_USER / GMAIL_APP_PASSWORD missing)");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: gmailUser, pass: gmailPass },
  });

  await transporter.sendMail({
    from: `"${STUDIO_NAME} Website" <${gmailUser}>`,
    to: STUDIO_EMAIL,
    subject: `📅 New Tattoo Booking — ${booking.name} on ${booking.date} [${booking.bookingId}]`,
    html: buildHtmlEmail(booking),
    replyTo: booking.email || gmailUser,
  });
}

router.post("/bookings", async (req, res) => {
  const parseResult = CreateBookingBody.safeParse(req.body);

  if (!parseResult.success) {
    res.status(400).json({
      error: "validation_error",
      message: "Invalid booking data. Please check all required fields.",
    });
    return;
  }

  const data = parseResult.data;

  try {
    const [inserted] = await db
      .insert(bookingsTable)
      .values({
        name: data.name,
        phone: data.phone,
        email: data.email ?? null,
        date: data.date,
        time: data.time ?? null,
        tattooStyle: data.tattooStyle,
        bodyPart: data.bodyPart ?? null,
        size: data.size ?? null,
        description: data.description,
        referenceImage: data.referenceImage ?? null,
      })
      .returning();

    const bookingId = `HTZ-${inserted.id.toString().padStart(5, "0")}`;

    try {
      await sendBookingEmail({ ...data, bookingId });
      console.log(`[booking] Email sent for ${bookingId}`);
    } catch (emailErr) {
      console.error(`[booking] Email failed for ${bookingId} (booking still saved):`, emailErr);
    }

    const response = CreateBookingResponse.parse({
      success: true,
      message: "Your appointment request has been received! We will contact you shortly to confirm.",
      bookingId,
    });

    res.json(response);
  } catch (err) {
    console.error("[booking] DB error:", err);
    res.status(500).json({
      error: "server_error",
      message: "Failed to save your booking. Please try again or contact us directly on WhatsApp.",
    });
  }
});

export default router;
