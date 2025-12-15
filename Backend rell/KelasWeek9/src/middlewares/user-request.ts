import { Request } from "express";
import { User } from "@prisma/client";

export interface UserRequest extends Request { // Untuk request yang sudah terautentikasi
    user?: User; // Menyimpan data user yang sudah terautentikasi
}