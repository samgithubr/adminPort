import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const res = await fetch(
      "http://localhost:5000/member/createMember",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const text = await res.text(); // safer
    console.log("Backend response:", text);

    if (!res.ok) {
      return NextResponse.json(
        { message: text },
        { status: res.status }
      );
    }

    return NextResponse.json(JSON.parse(text));
  } catch (error) {
    console.error("API error:", error);

    return NextResponse.json(
      { message: "Server error" },
      { status: 500 }
    );
  }
}

