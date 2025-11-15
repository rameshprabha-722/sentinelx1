const express = require("express");
const path = require("path");
const bodyParser = require("body-parser");
const fs = require("fs");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (HTML, CSS)
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ✅ Home Route (for testing)
app.get("/", (req, res) => {
    res.send("Hello, your server is working!");
});

// ✅ Contact Form API
app.post("/contact", (req, res) => {
    const { name, email, message } = req.body;

    const transporter = nodemailer.createTransport({
        service: "Gmail",
        auth: {
            user: process.env.EMAIL,
            pass: process.env.PASSWORD
        }
    });

    const mailOptions = {
        from: email,
        to: process.env.EMAIL,
        subject: "New Contact Form Submission",
        text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.error(error);
            return res.status(500).send("Error sending email");
        }
        res.status(200).send("Message Sent Successfully!");
    });
});

// ✅ Serve Contact Page
app.get("/contact", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "contact.html"));
});

// ✅ Serve Registration Page
app.get("/register", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "register.html"));
});

// ✅ Handle Email Registration
app.post("/register", (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }

    fs.appendFile("emails.txt", email + "\n", (err) => {
        if (err) {
            return res.status(500).json({ message: "Error saving email" });
        }
        res.json({ message: "Registration successful!" });
    });
});

// ✅ Start Server Once
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
