import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Logout endpoint
  return NextResponse.json({ message: "Logout endpoint" });
}
