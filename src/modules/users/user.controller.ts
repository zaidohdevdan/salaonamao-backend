import { Request, Response } from 'express';
import type { UserRole, } from '../../generated/prisma';
import type { CreateUserDto } from "./user.schemas";
import { IUserService } from './user.service.interface';

export class UserController {
    constructor(private readonly userService: IUserService) { }

    createUser = async (req: Request, res: Response) => {

        try {
            const user = await this.userService.create(req.body);
            return res.status(201).json(user);

        } catch (error: any) {
            if (error.message === 'User with this email already exists') {
                return res.status(409).json({ message: error.message });
            }
            return res.status(500).json({ message: 'Internal server error' });
        }
    }

}