import "./PlacementOfficerDashboard.css";
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

const PlacementOfficerDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const data = await apiRequest("/placement/dashboard-stats");
                setStats(data.stats);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    if (loading) {
        return <h2>Loading Placement Dashboard...</h2>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div className="placement-dashboard">
            <h1>Placement Officer Dashboard</h1>
            <p>Manage students and placement activities.</p>

            <div className="stats-container">
                <div className="stat-card">
                    <h3>Total Students</h3>
                    <h2>{stats.totalStudents}</h2>
                </div>

                <div className="stat-card">
                    <h3>Active Students</h3>
                    <h2>{stats.activeStudents}</h2>
                </div>

                <div className="stat-card">
                    <h3>Inactive Students</h3>
                    <h2>{stats.inactiveStudents}</h2>
                </div>
            </div>

            <h2>Students by Branch</h2>
            <ul>
                {stats.branchStats.map((branch) => (
                    <li key={branch._id}>
                        {branch._id || "Unknown"}: {branch.count}
                    </li>
                ))}
            </ul>

            <h2>Students by Graduation Year</h2>
            <ul>
                {stats.graduationYearStats.map((year) => (
                    <li key={year._id}>
                        {year._id || "Unknown"}: {year.count}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PlacementOfficerDashboard;
