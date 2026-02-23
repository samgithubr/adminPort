import { NextRequest, NextResponse } from "next/server";

const BACKEND = "http://localhost:5000"; // your NestJS backend

export async function GET(req: NextRequest) {
    try {
        // Grab cookies from the incoming request
        const cookie = req.headers.get("cookie") || "";

        // Forward the cookies to backend
        const res = await fetch(`${BACKEND}/plans/with-count`, {
            method: "GET",
            headers: {
                cookie, // very important for JWT auth
            },
            credentials: "include", // optional here, cookies already forwarded
        });

        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json({ message: data.message || "Unauthorized" }, { status: res.status });
        }

        return NextResponse.json(data);
    } catch (err) {
        console.error("Error fetching plans:", err);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}
