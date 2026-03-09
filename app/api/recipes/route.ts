import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  // Get all recipes
  return NextResponse.json({ message: "Get recipes endpoint" });
}

export async function POST(request: NextRequest) {
  // Create recipe
  return NextResponse.json({ message: "Create recipe endpoint" });
}
