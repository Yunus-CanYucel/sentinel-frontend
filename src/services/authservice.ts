import type { AuthUser } from '../types/AuthUser';

//user for testing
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
//login
export const login = async (
    username: string,
    password: string
): Promise<AuthUser> => {
    //checks for invalid login
    if (username !== testUser.email || password !== 'password123') {
        throw new Error('Invalid username or password.');
    }
    //returns if correct
    return testUser;
};
//handles logout
export const logout = async (): Promise<void> => {
    // UserProvider clears the user.
};