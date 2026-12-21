
export const sendInvitationEmail = async ({
    email,
    name,
    activationUrl
}) => {
    try {
        const apiKey = process.env.BREVO_API_KEY;

        if (!apiKey) {
            throw new Error("BREVO_API_KEY is missing.");
        }

        const response = await fetch(
            "https://api.brevo.com/v3/smtp/email",
            {
                method: "POST",
                headers: {
                    "api-key": apiKey,
                    "Content-Type": "application/json",
                    "accept": "application/json"
                },
                body: JSON.stringify({
                    sender: {
                        name: "Placement-360",
                        email: "chittelokesh647@gmail.com"
                    },
                    to: [
                        {
                            email,
                            name
                        }
                    ],
                    subject: "Welcome to Placement-360 - Activate Your Account",
                    htmlContent: `
                        <div style="font-family:Arial,sans-serif;padding:20px">
                            <h2>Welcome to Placement-360!</h2>
                            <p>Hello ${name},</p>
                            <p>Your Placement-360 account is ready.</p>
                            <p>Click below to create your password:</p>
                            <a href="${activationUrl}"
                               style="display:inline-block;padding:12px 20px;
                               background:#2563eb;color:white;
                               text-decoration:none;border-radius:6px;">
                                Create Your Password
                            </a>
                            <p>This link expires after 24 hours and can only be used once.</p>
                            <p>Regards,<br>Placement-360 Team</p>
                        </div>
                    `
                })
            }
        );

        const result = await response.json();

        if (!response.ok) {
            console.error("Brevo API error:", result);
            throw new Error(
                result.message || "Invitation email failed."
            );
        }

        console.log("Brevo invitation sent:", result.messageId);

    } catch (error) {
        console.error("Invitation email error:", error);
        throw error;
    }
};


// Send transactional emails through Brevo.
const escapeHtml = (value = "") =>
    String(value).replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);

const sendBrevoEmail = async ({ email, name, subject, htmlContent }) => {
    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) throw new Error("BREVO_API_KEY is missing.");

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
            "api-key": apiKey,
            "Content-Type": "application/json",
            accept: "application/json"
        },
        body: JSON.stringify({
            sender: { name: "Placement-360", email: "chittelokesh647@gmail.com" },
            to: [{ email, name }],
            subject,
            htmlContent
        })
    });

    const result = await response.json();
    if (!response.ok) {
        console.error("Brevo email error:", result);
        throw new Error(result.message || "Email delivery failed.");
    }
    console.log("Brevo email sent:", result.messageId);
};

export const sendAccountReactivationEmail = async ({ email, name, resetUrl }) => {
    const safeName = escapeHtml(name);
    await sendBrevoEmail({
        email,
        name,
        subject: "Your Placement-360 Account Has Been Reactivated",
        htmlContent: `
            <div style="font-family:Arial,sans-serif;padding:20px;color:#172033">
                <h2>Your account is active again</h2>
                <p>Hello ${safeName},</p>
                <p>Your Placement-360 account has been reactivated by the placement office.</p>
                <p>You can sign in with your existing password. If you have forgotten it, use the secure link below to create a new one.</p>
                <p><a href="${resetUrl}" style="display:inline-block;padding:12px 20px;background:#2563eb;color:#fff;text-decoration:none;border-radius:6px">Reset my password</a></p>
                <p>This password-reset link expires in 30 minutes and can only be used once.</p>
                <p>If you did not expect this change, please contact your placement office.</p>
                <p>Regards,<br>Placement-360 Team</p>
            </div>
        `
    });
};

export const sendPasswordResetEmail = async ({ email, name, resetUrl }) => {
    const safeName = escapeHtml(name);
    await sendBrevoEmail({
        email,
        name,
        subject: "Reset your Placement-360 password",
        htmlContent: `
            <div style="font-family:Arial,sans-serif;padding:20px;color:#172033">
                <h2>Password reset requested</h2>
                <p>Hello ${safeName},</p>
                <p>We received a request to reset your Placement-360 password.</p>
                <p><a href="${resetUrl}" style="display:inline-block;padding:12px 20px;background:#2563eb;color:#fff;text-decoration:none;border-radius:6px">Reset password</a></p>
                <p>This link expires in 30 minutes and can only be used once. If you did not request this, you can safely ignore this email.</p>
                <p>Regards,<br>Placement-360 Team</p>
            </div>
        `
    });
};
