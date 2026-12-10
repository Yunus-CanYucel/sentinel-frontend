import { Navigate, Route, Routes } from 'react-router-dom';
import { LoginPage } from './pages/loginpage';
import { Profile } from './components/Profile';
import { ProtectedRoute } from './components/Protectedroute';

// Defines the available routes in the application
const App = () => (
    <Routes>

        {/* Redirects the home page to the login page */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Displays the login page */}
        <Route path="/login" element={<LoginPage />} />

        {/* Routes that require the user to be logged in */}
        <Route element={<ProtectedRoute />}>

            {/* Displays the user's profile */}
            <Route path="/profile" element={<Profile />} />

        </Route>
    </Routes>
);

export default App;