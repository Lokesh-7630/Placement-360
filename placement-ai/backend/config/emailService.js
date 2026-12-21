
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


// Notify an existing-password student when their account is reactivated.
export const sendAccountReactivationEmail = async ({ email, name }) => {
    const apiKey = process.env.BREVO_API_KEY;
    if (!apiKey) throw new Error("BREVO_API_KEY is missing.");

    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: { "api-key": apiKey, "Content-Type": "application/json", accept: "application/json" },
        body: JSON.stringify({
            sender: { name: "Placement-360", email: "chittelokesh647@gmail.com" },
            to: [{ email, name }],
            subject: "Your Placement-360 Account Has Been Reactivated",
            htmlContent: `
                <div style="font-family:Arial,sans-serif;padding:20px">
                    <h2>Your account is active again</h2>
                    <p>Hello ${name},</p>
                    <p>Your Placement-360 account has been reactivated by the placement office.</p>
                    <p>You can now sign in using your registered email address and existing password.</p>
                    <p>If you did not expect this change, please contact your placement office.</p>
                    <p>Regards,<br>Placement-360 Team</p>
                </div>
            `
        })
    });
    const result = await response.json();
    if (!response.ok) {
        console.error("Brevo reactivation email error:", result);
        throw new Error(result.message || "Account reactivation email failed.");
    }
    console.log("Brevo reactivation email sent:", result.messageId);
};
