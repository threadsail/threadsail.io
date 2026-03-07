import { NextResponse, type NextRequest } from "next/server";

const WWW_HOST = "www.threadsail.io";
const ROOT_HOST = "threadsail.io";

export async function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  // Redirect threadsail.io → www.threadsail.io (same path + query)
  if (host === ROOT_HOST) {
    const url = request.nextUrl.clone();
    url.host = WWW_HOST;
    url.protocol = "https:";
    return NextResponse.redirect(url, 301);
  }
  return NextResponse.next({ request });
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico, images
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
