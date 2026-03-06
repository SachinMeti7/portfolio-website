require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

/* ---------------- MIDDLEWARE ---------------- */
app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));


/* ---------------- EMAIL TRANSPORTER ---------------- */
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: process.env.SMTP_PORT || 587,
    secure: false,
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    }
});

/* Check SMTP connection when server starts */
transporter.verify(function(error, success){
    if(error){
        console.error("SMTP connection failed:", error);
    } else {
        console.log("SMTP server is ready to send emails");
    }
});


/* ---------------- SEND EMAIL ROUTE ---------------- */
app.post("/send-email", async (req, res) => {

    const { name, email, message } = req.body;

    if(!name || !email || !message){
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    const mailOptions = {
        from: `"${name}" <${process.env.SMTP_USER}>`,
        replyTo: email,
        to: process.env.RECEIVER_EMAIL || "sachinmeti2457@gmail.com",
        subject: `Portfolio contact form: ${name}`,
        text:
`You have received a new message from your portfolio.

Name: ${name}
Email: ${email}

Message:
${message}`
    };

    try {

        const info = await transporter.sendMail(mailOptions);

        console.log("Email sent:", info.response);

        res.json({
            success: true,
            message: "Email sent successfully"
        });

    } catch(err){

        console.error("Email send error:", err);

        res.status(500).json({
            error: "Failed to send email"
        });
    }

});


/* ---------------- START SERVER ---------------- */
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});