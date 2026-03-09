import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  // Signup endpoint
  return NextResponse.json({ message: "Signup endpoint" });
}
