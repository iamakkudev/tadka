import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Publish article
  return NextResponse.json({ message: `Publish article ${params.id}` });
}
