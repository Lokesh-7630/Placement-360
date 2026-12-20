import { Outlet } from "react-router-dom";

function PublicRoute() {
    // Keep public pages such as Login accessible even when a token
    // exists in localStorage. ProtectedRoute still guards dashboards.
    return <Outlet />;
}

export default PublicRoute;
