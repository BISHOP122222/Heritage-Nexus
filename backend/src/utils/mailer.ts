import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: process.env.EMAIL_SECURE === 'true', // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

export const sendWelcomeEmail = async (email: string, name: string) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Welcome to Heritage Nexus 🏛️',
      html: `
        <div style="font-family: 'Times New Roman', serif; line-height: 1.6; color: #333; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #5D4037;">Welcome ${name},</h2>
          <p>Your lineage sanctuary has been successfully prepared.</p>
          <p>You can now log in and start documenting your family history on <strong>Heritage Nexus</strong>.</p>
          <p style="margin-top: 30px;">
            <small>© 2026 Heritage Nexus. Preserving Legacies.</small>
          </p>
        </div>
      `,
    });
    console.log(`✅ Welcome email sent to ${email}`);
  } catch (error) {
    console.error('❌ Error sending welcome email:', error);
  }
};

export const sendResetEmail = async (email: string, resetURL: string) => {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: 'Password Recovery - Heritage Nexus',
      html: `
        <div style="font-family: 'Times New Roman', serif; line-height: 1.6; color: #333; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
          <h2 style="color: #5D4037;">Lineage Secure Access</h2>
          <p>You requested a password reset for your Heritage Nexus account.</p>
          <p>Click the button below to recover your account access. This link will expire in 15 minutes.</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetURL}" style="background-color: #5D4037; color: white; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-weight: bold;">Recover Access</a>
          </div>
          <p>If you did not request this, please ignore this email.</p>
          <p style="margin-top: 30px;">
            <small>© 2026 Heritage Nexus. Preserving Legacies.</small>
          </p>
        </div>
      `,
    });
    console.log(`✅ Reset email sent to ${email}`);
  } catch (error) {
    console.error('❌ Error sending reset email:', error);
  }
};

export default transporter;
