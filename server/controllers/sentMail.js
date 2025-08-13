const nodemailer = require("nodemailer");
const Contact = require("../models/contactModel");

const sendMail = async (req, res) => {
  try {
    const { name, email, phone, subject, message, type } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ success: false, message: "Please fill in all required fields." });
    }

    // Save to Mongo
    const contact = new Contact({ name, email, phone, subject, message, type });
    await contact.save();

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.USER,
        pass: process.env.APP_PASSWORD
      },
      tls: {
        rejectUnauthorized: false
      }
    });





    // const transporter = nodemailer.createTransport({
    //   service: "gmail",
    //   auth: {
    //     user: process.env.USER,
    //     pass: process.env.APP_PASSWORD
    //   }
    // });

    // Email details
    const mailOptions = {
      from: `"${process.env.APP_NAME}" <${process.env.USER}>`,
      to: "chilankarunarathna@gmail.com",
      subject: `📩 New Contact Form Submission - ${subject}`,
      html: `
        <h3>New Message from Contact Form</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone || "N/A"}</p>
        <p><b>Type:</b> ${type}</p>
        <p><b>Message:</b></p>
        <p>${message}</p>
      `
    };

    // Send the email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: "Message sent successfully!" });

  } catch (err) {
    console.error("❌ Error sending message:", err);
    res.status(500).json({ success: false, message: "Error sending message" });
  }
};

module.exports = { sendMail };
