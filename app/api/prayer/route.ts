import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch(
      "https://muslimsalat.com/bandung/daily.json?key=50d87dae50fef9f633ee83530f6d8322",
      {
        next: { revalidate: 86400 }, // cache 1 hari
      }
    );

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch prayer times" },
      { status: 500 }
    );
  }
}
