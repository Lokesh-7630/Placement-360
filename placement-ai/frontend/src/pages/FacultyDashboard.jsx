import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiRequest } from "../services/api";

export default function FacultyDashboard() {
    const [data, setData] = useState(null);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        apiRequest("/placement/faculty/dashboard")
            .then(setData)
            .catch(err => setError(err.message || "Could not load faculty dashboard."));
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login", { replace: true });
    };

    if (error) return <main style={styles.page}><h2>Faculty dashboard</h2><p>{error}</p><button onClick={() => window.location.reload()}>Retry</button></main>;
    if (!data) return <main style={styles.page}><p>Loading your department dashboard...</p></main>;

    const stats = data.stats;
    return <main style={styles.page}>
        <header style={styles.header}><div><span style={styles.kicker}>PLACEMENT-360 · FACULTY PORTAL</span><h1>Welcome, {data.faculty.name}</h1><p>Department: {data.faculty.branch} · Student interview readiness and performance overview</p></div><button style={styles.logout} onClick={logout}>Log out</button></header>
        <section style={styles.cards}>{[["Department students",stats.totalStudents],["Active accounts",stats.activeStudents],["Interviews taken",stats.interviews],["Completed interviews",stats.completedInterviews],["Average interview score",stats.averageScore+" / 100"]].map(([label,value])=><article style={styles.card} key={label}><p>{label}</p><strong>{value}</strong></article>)}</section>
        <section style={styles.panel}><h2>Student performance</h2><p style={{color:"#718099"}}>Students in your assigned department, with mock interview progress.</p>
        {data.students.length===0?<p>No students found for this department yet.</p>:<div style={{overflowX:"auto"}}><table style={styles.table}><thead><tr><th>Student</th><th>Email</th><th>Graduation</th><th>Interviews</th><th>Completed</th><th>Average score</th></tr></thead><tbody>{data.students.map(student=><tr key={student._id}><td>{student.name}</td><td>{student.email}</td><td>{student.graduationYear||"—"}</td><td>{student.interviewCount}</td><td>{student.completedInterviews}</td><td>{student.averageScore?student.averageScore+" / 100":"Not scored yet"}</td></tr>)}</tbody></table></div>}</section>
        <p style={{marginTop:24}}><Link to="/">← Back to home</Link></p>
    </main>;
}

const styles = {
    page:{minHeight:"100vh",background:"#f4f7fc",padding:"36px max(20px,calc((100% - 1150px)/2))",fontFamily:"Inter,Segoe UI,sans-serif",color:"#172642"},
    header:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:20,marginBottom:28},
    kicker:{fontSize:11,fontWeight:800,letterSpacing:1.5,color:"#6882a6"},
    h1:{fontSize:32},
    logout:{border:"1px solid #d7e1ee",background:"#fff",padding:"10px 15px",borderRadius:9,cursor:"pointer"},
    cards:{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:15},
    card:{background:"#fff",border:"1px solid #e3eaf3",borderRadius:15,padding:22,boxShadow:"0 5px 20px #1b355b08"},
    panel:{marginTop:24,background:"#fff",border:"1px solid #e3eaf3",borderRadius:16,padding:25},
    table:{width:"100%",borderCollapse:"collapse",textAlign:"left",fontSize:13},
};
