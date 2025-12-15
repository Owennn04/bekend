import { PrismaClient } from "@prisma/client";

export const prismaClient = new PrismaClient({
    log: ['query', 'info', 'warn', 'error'] // Query itu perintah SQL yang dijalankan, info itu informasi umum, warn itu peringatan, error itu kesalahan
});
