import nodemailer from 'nodemailer';
import validator from 'validator';

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { name, email, message } = req.body;

  if (!validator.isEmail(email)) {
    return res.status(400).json({ error: "Invalid email" });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS
    }
  });

  await transporter.sendMail({
    from: email,
    to: "jeff@contractorcommandops.com",
    subject: "New Lead From Website",
    text: `Name: ${name}
Email: ${email}

Message:
${message}`
  });

  return res.status(200).json({ success: true });
}