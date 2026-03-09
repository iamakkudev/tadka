import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Search recipes and articles
  return NextResponse.json({ message: "Search endpoint" });
}
