import { useContext } from 'react';
import { UserContext } from '../contexts/UserContext';
import '../styles/Profile.css';

// Displays the logged-in user's profile
export const Profile = () => {

    const context = useContext(UserContext);

    if (!context) {
        throw new Error('UserProvider is missing.');
    }

    const { user, logout } = context;

    if (!user) {
        return <p>No user is logged in.</p>;
    }

    return (
        <div className="profile">

            {/* Displays the user's full name */}
            <h3>{user.firstName} {user.lastName}</h3>

            {/* Displays the user's organization and role */}
            <p>{user.organization.name}</p>
            <p>{user.role}</p>

            {/* Logs out the current user */}
            <button onClick={logout}>Logout</button>

        </div>
    );
};