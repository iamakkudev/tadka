import { NextRequest, NextResponse } from "next/server";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  // Delete comment
  return NextResponse.json({ message: `Delete comment ${params.id}` });
}
