import { NextResponse } from "next/server";

const BASE_URL = "https://course.summitglobal.id/products";

export async function GET() {
  try {
    const res = await fetch(BASE_URL, { cache: "no-store" });

    if (!res.ok) return NextResponse.json([], { status: 200 });

    const json = await res.json();
    const data = json?.body?.data;

    return NextResponse.json(Array.isArray(data) ? data : []);
  } catch {
    return NextResponse.json([], { status: 200 });
  }
}

export async function POST(req) {
  try {
    const { body } = await req.json();

    const summitRes = await fetch(BASE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        body: {
          data: body, 
        },
      }),
    });

    const json = await summitRes.json();
    return NextResponse.json(json?.body?.data ?? {});
  } catch {
    return NextResponse.json({ error: "POST failed" }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) return NextResponse.json({ error: "Missing ID" }, { status: 400 });

    const { body } = await req.json();

    const summitRes = await fetch(`${BASE_URL}?id=${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        body: {
          data: body, 
        },
      }),
    });

    const json = await summitRes.json();
    return NextResponse.json(json?.body?.data ?? {});
  } catch {
    return NextResponse.json({ error: "PUT failed" }, { status: 500 });
  }
}
