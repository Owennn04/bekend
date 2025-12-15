export class ResponseError extends Error { // Untuk custom error dengan status dan message
    constructor(public status: number, public message: string) { // Pakai contructor untuk inisialisasi status dan message
        super(message); // Panggil constructor kelas induk (Error) dengan message
    }
}