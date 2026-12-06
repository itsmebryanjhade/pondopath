import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/proxy";

export function proxy(request: NextRequest) {
  return updateSession(request);
}

// Public pages never read the session: skipping the proxy keeps them cacheable and avoids its cold start.
export const config = {
  matcher: ["/((?!$|privacy$|terms$|offline$|robots\\.txt$|sitemap\\.xml$|_next/static|_next/image|favicon.ico|sw.js|manifest.webmanifest|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
