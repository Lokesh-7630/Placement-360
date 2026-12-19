
import nodemailer from "nodemailer";

export const sendInvitationEmail = async ({
    email,
    name,
    activationUrl
}) => {
    try {
        const { EMAIL_USER, EMAIL_APP_PASSWORD } = process.env;

        if (!EMAIL_USER || !EMAIL_APP_PASSWORD) {
            throw new Error("Email credentials are missing in .env");
        }

        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: EMAIL_USER,
                pass: EMAIL_APP_PASSWORD
            }
        });

        await transporter.sendMail({
            from: `"Placement-360" <${EMAIL_USER}>`,
            to: email,
            subject: "Welcome to Placement-360 - Activate Your Account",

            text: `
Hello ${name},

Welcome to Placement-360!

Create your password using this link:

${activationUrl}

This link expires after 24 hours and can only be used once.

Regards,
Placement-360 Team
            `,

            html: `
                <div style="font-family: Arial, sans-serif; padding: 20px;">
                    <h2>Welcome to Placement-360!</h2>
                    <p>Hello ${name},</p>
                    <p>Your student account is ready.
                    Create your password using the button below.</p>

                    <a href="${activationUrl}"
                       style="display:inline-block;padding:12px 20px;
                       background:#2563eb;color:white;
                       text-decoration:none;border-radius:6px;">
                        Create Your Password
                    </a>

                    <p>This link expires after 24 hours and can
                    only be used once.</p>

                    <p>Regards,<br>Placement-360 Team</p>
                </div>
            `
        });

        console.log("Invitation email sent to:", email);

    } catch (error) {
        console.error("Invitation email error:", error);
        throw new Error("Failed to send student invitation email.");
    }
};
