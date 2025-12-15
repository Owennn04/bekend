import { prismaClient } from "../utils/prisma";
import { Validation } from "../validations/validation";
import { AlarmValidation } from "../validations/alarm-validation";
import { User } from "@prisma/client";
import { ResponseError } from "../error/response-error";

export class AlarmService {
    static async create(user: User, request: any) { // Membuat alarm baru
        const req = Validation.validate(AlarmValidation.CREATE, request); // Validasi request menggunakan AlarmValidation

        return await prismaClient.alarm.create({ // prismaClient untuk berinteraksi dengan database, disini create jadi prismaClient menggunakan query INSERT
            data: { 
                time: req.time, // menerima data dari request yang sudah divalidasi
                label: req.label ?? "Alarm", // jika label tidak ada, maka defaultnya "Alarm"
                days: req.days, // hari-hari alarm aktif
                isActive: req.isActive ?? true, // jika isActive tidak ada, maka defaultnya true
                userId: user.id // mengaitkan alarm dengan user yang membuatnya
            }
        });
    }

    static async list(user: User) { // Mendapatkan list alarm milik user
        return await prismaClient.alarm.findMany({ // Mendapatkan list alarm milik user, SQL SELECT
            where: { userId: user.id }, // Hanya alarm yang dimiliki user tersebut
            orderBy: { id: 'asc' } // Mengurutkan berdasarkan ID secara ascending (dari kecil ke besar)
        });
    }

    static async toggle(user: User, request: any) { // Mengubah status aktif/non-aktif alarm
        const req = Validation.validate(AlarmValidation.UPDATE, request); // Validasi request menggunakan AlarmValidation

        const alarm = await prismaClient.alarm.findFirst({ // Cari alarm berdasarkan ID dan userId untuk memastikan alarm tersebut milik user, SQL SELECT
            where: { id: req.id, userId: user.id } // Filter berdasarkan ID alarm dan userId
        });

        if (!alarm) throw new ResponseError(404, "Alarm not found"); // Jika alarm tidak ditemukan, lempar error 404

        return await prismaClient.alarm.update({ // Update status isActive alarm, SQL UPDATE
            where: { id: req.id }, // Filter berdasarkan ID alarm
            data: { isActive: req.isActive } // Ubah isActive sesuai request
        });
    }

    static async remove(user: User, alarmId: number) { // Menghapus alarm berdasarkan ID
        const alarm = await prismaClient.alarm.findFirst({ // Cari alarm berdasarkan ID dan userId untuk memastikan alarm tersebut milik user, SQL SELECT
            where: { id: alarmId, userId: user.id } // Filter berdasarkan ID alarm dan userId
        });

        if (!alarm) throw new ResponseError(404, "Alarm not found"); // Jika alarm tidak ditemukan, lempar error 404

        return await prismaClient.alarm.delete({ // Hapus alarm dari database, SQL DELETE
            where: { id: alarmId } // Filter berdasarkan ID alarm
        });
    }
}