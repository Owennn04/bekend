import { Response, NextFunction } from "express";
import { AlarmService } from "../services/alarm-service";
import { UserRequest } from "../middlewares/user-request";

export class AlarmController {
    static async create(req: UserRequest, res: Response, next: NextFunction) {
        try { // Jika Berhasil
            const result = await AlarmService.create(req.user!, req.body); // Menunggu hasil dari service
            res.status(200).json({ data: result }); // Respon dengan data hasil 
        } catch (e) { next(e); } // Jika error, lempar ke middleware error
    }

    static async list(req: UserRequest, res: Response, next: NextFunction) {
        try { // Jika Berhasil untuk mendapatkan list alarm
            const result = await AlarmService.list(req.user!); // Menunggu hasil dari service
            res.status(200).json({ data: result }); // Respon dengan data hasil
        } catch (e) { next(e); } // Jika error, lempar ke middleware error
    }

    static async toggle(req: UserRequest, res: Response, next: NextFunction) {
        try {
            const alarmId = parseInt(req.params.id); // Ambil ID dari parameter lalu di parse ke integer
            const result = await AlarmService.toggle(req.user!, { id: alarmId, ...req.body }); // Panggil service toggle
            res.status(200).json({ data: result });
        } catch (e) { next(e); }
    }

    static async remove(req: UserRequest, res: Response, next: NextFunction) {
        try {
            const alarmId = parseInt(req.params.id); // Ambil ID dari parameter lalu di parse ke integer
            await AlarmService.remove(req.user!, alarmId); // Panggil service remove
            res.status(200).json({ data: "OK" }); // Respon OK jika berhasil
        } catch (e) { next(e); } 
    }
}