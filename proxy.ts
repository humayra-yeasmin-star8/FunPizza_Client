import { NextResponse, type NextRequest } from "next/server"
import { getSessionCookie } from "better-auth/cookies"

/**
 * Sends signed-out visitors to sign in, then back to the page they wanted.
 * This only looks for a session cookie. The pages and the server do the real
 * checks.
 */
export function proxy(request: NextRequest) {
  if (getSessionCookie(request)) return NextResponse.next()

  const signIn = new URL("/sign-in", request.url)
  signIn.searchParams.set("redirect", request.nextUrl.pathname)
  return NextResponse.redirect(signIn)
}

export const config = {
  matcher: ["/dashboard/:path*", "/menu/:id", "/profile", "/payment/:path*"],
}
