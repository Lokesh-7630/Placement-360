import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiRequest } from "../services/api";
import { Alert, Button, Card, TextField } from "../components/ui";
import { AuthLayout } from "../components/layout";
import "./PasswordRecovery.css";

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const data = await apiRequest("/auth/forgot-password", {
        method: "POST",
        body: JSON.stringify({ email })
      });
      setMessage(data.message || "If an active student account exists, a reset link will be sent.");
    } catch (requestError) {
      setError(requestError.message || "Unable to request a password reset.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      className="p360-password-recovery"
      heading="Forgot your password?"
      description="Enter your student account email and we’ll send you a secure reset link."
    >
      <Card className="p360-password-recovery__card">
        <form className="p360-password-recovery__form" onSubmit={handleSubmit}>
          {error ? <Alert tone="error" role="alert">{error}</Alert> : null}
          {message ? <Alert tone="success" role="status">{message}</Alert> : null}
          <TextField
            label="Student email address"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <Button type="submit" disabled={loading} className="p360-password-recovery__submit">
            {loading ? "Sending…" : "Send reset link"}
          </Button>
        </form>
        <p className="p360-password-recovery__back"><Link to="/login">Back to login</Link></p>
      </Card>
    </AuthLayout>
  );
}

export function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    if (!token) {
      setError("This password-reset link is invalid or has expired. Request a new one.");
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

    setLoading(true);
    try {
      await apiRequest("/auth/reset-password", {
        method: "POST",
        body: JSON.stringify({ token, password })
      });
      setSuccess(true);
    } catch (requestError) {
      setError(requestError.message || "Unable to reset your password. Request a new link.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      className="p360-password-recovery"
      heading={success ? "Password updated" : "Create a new password"}
      description={success
        ? "Your password has been changed successfully."
        : "Choose a new password for your Placement-360 student account."}
    >
      <Card className="p360-password-recovery__card">
        {success ? (
          <div className="p360-password-recovery__success">
            <p>Your new password is ready. You can now sign in using it.</p>
            <Link className="p360-password-recovery__login" to="/login">Go to login</Link>
          </div>
        ) : (
          <form className="p360-password-recovery__form" onSubmit={handleSubmit}>
            {error ? <Alert tone="error" role="alert">{error}</Alert> : null}
            <TextField
              label="New password"
              type="password"
              name="new-password"
              autoComplete="new-password"
              placeholder="Enter a password (minimum 6 characters)"
              minLength={6}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
            <TextField
              label="Confirm new password"
              type="password"
              name="confirm-password"
              autoComplete="new-password"
              placeholder="Re-enter your new password"
              minLength={6}
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              required
            />
            <Button type="submit" disabled={loading || !token} className="p360-password-recovery__submit">
              {loading ? "Updating…" : "Reset password"}
            </Button>
            {!token ? <p className="p360-password-recovery__hint">Request a fresh password-reset link from the login page.</p> : null}
          </form>
        )}
        {!success ? <p className="p360-password-recovery__back"><Link to="/login">Back to login</Link></p> : null}
      </Card>
    </AuthLayout>
  );
}
