
import { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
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
            localStorage.setItem(
                "user",
                JSON.stringify(data.user)
            );

navigate("/dashboard"); 
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <h1 className="login-logo">
                    Placement <span>360</span>
                </h1>

                <p className="login-subtitle">
                    Welcome back! Login to continue.
                </p>

                <form className="login-form" onSubmit={handleSubmit}>

                    <label>Login As</label>

                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                    >
                        <option value="student">Student</option>
                        <option value="faculty">Faculty</option>
                        <option value="placementOfficer">
                            Placement Officer
                        </option>
                    </select>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <div className="password-toggle">
                        <input
                            type="checkbox"
                            checked={showPassword}
                            onChange={() =>
                                setShowPassword(!showPassword)
                            }
                        />
                        <span>Show password</span>
                    </div>

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login to Dashboard"}
                    </button>

                </form>

                <p className="login-footer">
                    Secure login for Placement 360
                </p>

            </div>

        </div>
    );
}

export default Login;
