import { Navigate } from "react-router-dom";
import StudentDashboard from "./StudentDashboard";
import PlacementOfficerDashboard from "./PlacementOfficerDashboard";

function Dashboard() {
    let user = null;
    try {
        user = JSON.parse(localStorage.getItem("user") || "null");
    } catch {
        user = null;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role === "student") {
        return <StudentDashboard />;
    }

    if (user.role === "faculty") {
        return <Navigate to="/faculty-dashboard" replace />;
    }

    if (user.role === "placementOfficer" || user.role === "admin") {
        return <PlacementOfficerDashboard />;
    }

    return <Navigate to="/login" replace />;
}

export default Dashboard;
