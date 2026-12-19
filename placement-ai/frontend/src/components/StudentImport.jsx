
import { useState } from "react";
import { apiRequest } from "../services/api";

const StudentImport = ({ onImportSuccess }) => {
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [error, setError] = useState("");

    const handleUpload = async (e) => {
        e.preventDefault();

        if (!file) {
            setError("Please select an Excel file.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setResult(null);

            const formData = new FormData();
            formData.append("file", file);

            const data = await apiRequest(
                "/placement/import-students",
                {
                    method: "POST",
                    body: formData
                }
            );

            setResult(data);

            if (onImportSuccess) {
                onImportSuccess();
            }

            setFile(null);
            e.target.reset();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>Import Students from Excel</h2>

            <form onSubmit={handleUpload}>
                <input
                    type="file"
                    accept=".xlsx,.xls"
                    onChange={(e) => setFile(e.target.files[0])}
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Uploading..." : "Upload Excel"}
                </button>
            </form>

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            {result && (
                <div>
                    <h3>Import Results</h3>

                    <p>{result.message}</p>

                    <p>
                        Total Rows: {result.summary?.totalRows}
                    </p>

                    <p>
                        Imported: {result.summary?.imported}
                    </p>

                    <p>
                        Skipped: {result.summary?.skipped}
                    </p>

                    {result.errors?.length > 0 && (
                        <>
                            <h4>Import Errors</h4>
                            <ul>
                                {result.errors.map((item, index) => (
                                    <li key={index}>
                                        {typeof item === "string"
                                            ? item
                                            : JSON.stringify(item)}
                                    </li>
                                ))}
                            </ul>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default StudentImport;
