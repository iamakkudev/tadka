import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Get recipe by id
  return NextResponse.json({ message: `Get recipe ${params.id}` });
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Delete recipe
  return NextResponse.json({ message: `Delete recipe ${params.id}` });
}
