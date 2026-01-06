import { z } from 'zod';

export const CreateUserDto = z.object({
    name: z.string().min(1),
    email: z.email(),
    passwordHash: z.string().min(6),
    role: z.enum(['USER', 'GESTION', 'ADMIN', 'BARBER', 'CLIENT']).default('USER'),
});

export type CreateUserDto = z.infer<typeof CreateUserDto>;
