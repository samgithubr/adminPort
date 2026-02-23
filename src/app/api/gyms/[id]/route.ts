import { NextRequest, NextResponse } from "next/server";


export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const { id } = await params;
    

    const res = await fetch(`http://localhost:5000/gyms/${id}`, {
        headers: { cookie: req.headers.get("cookie") || "" },
    });

    return NextResponse.json(await res.json(), { status: res.status });
}

export async function PUT(
    req: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await req.json();
        const { id } = await params;

        console.log("Postid : - ", id)

        const res = await fetch(`http://localhost:5000/gyms/${id}`, {
            method: "PUT",
            credentials: "include",
            headers: {
                "Content-Type": "application/json",
                cookie: req.headers.get("cookie") || "", // forward JWT cookie
            },
            body: JSON.stringify(body),
        });

        const data = await res.json();

        if (!res.ok) {
            return NextResponse.json(data, { status: res.status });
        }

        return NextResponse.json(data);
    } catch (err) {
        console.error("Update gym error:", err);
        return NextResponse.json({ message: "Server error" }, { status: 500 });
    }
}
