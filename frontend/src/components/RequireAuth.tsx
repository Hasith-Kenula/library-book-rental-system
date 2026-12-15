
import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuth from "../context/AuthContext/useAuth";

const RequireAuth = () => {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    // Wait until authentication check is completed
    if (isLoading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-primary-light border-t-primary" />
            </div>
        );
    }

    // Redirect unauthenticated users to login
    if (!isAuthenticated) {
        return (
            <Navigate
                to="/login"
                state={{ from: location }}
                replace
            />
        );
    }

    // Allow authenticated users to access the protected page
    return <Outlet />;
};

export default RequireAuth;
