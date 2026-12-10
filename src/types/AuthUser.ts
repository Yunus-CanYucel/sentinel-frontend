//available roles
export type RoleName = 'CUSTOMER' | 'HANDLER' | 'TESTER';

//information about user
export type AuthUser = {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    organization: {
        id: number;
        name: string;
    };
    role: RoleName;
};