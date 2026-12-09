import { useContext, useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from '../contexts/UserContext';
import '../styles/loginpage.css';
export const LoginPage = () => {
    const context = useContext(UserContext);
    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    if (!context) {
        throw new Error('UserProvider is missing.');
    }

    const { login } = context;

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError('');

        try {
            await login(username, password);
            navigate('/profile', { replace: true });
        } catch (reason) {
            setError(
                reason instanceof Error
                    ? reason.message
                    : 'Login failed.'
            );
        }
    };

    return (
<form className="login-form" onSubmit={handleSubmit}>
    <h1>Sentinel</h1>
    <h2>Login</h2>
            <label htmlFor="username">Username</label>

            <input
                id="username"
                value={username}
                required
                onChange={(event) => setUsername(event.target.value)}
            />

            <label htmlFor="password">Password</label>

            <input
                id="password"
                type="password"
                value={password}
                required
                onChange={(event) => setPassword(event.target.value)}
            />

            {error && <p role="alert">{error}</p>}

            <button type="submit">Login</button>
        </form>
    );
};