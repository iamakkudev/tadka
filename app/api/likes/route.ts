import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Add or remove like
  return NextResponse.json({ message: "Like endpoint" });
}
