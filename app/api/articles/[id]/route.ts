import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Get article by id
  return NextResponse.json({ message: `Get article ${params.id}` });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Delete article
  return NextResponse.json({ message: `Delete article ${params.id}` });
}
