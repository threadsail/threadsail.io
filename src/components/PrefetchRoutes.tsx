"use client";

import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const ROUTES_TO_PREFETCH = [
  "/apps/iep-mobile",
  "/apps/aegis",
  "/apps/harbor",
  "/info/about",
  "/info/contact",
  "/info/support",
];

/**
 * Prefetches key routes when the user is on the home page, so navigations feel instant.
 * Runs after the page is interactive (requestIdleCallback) to prioritize main page load.
 */
export default function PrefetchRoutes() {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (pathname !== "/") return;

    const prefetch = () => {
      ROUTES_TO_PREFETCH.forEach((route) => router.prefetch(route));
    };

    const id =
      typeof requestIdleCallback !== "undefined"
        ? requestIdleCallback(prefetch, { timeout: 2000 })
        : setTimeout(prefetch, 500);

    return () => {
      if (typeof requestIdleCallback !== "undefined") {
        cancelIdleCallback(id as number);
      } else {
        clearTimeout(id as ReturnType<typeof setTimeout>);
      }
    };
  }, [pathname, router]);

  return null;
}
