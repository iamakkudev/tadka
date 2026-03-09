import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Get current user endpoint
  return NextResponse.json({ message: "Current user endpoint" });
}
