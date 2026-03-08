import { NextResponse } from "next/server";

export async function GET() {
    return NextResponse.json({ message: "Blocked dates API - GET" });
}

export async function POST() {
    return NextResponse.json({ message: "Blocked dates API - POST" });
}
