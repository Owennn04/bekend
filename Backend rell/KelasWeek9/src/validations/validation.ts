import { ZodType } from "zod";

// Bisa digunakan untuk semua validasi data dengan schema Zod
export class Validation {
    static validate<T>(schema: ZodType<T>, data: any): T { // User input masuk ke data:any, di validasi dengan schema:ZodType<T>, mengembalikan T
        return schema.parse(data) as T; // Return hasil parsing (validasi) data sesuai schema
    }
}