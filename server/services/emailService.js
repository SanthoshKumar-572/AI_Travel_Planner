const nodemailer = require('nodemailer');

/**
 * Send Password Reset Email Service
 */
const sendPasswordResetEmail = async ({ to, resetUrl, resetToken, userName }) => {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = process.env.SMTP_PORT || 587;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const fromEmail = process.env.FROM_EMAIL || 'support@tripwise.ai';

  const htmlContent = `
    <div font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; background-color: #fbf9f4; padding: 32px; border-radius: 16px; border: 1px solid #e4e2dd;">
      <div style="text-align: center; margin-bottom: 24px;">
        <h1 style="color: #061b0e; font-size: 28px; margin: 0; font-family: serif;">TripWise AI</h1>
        <p style="color: #434843; font-size: 14px; margin-top: 4px;">Password Reset Request</p>
      </div>

      <div style="background-color: #ffffff; padding: 24px; border-radius: 12px; border: 1px solid #c3c8c1;">
        <p style="color: #1b1c19; font-size: 15px; margin-top: 0;">Hello ${userName || 'Traveler'},</p>
        <p style="color: #434843; font-size: 14px; line-height: 1.6;">
          You requested to reset your password for your TripWise AI account. Click the button below to complete your password reset:
        </p>

        <div style="text-align: center; margin: 28px 0;">
          <a href="${resetUrl}" style="background-color: #061b0e; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 10px; font-weight: 600; font-size: 14px; display: inline-block;">
            Reset Password
          </a>
        </div>

        <p style="color: #434843; font-size: 13px; line-height: 1.5;">
          Or copy and paste this link into your browser:<br/>
          <a href="${resetUrl}" style="color: #2c694e; word-break: break-all;">${resetUrl}</a>
        </p>

        <p style="color: #434843; font-size: 13px; margin-bottom: 0;">
          If you didn't request a password reset, you can safely ignore this email. This link is valid for 1 hour.
        </p>
      </div>

      <p style="text-align: center; color: #737973; font-size: 12px; margin-top: 24px;">
        &copy; 2026 TripWise AI. All rights reserved.
      </p>
    </div>
  `;

  if (smtpHost && smtpUser && smtpPass) {
    // Configure production SMTP Transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number(smtpPort),
      secure: Number(smtpPort) === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass
      }
    });

    await transporter.sendMail({
      from: `"TripWise AI" <${fromEmail}>`,
      to,
      subject: 'TripWise AI - Password Reset Instructions',
      html: htmlContent
    });
    console.log(`[Email Service] Password reset email sent to ${to} via SMTP.`);
  } else {
    // Fallback: Log email details cleanly to server console
    console.log('\n======================================================');
    console.log(`[Email Service] PASSWORD RESET EMAIL DISPATCHED TO: ${to}`);
    console.log(`[Email Service] RESET URL: ${resetUrl}`);
    console.log(`[Email Service] RESET TOKEN: ${resetToken}`);
    console.log('======================================================\n');
  }

  return true;
};

module.exports = {
  sendPasswordResetEmail
};
