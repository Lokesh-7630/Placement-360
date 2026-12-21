import { useState } from "react";
import { apiRequest } from "../services/api";
import { DEPARTMENTS, getDepartmentDisplayName } from "../constants/departments";
import "./StudentImport.css";

const initialStudentForm = {
    name: "",
    email: "",
    branch: "",
    graduationYear: "",
    skills: ""
};

const StudentImport = ({ onImportSuccess }) => {
    const [file, setFile] = useState(null);
    const [fileInputKey, setFileInputKey] = useState(0);
    const [importLoading, setImportLoading] = useState(false);
    const [importResult, setImportResult] = useState(null);
    const [importError, setImportError] = useState("");

    const [showManualForm, setShowManualForm] = useState(false);
    const [manualForm, setManualForm] = useState(initialStudentForm);
    const [manualLoading, setManualLoading] = useState(false);
    const [manualSuccess, setManualSuccess] = useState("");
    const [manualError, setManualError] = useState("");

    const handleUpload = async (event) => {
        event.preventDefault();

        if (!file) {
            setImportError("Please choose an Excel file before uploading.");
            return;
        }

        try {
            setImportLoading(true);
            setImportError("");
            setImportResult(null);

            const formData = new FormData();
            formData.append("file", file);

            const data = await apiRequest("/placement/import-students", {
                method: "POST",
                body: formData
            });

            setImportResult(data);
            setFile(null);
            setFileInputKey(value => value + 1);
            onImportSuccess?.();
        } catch (error) {
            setImportError(error.message || "Unable to import students.");
        } finally {
            setImportLoading(false);
        }
    };

    const handleManualChange = (event) => {
        const { name, value } = event.target;
        setManualForm(current => ({ ...current, [name]: value }));
    };

    const handleManualSubmit = async (event) => {
        event.preventDefault();

        try {
            setManualLoading(true);
            setManualError("");
            setManualSuccess("");

            const data = await apiRequest("/placement/students", {
                method: "POST",
                body: JSON.stringify(manualForm)
            });

            setManualSuccess(data.message || "Student added and invitation email sent.");
            setManualForm(initialStudentForm);
            onImportSuccess?.();
        } catch (error) {
            setManualError(error.message || "Unable to add this student.");
        } finally {
            setManualLoading(false);
        }
    };

    const currentYear = new Date().getFullYear();
    const graduationYears = Array.from({ length: 8 }, (_, index) => currentYear + index);

    return (
        <div className="student-add-panel">
            <div className="student-add-heading">
                <div>
                    <span className="student-add-eyebrow">STUDENT ONBOARDING</span>
                    <h2>Add Students</h2>
                    <p>Choose how you want to add students to Placement-360.</p>
                </div>
                <span className="student-add-heading-icon" aria-hidden="true">＋</span>
            </div>

            <div className="student-add-options">
                <article className="student-add-option student-add-option-import">
                    <div className="student-option-topline">
                        <span className="student-option-icon" aria-hidden="true">⇧</span>
                        <span className="student-option-tag">BULK ADD</span>
                    </div>
                    <h3>Import from Excel</h3>
                    <p>Upload a spreadsheet to add multiple student records at once.</p>
                    <form className="student-upload-form" onSubmit={handleUpload}>
                        <label className="student-file-picker">
                            <input
                                key={fileInputKey}
                                type="file"
                                accept=".xlsx,.xls"
                                onChange={(event) => {
                                    setFile(event.target.files?.[0] || null);
                                    setImportError("");
                                    setImportResult(null);
                                }}
                            />
                            <span className="student-file-picker-button">Choose Excel file</span>
                            <span className="student-file-name">{file ? file.name : "No file selected"}</span>
                        </label>
                        <button type="submit" className="student-primary-button" disabled={importLoading || !file}>
                            {importLoading ? "Uploading..." : "Upload spreadsheet"}
                        </button>
                    </form>
                    <span className="student-option-footnote">Supported formats: .xlsx and .xls</span>
                    {importError && <p className="student-form-error" role="alert">{importError}</p>}
                    {importResult && (
                        <div className="student-import-result" role="status">
                            <strong>{importResult.message}</strong>
                            <span>{importResult.summary?.imported ?? 0} added</span>
                            <span>{importResult.summary?.skipped ?? 0} skipped</span>
                            {importResult.errors?.length > 0 && (
                                <details>
                                    <summary>View import issues</summary>
                                    <ul>
                                        {importResult.errors.map((item, index) => (
                                            <li key={index}>
                                                {typeof item === "string" ? item : (item.email ? item.email + ": " : "") + (item.message || JSON.stringify(item))}
                                            </li>
                                        ))}
                                    </ul>
                                </details>
                            )}
                        </div>
                    )}
                </article>

                <article className="student-add-option student-add-option-manual">
                    <div className="student-option-topline">
                        <span className="student-option-icon" aria-hidden="true">＋</span>
                        <span className="student-option-tag">SINGLE ADD</span>
                    </div>
                    <h3>Add manually</h3>
                    <p>Enter one student's details directly. The student receives an email to create their password.</p>
                    <button
                        type="button"
                        className="student-secondary-button"
                        onClick={() => {
                            setShowManualForm(value => !value);
                            setManualError("");
                            setManualSuccess("");
                        }}
                    >
                        {showManualForm ? "Close student form" : "Add student manually"}
                        <span aria-hidden="true">{showManualForm ? "−" : "→"}</span>
                    </button>
                    <span className="student-option-footnote">Required: name, email, branch and graduation year</span>
                </article>
            </div>

            {showManualForm && (
                <form className="student-manual-form" onSubmit={handleManualSubmit}>
                    <div className="student-manual-form-heading">
                        <div>
                            <h3>New student details</h3>
                            <p>Complete the student's profile information below.</p>
                        </div>
                        <span className="student-required-note">* Required fields</span>
                    </div>

                    <div className="student-manual-grid">
                        <label className="student-form-field">
                            <span>Full name <b>*</b></span>
                            <input
                                name="name"
                                value={manualForm.name}
                                onChange={handleManualChange}
                                placeholder="e.g. Aarav Sharma"
                                autoComplete="name"
                                maxLength={100}
                                required
                            />
                        </label>

                        <label className="student-form-field">
                            <span>Email address <b>*</b></span>
                            <input
                                type="email"
                                name="email"
                                value={manualForm.email}
                                onChange={handleManualChange}
                                placeholder="student@example.com"
                                autoComplete="email"
                                required
                            />
                        </label>

                        <label className="student-form-field">
                            <span>Department / Branch <b>*</b></span>
                            <select name="branch" value={manualForm.branch} onChange={handleManualChange} required>
                                <option value="">Select branch</option>
                                {DEPARTMENTS.map(department => (
                                    <option value={department} key={department}>{getDepartmentDisplayName(department)}</option>
                                ))}
                            </select>
                        </label>

                        <label className="student-form-field">
                            <span>Graduation year <b>*</b></span>
                            <select name="graduationYear" value={manualForm.graduationYear} onChange={handleManualChange} required>
                                <option value="">Select year</option>
                                {graduationYears.map(year => <option value={year} key={year}>{year}</option>)}
                            </select>
                        </label>

                        <label className="student-form-field student-form-field-full">
                            <span>Skills <small>Optional</small></span>
                            <input
                                name="skills"
                                value={manualForm.skills}
                                onChange={handleManualChange}
                                placeholder="e.g. React, JavaScript, Python"
                            />
                            <small>Separate multiple skills with commas.</small>
                        </label>
                    </div>

                    {manualError && <p className="student-form-error" role="alert">{manualError}</p>}
                    {manualSuccess && <p className="student-form-success" role="status">{manualSuccess}</p>}

                    <div className="student-manual-actions">
                        <button
                            type="button"
                            className="student-cancel-button"
                            onClick={() => {
                                setShowManualForm(false);
                                setManualForm(initialStudentForm);
                                setManualError("");
                                setManualSuccess("");
                            }}
                        >
                            Cancel
                        </button>
                        <button type="submit" className="student-primary-button" disabled={manualLoading}>
                            {manualLoading ? "Adding student..." : "Add student & send invite"}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default StudentImport;
