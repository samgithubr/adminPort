import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const res = await fetch("http://localhost:5000/gyms", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        cookie: req.headers.get("cookie") || "", // send JWT cookie
      },
      body: JSON.stringify(body),
    });

    const data = await res.json();

    if (!res.ok) {
      return NextResponse.json(data, { status: res.status });
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("Create gym error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
