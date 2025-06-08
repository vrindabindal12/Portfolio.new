import nodemailer from 'nodemailer';
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const { email, message } = await request.json()

    // Create a transporter using Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER, // Your Gmail address
        pass: process.env.GMAIL_APP_PASSWORD, // Your Gmail App Password
      },
    })

    // Email options
    const mailOptions = {
      from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`, // Sender address
      to: "vrindabindal1212@gmail.com", // Your email address
      replyTo: email, // User's email for replying
      subject: "New Contact Form Submission",
      text: `
        New message from your portfolio contact form:
        
        Email: ${email}
        Message: ${message}
        Sent At: ${new Date().toLocaleString()}
      `,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong> ${message}</p>
        <p><strong>Sent At:</strong> ${new Date().toLocaleString()}</p>
      `,
    }

    // Send the email
    await transporter.sendMail(mailOptions)

    return NextResponse.json({ message: "Email sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    )
  }
}