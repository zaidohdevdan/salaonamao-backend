import type { CreateUserDto } from "./user.schemas"
import { User } from '../../generated/prisma';

export interface IUserService {
    create(dto: CreateUserDto): Promise<User>;
}

