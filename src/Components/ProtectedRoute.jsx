import { Navigate, useLocation } from "react-router-dom"
import { useAuth } from "../Context/AuthContext"

export const ProtectedRoute = ({ children }) => {
    const { auth } = useAuth();
    const location = useLocation();

    if (!auth.isAuth) {
        return <Navigate to='/login' state={{ from: location.pathname }} replace />
    }
    return children
}
