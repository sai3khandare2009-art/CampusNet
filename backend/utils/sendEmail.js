
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const sendOTPEmail = async (email, otp) => {
  await transporter.sendMail({
    from: `"CampusNet" <${process.env.EMAIL_USER}>`,
    to: email,
    subject: "CampusNet - Email Verification OTP",

    text: `Your CampusNet verification OTP is ${otp}. It expires in 5 minutes. Do not share this code with anyone.`,

    html: `
      <div style="font-family: Arial, sans-serif; padding: 24px;">
        <h2>Welcome to CampusNet</h2>
        <p>Use the following OTP to verify your email address:</p>

        <h1 style="letter-spacing: 8px;">${otp}</h1>

        <p>This OTP expires in 5 minutes.</p>
        <p>Do not share this code with anyone.</p>
        <p>CampusNet Team</p>
      </div>
    `
  });
};
