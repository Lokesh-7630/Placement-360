import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
    LayoutDashboard,
    User,
    Bot,
    Briefcase,
    History,
    Target,
    Map,
    LogOut,
    Menu,
    X,
    Sparkles
} from "lucide-react";

import BrandLogo from "./BrandLogo";
import ThemeToggle from "./ThemeToggle";
import { getInterviewHistory } from "../../services/interviewService";
import "./AppShell.css";

const ROLE_LABELS = {
    student: "Student Portal",
    faculty: "Faculty Portal",
    placementOfficer: "Placement Cell"
};

function AppShell({
    title,
    eyebrow,
    subtitle,
    headerActions,
    children,
    userOverride,
    showStudentNav = true
}) {
    const navigate = useNavigate();
    const location = useLocation();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [navBusy, setNavBusy] = useState(null);

    let storedUser = {};
    try {
        storedUser = JSON.parse(localStorage.getItem("user") || "{}");
    } catch {
        storedUser = {};
    }

    const user = userOverride ? { ...storedUser, ...userOverride } : storedUser;
    const roleLabel = ROLE_LABELS[user.role] || "Student Portal";
    const resolvedEyebrow = eyebrow || roleLabel.toUpperCase();
    const initial = user.name?.charAt(0)?.toUpperCase() || "S";

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        toast.success("Logged out successfully.");
        navigate("/login");
    };

    const openLatestFeature = async (featureKey, routePrefix, label) => {
        setDrawerOpen(false);
        try {
            setNavBusy(featureKey);
            const data = await getInterviewHistory();
            const latestCompleted = data.interviews?.find(
                (interview) => interview.completed
            );

            if (!latestCompleted) {
                toast("Complete an AI mock interview first to unlock this view.", {
                    icon: "🎯"
                });
                return;
            }

            navigate(`${routePrefix}/${latestCompleted._id}`);
        } catch (err) {
            toast.error(err.message || `Unable to open ${label}.`);
        } finally {
            setNavBusy(null);
        }
    };

    const navItems = [
        {
            key: "dashboard",
            label: "Overview",
            icon: LayoutDashboard,
            path: "/dashboard",
            active: location.pathname === "/dashboard"
        },
        {
            key: "profile",
            label: "My Profile",
            icon: User,
            path: "/student-profile",
            active: location.pathname === "/student-profile"
        },
        {
            key: "ai-interview",
            label: "AI Mock Interview",
            icon: Bot,
            path: "/ai-interview",
            active: location.pathname === "/ai-interview"
        },
        {
            key: "drives",
            label: "Placement Drives",
            icon: Briefcase,
            path: "/student-placement-drives",
            active: location.pathname === "/student-placement-drives"
        },
        {
            key: "history",
            label: "Interview History",
            icon: History,
            path: "/interview-history",
            active:
                location.pathname === "/interview-history" ||
                location.pathname.startsWith("/interview-results")
        },
        {
            key: "skill-gap",
            label: "Skill Gap Analysis",
            icon: Target,
            active: location.pathname.startsWith("/skill-gap-analysis"),
            onClick: () =>
                openLatestFeature(
                    "skill-gap",
                    "/skill-gap-analysis",
                    "Skill Gap Analysis"
                )
        },
        {
            key: "roadmap",
            label: "Learning Roadmap",
            icon: Map,
            active: location.pathname.startsWith("/learning-roadmap"),
            onClick: () =>
                openLatestFeature(
                    "roadmap",
                    "/learning-roadmap",
                    "Learning Roadmap"
                )
        }
    ];

    const handleNavClick = (item) => {
        if (item.onClick) {
            item.onClick();
            return;
        }
        setDrawerOpen(false);
        navigate(item.path);
    };

    return (
        <div className="shell-root">
            {/* Mobile backdrop */}
            {drawerOpen && (
                <div
                    className="shell-backdrop"
                    onClick={() => setDrawerOpen(false)}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside className={`shell-sidebar ${drawerOpen ? "open" : ""}`}>
                <div className="shell-sidebar-top">
                    <BrandLogo
                        onClick={() => {
                            setDrawerOpen(false);
                            navigate("/dashboard");
                        }}
                    />
                    <button
                        type="button"
                        className="shell-close-btn ui-icon-btn"
                        onClick={() => setDrawerOpen(false)}
                        aria-label="Close navigation"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="shell-nav-section">
                    <p className="shell-nav-label">MAIN MENU</p>
                    <nav className="shell-nav" aria-label="Primary navigation">
                        {showStudentNav ? (
                            navItems.map((item) => {
                                const Icon = item.icon;
                                const isBusy = navBusy === item.key;

                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        className={`shell-nav-item ${item.active ? "active" : ""}`}
                                        onClick={() => handleNavClick(item)}
                                        disabled={isBusy}
                                    >
                                        <Icon size={18} strokeWidth={2} />
                                        <span>{item.label}</span>
                                        {isBusy && <span className="ui-spinner shell-nav-spinner" />}
                                    </button>
                                );
                            })
                        ) : (
                            <button
                                type="button"
                                className="shell-nav-item active"
                                onClick={() => {
                                    setDrawerOpen(false);
                                    navigate("/dashboard");
                                }}
                            >
                                <LayoutDashboard size={18} strokeWidth={2} />
                                <span>Overview</span>
                            </button>
                        )}
                    </nav>
                </div>

                <div className="shell-sidebar-footer">
                    {showStudentNav && (
                        <div className="shell-tip-card">
                            <div className="shell-tip-icon">
                                <Sparkles size={15} />
                            </div>
                            <h4>Placement Tip</h4>
                            <p>
                                Practice consistently and review your skill gaps after each mock interview.
                            </p>
                        </div>
                    )}

                    <button
                        type="button"
                        className="shell-logout-btn"
                        onClick={handleLogout}
                    >
                        <LogOut size={17} />
                        <span>Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main area */}
            <div className="shell-main-wrap">
                <header className="shell-header">
                    <div className="shell-header-left">
                        <button
                            type="button"
                            className="shell-menu-btn ui-icon-btn"
                            onClick={() => setDrawerOpen(true)}
                            aria-label="Open navigation"
                        >
                            <Menu size={19} />
                        </button>
                        <div className="shell-header-titles">
                            <span className="shell-eyebrow">{resolvedEyebrow}</span>
                            <h1 className="shell-title">{title}</h1>
                        </div>
                    </div>

                    <div className="shell-header-right">
                        {headerActions}
                        <ThemeToggle />
                        <button
                            type="button"
                            className="shell-user-chip"
                            onClick={() => showStudentNav && navigate("/student-profile")}
                            title={showStudentNav ? "View profile" : user.name || "User"}
                        >
                            <span className="shell-user-avatar">{initial}</span>
                            <span className="shell-user-meta">
                                <strong>{user.name || "Student"}</strong>
                                <small>{user.role === "placementOfficer" ? "Placement Officer" : user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : "Student"}</small>
                            </span>
                        </button>
                    </div>
                </header>

                <main className="shell-content">
                    {subtitle && (
                        <p className="shell-page-subtitle">{subtitle}</p>
                    )}
                    {children}
                </main>

                <footer className="shell-footer">
                    <span>© 2026 Placement 360. Empowering your career journey.</span>
                </footer>
            </div>
        </div>
    );
}

export default AppShell;
