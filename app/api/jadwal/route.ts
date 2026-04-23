import { NextResponse } from "next/server";
import { lapangan } from "@/lib/data";

export async function GET() {
    return NextResponse.json({
        jadwal: lapangan.getJadwal()
    });
}