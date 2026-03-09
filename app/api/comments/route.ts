import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Get all comments
  return NextResponse.json({ message: "Get comments endpoint" });
}

export async function POST(request: NextRequest) {
  // Create comment
  return NextResponse.json({ message: "Create comment endpoint" });
}
