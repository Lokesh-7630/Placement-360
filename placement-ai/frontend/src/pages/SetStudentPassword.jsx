
import { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { apiRequest } from "../services/api";

const SetStudentPassword = () => {
    const [searchParams] = useSearchParams();

    const token = searchParams.get("token");

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");

        if (!token) {
            setError("Invalid activation link. Token is missing.");
            return;
        }

        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await apiRequest("/auth/set-password", {
                method: "POST",
                body: JSON.stringify({
                    token,
                    password
                })
            });

            setSuccess(true);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div>
                <h1>Password Created Successfully!</h1>
                <p>Your Placement-360 account is ready.</p>
                <Link to="/login">Go to Login</Link>
            </div>
        );
    }

    return (
        <div>
            <h1>Set Your Password</h1>
            <p>Create a password for your Placement-360 account.</p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>New Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter new password"
                        minLength={6}
                        required
                    />
                </div>

                <div>
                    <label>Confirm Password</label>
                    <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm new password"
                        minLength={6}
                        required
                    />
                </div>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Setting Password..." : "Create Password"}
                </button>
            </form>
        </div>
    );
};

export default SetStudentPassword;
