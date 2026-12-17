import type { AuthUser } from '../types/AuthUser';
import { API_BASE, USE_MOCK_AUTH} from './apiservice';
// User for testing without backend
const testUser: AuthUser = {
    id: 1,
    firstName: 'test',
    lastName: 'testerson',
    email: 'test@testersson.com',
    organization: {
        id: 1,
        name: 'test organization'
    },
    role: 'TESTER'
};
// Get security token from backend
const getSecToken = async () => {
    const response = await fetch(`${API_BASE}/api/csrf`, {
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Could not get Security token");
    }

    return response.json();
};
export const login = async (
    username: string,
    password: string
): Promise<AuthUser> => {

    //test login using frontend
    if (USE_MOCK_AUTH) {
        if (username !== testUser.email || password !== 'password123') {
            throw new Error('Invalid username or password.');
        }

        return testUser;
    }

    //backend login
    const securitytoken = await getSecToken();

    const response = await fetch(`${API_BASE}/login`, {
        method: "POST",
        credentials: "include",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            [securitytoken.headerName]: securitytoken.token
        },
        body: new URLSearchParams({
            username: username,
            password: password
        })
    });

    if (!response.ok) {
        throw new Error("Invalid username or password.");
    }

    const userResponse = await fetch(`${API_BASE}/me`, {
        credentials: "include"
    });

    if (!userResponse.ok) {
        throw new Error("Could not get user information");
    }

    return userResponse.json();
};
//handles logout
export const logout = async (): Promise<void> => {

    if (USE_MOCK_AUTH) {
        return;
    }

    const sec = await getSecToken();

    const response = await fetch(`${API_BASE}/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
            [sec.headerName]: sec.token
        }
    });

    if (!response.ok) {
        throw new Error("Logout failed");
    }
};