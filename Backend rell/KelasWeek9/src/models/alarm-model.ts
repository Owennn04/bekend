import { Alarm } from "@prisma/client";

export type AlarmResponse = {
    id: number; // Alarm ID
    time: string; // Format: "HH:mm"
    label: string; // Judul alarm
    days: boolean[]; // Array boolean [Minggu, Senin, ..., Sabtu]
    isActive: boolean; // Status alarm
}

export type CreateAlarmRequest = {
    time: string;
    label?: string;
    days: boolean[];
    isActive?: boolean;
}

export type UpdateAlarmRequest = {
    id: number;
    time?: string;
    label?: string;
    days?: boolean[];
    isActive?: boolean;
}

export function toAlarmResponse(alarm: Alarm): AlarmResponse {
    // Parsing JSON dari Prisma ke boolean array
    let daysArray: boolean[] = []; // Untuk menampung hasil parsing
    
    if (Array.isArray(alarm.days)) { // Cek apakah data sudah dalam bentuk array
        daysArray = alarm.days as boolean[]; // Langsung di masukkan ke daysArray
    } else if (typeof alarm.days === 'string') { // Cek apakah data dalam bentuk string (JSON)
        try {
            daysArray = JSON.parse(alarm.days); // Parsing string JSON ke array
        } catch { // Jika parsing gagal
            daysArray = [false, false, false, false, false, false, false]; // Diubah ke default untuk menghindari error
        }
    }

    return { // Return ke format AlarmResponse
        id: alarm.id, 
        time: alarm.time,
        label: alarm.label,
        days: daysArray,
        isActive: alarm.isActive
    }
}