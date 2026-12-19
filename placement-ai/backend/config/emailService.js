
export const sendInvitationEmail = async ({
    email,
    name,
    activationUrl
}) => {
    try {
        const apiKey = process.env.RESEND_API_KEY;

        if (!apiKey) {
            throw new Error("RESEND_API_KEY is missing.");
        }

        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${apiKey}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                from: "Placement-360 <onboarding@resend.dev>",
                to: [email],
                subject: "Welcome to Placement-360 - Activate Your Account",
                html: `
                    <div style="font-family: Arial, sans-serif; padding: 20px;">
                        <h2>Welcome to Placement-360!</h2>
                        <p>Hello ${name},</p>
                        <p>Your student account is ready.</p>
                        <p>Create your password using the button below.</p>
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
        });

        const result = await response.json();

        if (!response.ok) {
            console.error("Resend API error:", result);
            throw new Error(result.message || "Email sending failed.");
        }

        console.log("Invitation email sent:", result.id);

    } catch (error) {
        console.error("Invitation email error:", error);
        throw error;
    }
};
