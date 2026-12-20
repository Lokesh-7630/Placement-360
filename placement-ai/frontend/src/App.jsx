import PlacementOfficerDashboard from "./pages/PlacementOfficerDashboard";
import AIInterview from "./pages/AIInterview";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Landing from "./Landing";
import Login from "./pages/Login";
import InterviewSession from "./pages/InterviewSession";
import InterviewResults from "./pages/InterviewResults";
import SkillGapAnalysis from "./pages/SkillGapAnalysis";
import LearningRoadmap from "./pages/LearningRoadmap";
import InterviewHistory from "./pages/InterviewHistory";
import StudentProfile from "./pages/StudentProfile";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import PlacementStudents from "./pages/PlacementStudents";
import StudentPerformanceAnalytics from "./pages/StudentPerformanceAnalytics";
import SetStudentPassword from "./pages/SetStudentPassword";\nimport FacultyManagement from "./pages/FacultyManagement";\nimport FacultyDashboard from "./pages/FacultyDashboard";

function App() {
    return (
        <Routes>
            <Route path="/" element={<Landing />} />

            <Route element={<PublicRoute />}>
                <Route path="/login" element={<Login />} />
                {/* Student invitation links must work without being logged in. */}
                <Route path="/set-password" element={<SetStudentPassword />} />
            </Route>

            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<Dashboard />} />\n                <Route element={<ProtectedRoute allowedRoles={["faculty"]} />}><Route path="/faculty-dashboard" element={<FacultyDashboard />} /></Route>
                <Route path="/ai-interview" element={<AIInterview />} />
                <Route path="/interview-session" element={<InterviewSession />} />

                <Route element={<ProtectedRoute allowedRoles={["placementOfficer", "admin"]} />}>
                    <Route path="/placement-analytics" element={<StudentPerformanceAnalytics />} />
                    <Route path="/placement-dashboard" element={<PlacementOfficerDashboard />} />
                    <Route path="/placement-students" element={<PlacementStudents />} />\n                    <Route path="/placement-faculty" element={<FacultyManagement />} />
                </Route>

                <Route path="/interview-results/:interviewId" element={<InterviewResults />} />
                <Route path="/skill-gap-analysis/:interviewId" element={<SkillGapAnalysis />} />
                <Route path="/learning-roadmap/:interviewId" element={<LearningRoadmap />} />
                <Route path="/interview-history" element={<InterviewHistory />} />
                <Route path="/student-profile" element={<StudentProfile />} />
            </Route>
        </Routes>
    );
}

export default App;
