import { NextResponse } from "next/server";
import { members, lapangan, resepsionis, hargaSewa } from "@/lib/data";

interface BookingRequest {
    nama: string;
    jadwal: string;
}

export async function POST(req: Request) {
    try {
        const body: BookingRequest = await req.json();
        const { nama, jadwal } = body;

        const member = members[nama];

        if (!member) {
            return NextResponse.json(
                { success: false, message: "Member tidak ditemukan" },
                { status: 404 }
            );
        }

        const result = resepsionis.bookingLapangan(
            member,
            lapangan,
            jadwal,
            hargaSewa
        );

        return NextResponse.json(result);

    } catch (error) {
        return NextResponse.json(
            { success: false, message: "Server error" },
            { status: 500 }
        );
    }
}