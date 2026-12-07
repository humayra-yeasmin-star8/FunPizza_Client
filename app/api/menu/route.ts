import { NextResponse } from "next/server"

import { getMenuItems } from "@/lib/server/menu-repository"

// Always query MongoDB at request time — never prerender menu data.
export const dynamic = "force-dynamic"

/**
 * GET /api/menu            -> { success: true, data: MenuItem[] }
 * GET /api/menu?category=pizzas
 * GET /api/menu?bestSeller=true
 *
 * This is the backend the frontend hook talks to. It reads from MongoDB
 * (see lib/server/mongodb.ts + lib/server/menu-repository.ts) and returns
 * the same `{ success, data, message }` shape the external backend uses,
 * so the frontend works unchanged against either one.
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get("category") ?? undefined
    const bestSellerParam = searchParams.get("bestSeller")
    const bestSellerOnly =
      bestSellerParam === "true" || bestSellerParam === "1"

    const data = await getMenuItems({ category, bestSellerOnly })

    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("Failed to load menu from MongoDB:", error)
    return NextResponse.json(
      { success: false, message: "Failed to load menu", data: [] },
      { status: 500 }
    )
  }
}
