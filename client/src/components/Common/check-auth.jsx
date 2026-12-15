

import { Navigate, useLocation } from "react-router-dom";

function CheckAuth({ isAuthenticated, user, children, isLoading }) {
    const location = useLocation();
    if (isLoading) {
        return null;
    }

    console.log("Path:", location.pathname, "| Auth status:", isAuthenticated);

    // 1. Instantly catch the root path '/' to avoid routing stalls
    if (location.pathname === "/") {
        if (!isAuthenticated) {
            return <Navigate to="/auth/login" replace />;
        } else {
            return user?.role === "admin" 
                ? <Navigate to="/admin/dashboard" replace /> 
                : <Navigate to="/shop/home" replace />;
        }
    }

    // 2. Redirect unauthenticated guests back to the login screen
    if (
        !isAuthenticated &&
        !(
          location.pathname.includes("/login") ||
          location.pathname.includes("/register")
        )
    ) {
        return <Navigate to="/auth/login" replace />;
    }

    // 3. Prevent logged-in users from accessing the login or register pages
    if (
        isAuthenticated &&
        (location.pathname.includes("/login") || location.pathname.includes("/register"))
    ) {
        return user?.role === "admin" 
            ? <Navigate to="/admin/dashboard" replace /> 
            : <Navigate to="/shop/home" replace />;
    }

    // 4. Block regular users from sneaking into the admin panel routes
    if (
        isAuthenticated &&
        user?.role !== "admin" &&
        location.pathname.includes("admin")
    ) {
        return <Navigate to="/unauth-page" replace />;
    }

    // 5. Block admin users from entering the customer shopping pages
    if (
        isAuthenticated &&
        user?.role === "admin" &&
        location.pathname.includes("shop")
    ) {
        return <Navigate to="/admin/dashboard" replace />;
    }

    // 6. Safely render the requested sub-pages if all checks pass
    return <>{children}</>;
}

export default CheckAuth;
