import { useState } from "react";
import toast from "react-hot-toast";
import {
    AlertCircle,
    Calendar,
    CheckCircle2,
    GraduationCap,
    Lock,
    Mail,
    Pencil,
    Save,
    Sparkles,
    X
} from "lucide-react";

import AppShell from "../components/layout/AppShell";
import { updateStudentProfile } from "../services/studentService";
import { changePassword } from "../services/authService";
import "./StudentProfile.css";

function StudentProfile() {
    const [student, setStudent] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("user")) || {};
        } catch {
            return {};
        }
    });

    const [formData, setFormData] = useState({
        name: student.name || "",
        branch: student.branch || "",
        graduationYear: student.graduationYear || "",
        skills: student.skills?.join(", ") || ""
    });

    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    // Change Password States
    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [passwordLoading, setPasswordLoading] = useState(false);
    const [passwordMessage, setPasswordMessage] = useState("");
    const [passwordError, setPasswordError] = useState("");

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleEdit = () => {
        setFormData({
            name: student.name || "",
            branch: student.branch || "",
            graduationYear: student.graduationYear || "",
            skills: student.skills?.join(", ") || ""
        });
        setMessage("");
        setError("");
        setIsEditing(true);
    };

    const handleCancel = () => {
        setIsEditing(false);
        setMessage("");
        setError("");
    };

    const handleSave = async (e) => {
        e.preventDefault();

        setLoading(true);
        setMessage("");
        setError("");

        try {
            const profileData = {
                name: formData.name,
                branch: formData.branch,
                graduationYear: Number(formData.graduationYear),
                skills: formData.skills
                    .split(",")
                    .map((skill) => skill.trim())
                    .filter(Boolean)
            };

            const data = await updateStudentProfile(profileData);
            const updated = { ...student, ...data.student };

            setStudent(data.student);
            localStorage.setItem("user", JSON.stringify(updated));

            setMessage("Profile updated successfully!");
            toast.success("Profile updated successfully!");
            setIsEditing(false);
        } catch (err) {
            const msg = err.message || "Unable to update profile.";
            setError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = (e) => {
        setPasswordData({
            ...passwordData,
            [e.target.name]: e.target.value
        });
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();

        setPasswordMessage("");
        setPasswordError("");

        if (passwordData.newPassword !== passwordData.confirmPassword) {
            setPasswordError("New password and confirmation do not match.");
            return;
        }

        if (passwordData.newPassword.length < 6) {
            setPasswordError("New password must be at least 6 characters long.");
            return;
        }

        setPasswordLoading(true);

        try {
            await changePassword({
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword
            });

            setPasswordMessage("Password changed successfully!");
            toast.success("Password changed successfully!");

            setPasswordData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            });
        } catch (err) {
            const msg = err.message || "Unable to change password.";
            setPasswordError(msg);
            toast.error(msg);
        } finally {
            setPasswordLoading(false);
        }
    };

    return (
        <AppShell
            title="My Profile"
            subtitle="View and manage your academic details, technical skills, and password."
            userOverride={student}
        >
            <div className="profile-container ui-stack">
                <section className="ui-card profile-main-card">
                    {/* Profile Banner Header */}
                    <div className="profile-top">
                        <div className="profile-avatar-lg">
                            {student.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>

                        <div className="profile-identity">
                            <h2>{student.name || "Student"}</h2>
                            <p className="profile-email">
                                <Mail size={14} />
                                {student.email || "Email not available"}
                            </p>
                        </div>

                        {!isEditing && (
                            <button
                                type="button"
                                className="ui-btn ui-btn-primary"
                                onClick={handleEdit}
                            >
                                <Pencil size={15} /> Edit Profile
                            </button>
                        )}
                    </div>

                    {message && (
                        <div className="ui-alert ui-alert-success profile-feedback">
                            <CheckCircle2 size={16} />
                            <span>{message}</span>
                        </div>
                    )}

                    {error && (
                        <div className="ui-alert ui-alert-error profile-feedback" role="alert">
                            <AlertCircle size={16} />
                            <span>{error}</span>
                        </div>
                    )}

                    {!isEditing ? (
                        <div className="profile-details-grid">
                            <div className="profile-detail-box">
                                <div className="profile-detail-label">
                                    <GraduationCap size={15} /> Branch
                                </div>
                                <strong>{student.branch || "Not available"}</strong>
                            </div>

                            <div className="profile-detail-box">
                                <div className="profile-detail-label">
                                    <Calendar size={15} /> Graduation Year
                                </div>
                                <strong className="ui-num">
                                    {student.graduationYear || "Not available"}
                                </strong>
                            </div>

                            <div className="profile-detail-box profile-detail-full">
                                <div className="profile-detail-label">
                                    <Sparkles size={15} /> Skills
                                </div>
                                {student.skills?.length ? (
                                    <div className="ui-chip-list">
                                        {student.skills.map((skill) => (
                                            <span className="ui-chip ui-chip-brand" key={skill}>
                                                {skill}
                                            </span>
                                        ))}
                                    </div>
                                ) : (
                                    <span className="profile-empty-skills">
                                        No skills added yet. Click &ldquo;Edit Profile&rdquo; to add your skills.
                                    </span>
                                )}
                            </div>
                        </div>
                    ) : (
                        <form className="profile-form" onSubmit={handleSave}>
                            <div className="profile-form-grid">
                                <div className="ui-field">
                                    <label className="ui-label" htmlFor="prof-name">
                                        Full Name
                                    </label>
                                    <input
                                        id="prof-name"
                                        className="ui-input"
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="ui-field">
                                    <label className="ui-label" htmlFor="prof-email">
                                        Email
                                    </label>
                                    <input
                                        id="prof-email"
                                        className="ui-input"
                                        type="email"
                                        value={student.email || ""}
                                        disabled
                                    />
                                </div>

                                <div className="ui-field">
                                    <label className="ui-label" htmlFor="prof-branch">
                                        Branch
                                    </label>
                                    <input
                                        id="prof-branch"
                                        className="ui-input"
                                        type="text"
                                        name="branch"
                                        value={formData.branch}
                                        onChange={handleChange}
                                        placeholder="e.g. Computer Science"
                                    />
                                </div>

                                <div className="ui-field">
                                    <label className="ui-label" htmlFor="prof-year">
                                        Graduation Year
                                    </label>
                                    <input
                                        id="prof-year"
                                        className="ui-input"
                                        type="number"
                                        name="graduationYear"
                                        value={formData.graduationYear}
                                        onChange={handleChange}
                                        min="2020"
                                        max="2100"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="ui-field">
                                <label className="ui-label" htmlFor="prof-skills">
                                    Skills
                                </label>
                                <textarea
                                    id="prof-skills"
                                    className="ui-textarea"
                                    name="skills"
                                    value={formData.skills}
                                    onChange={handleChange}
                                    placeholder="React, JavaScript, Node.js, SQL"
                                    rows={3}
                                />
                                <span className="ui-hint">
                                    Separate skills with commas.
                                </span>
                            </div>

                            <div className="profile-form-actions">
                                <button
                                    type="submit"
                                    className="ui-btn ui-btn-primary"
                                    disabled={loading}
                                >
                                    {loading ? (
                                        <>
                                            <span className="ui-spinner" /> Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save size={15} /> Save Changes
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    className="ui-btn ui-btn-secondary"
                                    onClick={handleCancel}
                                    disabled={loading}
                                >
                                    <X size={15} /> Cancel
                                </button>
                            </div>
                        </form>
                    )}
                </section>

                {/* Change Password Section */}
                <section className="ui-card profile-main-card">
                    <div className="ui-card-header" style={{ marginBottom: 0 }}>
                        <div>
                            <h3 className="ui-card-title" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                                <Lock size={17} /> Change Password
                            </h3>
                            <p className="ui-card-subtitle">
                                Update your account password to keep it secure.
                            </p>
                        </div>
                    </div>

                    {passwordMessage && (
                        <div className="ui-alert ui-alert-success profile-feedback">
                            <CheckCircle2 size={16} />
                            <span>{passwordMessage}</span>
                        </div>
                    )}

                    {passwordError && (
                        <div className="ui-alert ui-alert-error profile-feedback" role="alert">
                            <AlertCircle size={16} />
                            <span>{passwordError}</span>
                        </div>
                    )}

                    <form className="profile-form" onSubmit={handleChangePassword}>
                        <div className="ui-field">
                            <label className="ui-label" htmlFor="prof-cur-pw">
                                Current Password
                            </label>
                            <input
                                id="prof-cur-pw"
                                className="ui-input"
                                type="password"
                                name="currentPassword"
                                value={passwordData.currentPassword}
                                onChange={handlePasswordChange}
                                placeholder="Enter current password"
                                required
                                autoComplete="current-password"
                            />
                        </div>

                        <div className="profile-form-grid">
                            <div className="ui-field">
                                <label className="ui-label" htmlFor="prof-new-pw">
                                    New Password
                                </label>
                                <input
                                    id="prof-new-pw"
                                    className="ui-input"
                                    type="password"
                                    name="newPassword"
                                    value={passwordData.newPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="Enter new password"
                                    minLength={6}
                                    required
                                    autoComplete="new-password"
                                />
                            </div>

                            <div className="ui-field">
                                <label className="ui-label" htmlFor="prof-confirm-pw">
                                    Confirm New Password
                                </label>
                                <input
                                    id="prof-confirm-pw"
                                    className="ui-input"
                                    type="password"
                                    name="confirmPassword"
                                    value={passwordData.confirmPassword}
                                    onChange={handlePasswordChange}
                                    placeholder="Confirm new password"
                                    minLength={6}
                                    required
                                    autoComplete="new-password"
                                />
                            </div>
                        </div>

                        <div className="profile-form-actions">
                            <button
                                type="submit"
                                className="ui-btn ui-btn-primary"
                                disabled={passwordLoading}
                            >
                                {passwordLoading ? (
                                    <>
                                        <span className="ui-spinner" /> Changing Password...
                                    </>
                                ) : (
                                    <>
                                        <Lock size={15} /> Change Password
                                    </>
                                )}
                            </button>

                            <button
                                type="button"
                                className="ui-btn ui-btn-secondary"
                                onClick={() => {
                                    setPasswordData({
                                        currentPassword: "",
                                        newPassword: "",
                                        confirmPassword: ""
                                    });
                                    setPasswordMessage("");
                                    setPasswordError("");
                                }}
                                disabled={passwordLoading}
                            >
                                Clear
                            </button>
                        </div>
                    </form>
                </section>
            </div>
        </AppShell>
    );
}

export default StudentProfile;
