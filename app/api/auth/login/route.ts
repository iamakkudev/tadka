import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Login endpoint
  return NextResponse.json({ message: "Login endpoint" });
}
