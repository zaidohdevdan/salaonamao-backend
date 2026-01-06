// src/modules/users/user.routes.ts
import { Router } from 'express';
import { validateRequest } from '../../middlewares/zod-validator';
import { CreateUserDto } from './user.schemas';
import { UserRepository } from './user.repository';
import { UserService } from './user.service';
import { UserController } from './user.controller';

const userRouter = Router();

const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

userRouter.post(
    '/',
    validateRequest({ body: CreateUserDto }),
    userController.createUser,
);

export { userRouter };
