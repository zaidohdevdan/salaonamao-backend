import { prisma } from '../../config/prisma';
import type { User, UserRole, } from '../../generated/prisma';
import { IUserRepository } from './user.repository.interface';
import { CreateUserDto } from './user.schemas';

export class UserRepository implements IUserRepository {
    findByEmail(email: string): Promise<User | null> {
        return prisma.user.findUnique({
            where: { email },
        });
    }

    create(data: {
        name: string;
        email: string;
        passwordHash: string;
        role: UserRole;
    }): Promise<User> {
        return prisma.user.create({ data });
    }
}
