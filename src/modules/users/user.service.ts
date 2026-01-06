import type { CreateUserDto } from "./user.schemas";
import { prisma } from '../../config/prisma';
import type { UserRole, } from '../../generated/prisma';
import { UserRepository } from './user.repository';
import { IUserService } from "./user.service.interface";

export class UserService implements IUserService {
    constructor(private readonly userRepository: UserRepository) { }

    async create(dto: CreateUserDto) {
        const existingUser = await this.userRepository.findByEmail(dto.email);

        if (existingUser) {
            throw new Error('User with this email already exists');
        }

        const passwordHash = `hash:${dto.passwordHash}`; // Aqui você pode adicionar a lógica de hash de senha

        const user = await this.userRepository.create({
            name: dto.name,
            email: dto.email,
            passwordHash,
            role: dto.role as UserRole,
        });
        return user;
    }
}