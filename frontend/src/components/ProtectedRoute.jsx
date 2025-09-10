import { Navigate, Outlet } from "react-router-dom";
import Home from "../pages/home/Home"

const ProtectedRoute = () => {
    const isAuthenticated = localStorage.getItem('token');

    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return (
        <>
            <Outlet />
        </>
    );
}

export default ProtectedRoute;