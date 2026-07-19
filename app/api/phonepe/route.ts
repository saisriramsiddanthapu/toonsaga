import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    message: "PhonePe API Coming Soon",
  });
}