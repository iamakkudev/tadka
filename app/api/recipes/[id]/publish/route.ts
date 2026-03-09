import { NextRequest, NextResponse } from "next/server";

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Publish recipe
  return NextResponse.json({ message: `Publish recipe ${params.id}` });
}
