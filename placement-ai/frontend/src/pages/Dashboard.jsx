
import { Navigate } from "react-router-dom";
import StudentDashboard from "./StudentDashboard";
import PlacementOfficerDashboard from "./PlacementOfficerDashboard";

function Dashboard() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role === "student") {
        return <StudentDashboard />;
    }

    if (
        user.role === "placementOfficer" ||
        user.role === "admin"
    ) {
        return <PlacementOfficerDashboard />;
    }

    return <Navigate to="/login" replace />;
}

export default Dashboard;
