import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Get all articles
  return NextResponse.json({ message: "Get articles endpoint" });
}

export async function POST(request: NextRequest) {
  // Create article
  return NextResponse.json({ message: "Create article endpoint" });
}
