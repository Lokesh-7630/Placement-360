import { Navigate } from "react-router-dom";
import { Construction } from "lucide-react";
import StudentDashboard from "./StudentDashboard";
import AppShell from "../components/layout/AppShell";

const ROLE_TITLES = {
    faculty: "Faculty Dashboard",
    placementOfficer: "Placement Officer Dashboard"
};

function Dashboard() {
    let user = null;
    try {
        user = JSON.parse(localStorage.getItem("user"));
    } catch {
        user = null;
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role === "student") {
        return <StudentDashboard />;
    }

    const portalTitle = ROLE_TITLES[user.role] || `${user.role} Dashboard`;

    return (
        <AppShell title={portalTitle} showStudentNav={false}>
            <div className="ui-state-box">
                <div className="ui-state-icon">
                    <Construction size={24} />
                </div>
                <span className="ui-badge ui-badge-brand">Coming Soon</span>
                <h2>Welcome, {user.name}!</h2>
                <p>
                    The {portalTitle} is currently under development. You can safely
                    log out using the sidebar or switch themes in the top bar.
                </p>
            </div>
        </AppShell>
    );
}

export default Dashboard;
