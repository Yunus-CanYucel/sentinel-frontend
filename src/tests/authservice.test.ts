import { describe, it, expect } from 'vitest';
import { login } from '../services/authservice';

// Tests the authentication service
describe('AuthService', () => {

    // Tests if a user can log in with correct credentials
    it('should login with correct credentials', async () => {
        const user = await login('test@testersson.com', 'password123');

        // Checks if the correct user is returned
        expect(user.firstName).toBe('test');
    });

    // Tests if incorrect credentials are rejected
    it('should reject incorrect credentials', async () => {
        await expect(login('wrong', 'wrong')).rejects.toThrow();
    });
});