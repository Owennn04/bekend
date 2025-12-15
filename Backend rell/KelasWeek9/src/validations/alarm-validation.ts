import { z } from "zod";

export class AlarmValidation {
    static readonly CREATE = z.object({
        time: z.string().min(1), // Format "HH:MM" dan tidak boleh kosong
        label: z.string().max(100).optional(), // Judul alarm, maksimal 100 karakter
        days: z.array(z.boolean()), // [true, false, ...]
        isActive: z.boolean().optional() // Status optional, kalau tidak diisi default true
    });

    static readonly UPDATE = z.object({ // Validasi untuk update alarm
        id: z.number().positive(), // ID alarm yang akan di update, harus positif
        isActive: z.boolean() // Status aktif/non-aktif alarm
    });
}