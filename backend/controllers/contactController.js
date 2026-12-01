import { Router } from "express";
import nodemailer from "nodemailer";

const router = Router();

router.post("/", async (req, res) => {
  const { email, subject, message } = req.body;

  if (!email || !subject || !message) {
    return res.status(400).json({ success: false, message: "All fields are required" });
  }

  try {
    // ✅ Create transporter (for Gmail)
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,      // your email address
        pass: process.env.MAIL_PASS,      // your app password (not gmail pwd)
      },
    });

    // ✅ Prepare email details
    const mailOptions = {
      from: email,                        // user-entered email
      to: process.env.MAIL_USER,         // your email (receiving the message)
      subject: `New Contact Form Message: ${subject}`,
      text: `Email: ${email}\nSubject: ${subject}\nMessage:\n${message}`,
    };

    // ✅ Send email
    await transporter.sendMail(mailOptions);

    return res.status(200).json({
      success: true,
      message: "Message sent successfully!"
    });

  } catch (error) {
    console.error("Error sending email:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to send message. Try again!"
    });
  }
});

export default router;
