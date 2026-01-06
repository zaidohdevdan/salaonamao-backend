import { PrismaClient } from "../generated/prisma";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});

// Adapter para Prisma 7
const adapter = new PrismaPg(pool);

const globalForPrisma = globalThis as unknown as {
    prisma?: PrismaClient;
};

const prismaClientSingleton = () =>
    new PrismaClient({
        adapter,
        // opcional: log: ["query", "error"],
    });

export const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = prisma;
}
