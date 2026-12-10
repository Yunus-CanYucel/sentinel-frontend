import { createContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { AuthUser } from '../types/AuthUser';
import * as authService from '../services/authservice';

type UserContextValue = {
    user: AuthUser | null;
    login: (username: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
};

export const UserContext =
    createContext<UserContextValue | null>(null);

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<AuthUser | null>(null);

    const login = async (username: string, password: string) => {
        const userDto = await authService.login(username, password);
        setUser(userDto);
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
    };

    return (
        <UserContext.Provider value={{ user, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};