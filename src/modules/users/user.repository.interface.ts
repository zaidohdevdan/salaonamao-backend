import { User, UserRole } from '../../generated/prisma';

export interface IUserRepository {
    findByEmail(email: string): Promise<User | null>;
    create(data: {
        name: string;
        email: string;
        passwordHash: string;
        role: UserRole;
    }): Promise<User>;
}