import { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';

// Protects pages that require authentication
export const ProtectedRoute = () => {

    const context = useContext(UserContext);
    if (!context) {
        throw new Error('UserProvider is missing.');
    }

    // Displays the requested page if the user is logged in
    // Otherwise, redirects the user to the login page
    return context.user
        ? <Outlet />
        : <Navigate to="/login" replace />;
};