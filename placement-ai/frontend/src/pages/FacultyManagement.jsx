import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../services/api";
import "./FacultyManagement.css";

export default function FacultyManagement() {
    const [faculty, setFaculty] = useState([]);
    const [form, setForm] = useState({ name: "", email: "", branch: "" });
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const loadFaculty = async () => {
        try {
            const data = await apiRequest("/placement/faculty");
            setFaculty(data.faculty || []);
        } catch (err) {
            setError(err.message || "Could not load faculty list.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadFaculty(); }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        setSubmitting(true);
        try {
            const data = await apiRequest("/placement/faculty", {
                method: "POST",
                body: JSON.stringify(form)
            });
            setMessage(data.message || "Faculty invited successfully.");
            setForm({ name: "", email: "", branch: "" });
            await loadFaculty();
        } catch (err) {
            setError(err.message || "Failed to create faculty account.");
        } finally {
            setSubmitting(false);
        }
    };

    return <main className="faculty-management">
        <header className="faculty-page-header">
            <div><Link to="/placement-dashboard">← Officer Dashboard</Link><p>PLACEMENT OPERATIONS</p><h1>Faculty Management</h1><span>Create faculty accounts and invite them to monitor department-level student performance.</span></div>
            <div className="faculty-count"><strong>{faculty.length}</strong><span>Faculty accounts</span></div>
        </header>
        <section className="faculty-panel">
            <h2>Add a faculty member</h2>
            <p>We’ll send an email invitation so they can securely create their own password.</p>
            <form className="faculty-form" onSubmit={handleSubmit}>
                <label>Full name<input required value={form.name} onChange={e => setForm({...form, name:e.target.value})} placeholder="Faculty member's name"/></label>
                <label>Official email<input required type="email" value={form.email} onChange={e => setForm({...form, email:e.target.value})} placeholder="name@college.edu"/></label>
                <label>Department / Branch<input required value={form.branch} onChange={e => setForm({...form, branch:e.target.value})} placeholder="e.g. CSE"/></label>
                <button disabled={submitting}>{submitting ? "Sending invitation..." : "Create account & send invite"}</button>
            </form>
            {message && <div className="faculty-alert success">{message}</div>}
            {error && <div className="faculty-alert error">{error}</div>}
        </section>
        <section className="faculty-panel">
            <div className="faculty-list-heading"><h2>Faculty directory</h2><span>Role-based accounts</span></div>
            {loading ? <p>Loading faculty...</p> : faculty.length === 0 ? <div className="faculty-empty"><strong>No faculty accounts yet</strong><p>Add the first faculty member using the form above.</p></div> :
            <div className="faculty-table-wrap"><table className="faculty-table"><thead><tr><th>Name</th><th>Email</th><th>Branch</th><th>Account status</th></tr></thead><tbody>{faculty.map(person => <tr key={person._id}><td>{person.name}</td><td>{person.email}</td><td>{person.branch || "—"}</td><td><span className={person.isActive ? "faculty-status active" : "faculty-status pending"}>{person.isActive ? "Active / Invited" : "Inactive"}</span></td></tr>)}</tbody></table></div>}
        </section>
    </main>;
}
