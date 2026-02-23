import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    // Forward to backend
    const res = await fetch("http://localhost:5000/auth/me", {
      method: "GET",
      credentials: "include",
      headers: {
        cookie: req.headers.get("cookie") || "", // forward cookies
      },
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Fetch user error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
