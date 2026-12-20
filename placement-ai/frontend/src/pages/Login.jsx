import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
    AlertCircle,
    ArrowLeft,
    ArrowRight,
    Eye,
    EyeOff,
    Lock,
    Mail,
    ShieldCheck
} from "lucide-react";

import BrandLogo from "../components/layout/BrandLogo";
import ThemeToggle from "../components/layout/ThemeToggle";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const [role, setRole] = useState("student");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            if (data.user.role !== role) {
                throw new Error(
                    "Your account does not belong to the selected role."
                );
            }

            localStorage.setItem("token", data.token);
            localStorage.setItem("user", JSON.stringify(data.user));

            toast.success(`Welcome back, ${data.user.name || ""}!`);
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-topbar">
                <button
                    type="button"
                    className="ui-btn ui-btn-ghost ui-btn-sm"
                    onClick={() => navigate("/")}
                >
                    <ArrowLeft size={16} /> Back to Home
                </button>
                <ThemeToggle />
            </div>

            <div className="login-glow login-glow-1" aria-hidden="true" />
            <div className="login-glow login-glow-2" aria-hidden="true" />

            <div className="login-card">
                <div className="login-brand-wrap">
                    <BrandLogo size={22} onClick={() => navigate("/")} />
                </div>

                <h1 className="login-title">Welcome back</h1>
                <p className="login-subtitle">
                    Sign in to continue your placement preparation.
                </p>

                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="ui-field">
                        <label className="ui-label" htmlFor="login-role">
                            Login As
                        </label>
                        <select
                            id="login-role"
                            className="ui-select"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                        >
                            <option value="student">Student</option>
                            <option value="faculty">Faculty</option>
                            <option value="placementOfficer">Placement Officer</option>
                        </select>
                    </div>

                    <div className="ui-field">
                        <label className="ui-label" htmlFor="login-email">
                            Email Address
                        </label>
                        <div className="login-input-wrap">
                            <Mail size={17} className="login-input-icon" />
                            <input
                                id="login-email"
                                className="ui-input login-input-padded"
                                type="email"
                                placeholder="you@college.edu"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="email"
                            />
                        </div>
                    </div>

                    <div className="ui-field">
                        <label className="ui-label" htmlFor="login-password">
                            Password
                        </label>
                        <div className="login-input-wrap">
                            <Lock size={17} className="login-input-icon" />
                            <input
                                id="login-password"
                                className="ui-input login-input-padded login-input-padded-right"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                className="login-password-btn"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="ui-alert ui-alert-error" role="alert">
                            <AlertCircle size={17} />
                            <span>{error}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="ui-btn ui-btn-primary ui-btn-lg ui-btn-block"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <span className="ui-spinner" /> Logging in...
                            </>
                        ) : (
                            <>
                                Login to Dashboard <ArrowRight size={17} />
                            </>
                        )}
                    </button>
                </form>

                <p className="login-footer">
                    <ShieldCheck size={14} /> Secure authentication for Placement 360
                </p>
            </div>
        </div>
    );
}

export default Login;
