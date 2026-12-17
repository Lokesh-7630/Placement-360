
import { Navigate } from "react-router-dom";
import StudentDashboard from "./StudentDashboard";

function Dashboard() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role === "student") {
        return <StudentDashboard />;
    }

    return (
        <div style={{ color: "white", padding: "40px", background: "#080b16", minHeight: "100vh" }}>
            <h1>Welcome, {user.name}!</h1>
            <h2>{user.role} Dashboard</h2>
            <p>Your dashboard is under development.</p>
        </div>
    );
}

export default Dashboard;
