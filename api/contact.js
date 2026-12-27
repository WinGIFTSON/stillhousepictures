const nodemailer = require("nodemailer");

const studio = "hello@stillhousepictures.com";

module.exports = async function contact(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Use POST" });
  }
  const origin = req.headers.origin;
  if (origin && !["https://stillhousepictures.com", "https://www.stillhousepictures.com"].includes(origin)) {
    return res.status(403).json({ error: "Invalid origin" });
  }
  const input = req.body;
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return res.status(400).json({ error: "Invalid message" });
  }
  if (input.website) return res.json({ ok: true });
  const field = (name) => typeof input[name] === "string" ? input[name].trim() : "";
  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const subject = field("subject");
  const message = field("message");
  if (!name || name.length > 120 || email.length > 254 || !/^[^\s@<> ,]+@[^\s@<> ,]+\.[^\s@<> ,]+$/.test(email) ||
      phone.length > 40 || !subject || subject.length > 160 || /[\r\n]/.test(subject) || !message || message.length > 5000) {
    return res.status(400).json({ error: "Check message fields" });
  }
  const password = process.env.ZOHO_SMTP_PASSWORD;
  if (!password) return res.status(503).json({ error: "Delivery unavailable" });
  try {
    const transport = nodemailer.createTransport({
      host: process.env.ZOHO_SMTP_HOST || "smtppro.zoho.eu",
      port: 465,
      secure: true,
      auth: { user: studio, pass: password },
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 8000,
    });
    await transport.sendMail({
      from: studio, to: studio, replyTo: email,
      subject: `Studio enquiry: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "Not provided"}\n\n${message}`,
    });
    return res.json({ ok: true });
  } catch (error) {
    console.error("Studio contact delivery failed", error.code || "SMTP_ERROR");
    return res.status(502).json({ error: "Delivery unavailable" });
  }
};
