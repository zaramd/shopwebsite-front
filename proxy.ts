// proxy.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

//protected path
const protectedPaths = ["/dashboard", "/profile", "/orders"];

//public path
const publicPaths = ["/login", "/register", "/forgot-password","/cart"];

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname, search } = request.nextUrl;

  const isProtectedPath = protectedPaths.some((path) =>
    pathname.startsWith(path),
  );

  // If the path is protected but the token does not exist
  if (isProtectedPath && !token) {
    const url = request.nextUrl.clone();
    url.pathname = "/";
    url.search = "";
    url.searchParams.set("login", "1");
    url.searchParams.set("next", pathname + search);
    return NextResponse.redirect(url);
  }

  // If the user is logged in but tries to access the login page, redirect to dashboard
  // const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));
  // if (isPublicPath && token) {
  //   return NextResponse.redirect(new URL("/dashboard", request.url));
  // }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Do not run proxy on static and api files
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
