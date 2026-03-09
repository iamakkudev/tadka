import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Upload file
  return NextResponse.json({ message: "Upload endpoint" });
}
