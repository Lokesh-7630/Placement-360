import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { apiRequest } from "../services/api";
import { Alert, Button, Card, TextField } from "../components/ui";
import { AuthLayout } from "../components/layout";

const SetStudentPassword = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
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
        body: JSON.stringify({ token, password })
      });
      setSuccess(true);
    } catch (err) {
      setError(err.message || "Unable to create your password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      className="p360-set-password"
      heading={success ? "Your account is ready" : "Set your password"}
      description={success
        ? "Your Placement 360 account has been activated successfully."
        : "Create a secure password to activate your Placement 360 account."}
    >
      {success ? (
        <Card className="p360-set-password__success">
          <div className="p360-set-password__success-mark" aria-hidden="true">✓</div>
          <h2>Password created successfully</h2>
          <p>You can now sign in with your account credentials.</p>
          <Link className="p360-button p360-button--primary" to="/login">Go to login</Link>
        </Card>
      ) : (
        <form className="p360-set-password__form" onSubmit={handleSubmit}>
          {error && <Alert tone="error" role="alert">{error}</Alert>}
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
            label="Confirm password"
            type="password"
            name="confirm-password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            minLength={6}
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
          />
          <Button type="submit" disabled={loading} className="p360-set-password__submit">
            {loading ? "Creating password…" : "Create password"}
          </Button>
          <p className="p360-set-password__footnote">Use at least 6 characters. Keep your password private.</p>
        </form>
      )}
    </AuthLayout>
  );
};

export default SetStudentPassword;
