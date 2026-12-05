import { NextResponse } from "next/server"

import { sampleMenuItems } from "@/data/menu"

export function GET() {
  return NextResponse.json({ items: sampleMenuItems })
}
