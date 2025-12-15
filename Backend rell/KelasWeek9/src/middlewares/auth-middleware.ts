import { Response, NextFunction } from "express";
import { prismaClient } from "../utils/prisma";
import { UserRequest } from "../middlewares/user-request";

export const authMiddleware = async (req: UserRequest, res: Response, next: NextFunction) => {
    const token = req.get('Authorization'); // Ambil token dari header Authorization

    if (!token) { // Jika belum ada token 
        res.status(401).json({ errors: "Unauthorized" }); // Error 401, artinya belum login / belum otentikasi
    } else {
        const user = await prismaClient.user.findFirst({ // Cari user dengan token yang diberikan
            where: { token: token } // Cocokkan token
        }); 

        if (!user) { // Jika user tidak ditemukan
            res.status(401).json({ errors: "Unauthorized" }); // Error 401, artinya belum login / belum otentikasi
        } else { 
            req.user = user; // Simpan user ke request
            next(); // Lanjut ke proses berikutnya
        }
    }
}