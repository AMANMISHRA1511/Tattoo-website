import { Router, type IRouter } from "express";
import nodemailer from "nodemailer";
import { db } from "@workspace/db";
import { bookingsTable } from "@workspace/db";
import { CreateBookingBody, CreateBookingResponse } from "@workspace/api-zod";

const router: IRouter = Router();

async function sendBookingEmail(booking: {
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
}) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_APP_PASSWORD,
    },
  });

  const emailBody = `
New Appointment Booking - Harsh Tattoo Zone
============================================

Booking ID: ${booking.bookingId}

CUSTOMER DETAILS:
- Name: ${booking.name}
- Phone: ${booking.phone}
- Email: ${booking.email || "Not provided"}

APPOINTMENT DETAILS:
- Preferred Date: ${booking.date}
- Preferred Time: ${booking.time || "Flexible / All Day"}
- Tattoo Style: ${booking.tattooStyle}
- Body Part: ${booking.bodyPart || "Not specified"}
- Size: ${booking.size || "Not specified"}

TATTOO DESCRIPTION:
${booking.description}

${booking.referenceImage ? `REFERENCE: ${booking.referenceImage}` : ""}

---
Sent from Harsh Tattoo Zone Website
Shop No.1, Wakipada, Chandika Niwas, Opp Naka, Naigaon East, Vasai-Virar, Bapane, Maharashtra 401208, India
  `.trim();

  await transporter.sendMail({
    from: process.env.GMAIL_USER,
    to: "harshtattoozone77@gmail.com",
    subject: `New Tattoo Appointment - ${booking.name} on ${booking.date}`,
    text: emailBody,
    replyTo: booking.email || undefined,
  });
}

router.post("/bookings", async (req, res) => {
  const parseResult = CreateBookingBody.safeParse(req.body);

  if (!parseResult.success) {
    res.status(400).json({
      error: "validation_error",
      message: "Invalid booking data: " + parseResult.error.message,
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
        email: data.email,
        date: data.date,
        time: data.time,
        tattooStyle: data.tattooStyle,
        bodyPart: data.bodyPart,
        size: data.size,
        description: data.description,
        referenceImage: data.referenceImage,
      })
      .returning();

    const bookingId = `HTZ-${inserted.id.toString().padStart(5, "0")}`;

    try {
      await sendBookingEmail({ ...data, bookingId });
    } catch (emailErr) {
      console.error("Email send failed (booking still saved):", emailErr);
    }

    const response = CreateBookingResponse.parse({
      success: true,
      message: "Your appointment request has been submitted! We will contact you shortly to confirm.",
      bookingId,
    });

    res.json(response);
  } catch (err) {
    console.error("Booking creation error:", err);
    res.status(500).json({
      error: "server_error",
      message: "Failed to submit booking. Please try again.",
    });
  }
});

export default router;
