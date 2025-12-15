import { Response, Request, NextFunction } from "express";
import { ZodError } from "zod";
import { ResponseError } from "../error/response-error";

export const errorMiddleware = async (error: Error, req: Request, res: Response, next: NextFunction) => { // Middleware untuk menangani error
    if (error instanceof ZodError) { // Jika error dari validasi input
        res.status(400).json({ // 400 : Bad Request
            errors: `Validation Error: ${JSON.stringify(error.flatten())}` // Kirim detail error validation
        });
    } else if (error instanceof ResponseError) { // Jika error dari ResponseError (custom error), misal 401, 404, dll
        res.status(error.status).json({ // Gunakan status dari error
            errors: error.message
        });
    } else {
        res.status(500).json({ // 500 : Internal Server Error
            errors: error.message || "Internal Server Error"
        });
    }
}