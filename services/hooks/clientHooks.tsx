"client-only";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function useQueryUpdate() {
  const router = useRouter();
  const pathName = usePathname();
  const searchParams = useSearchParams();

  return useCallback(
    (updates: Record<string, string | number | null>, scroll = false) => {
      const params = new URLSearchParams(searchParams.toString());
      Object.entries(updates).forEach(([key, value]) => {
        if (value == null || value === "") params.delete(key);
        else params.set(key, String(value));
      });
      router.push(`${pathName}/?${params.toString()}`, { scroll: false });
    },
    [router, pathName, searchParams],
  );
}

export function useFrontQueryUpdate() {
  return (updates: Record<string, string | number | null>, scroll = false) => {
    const params = new URLSearchParams(window.location.search);
    Object.entries(updates).forEach(([key, value]) => {
      if (value == null || value === "") params.delete(key);
      else params.set(key, String(value));
    });
    window.history.replaceState(null, "", `?${params}`);
  };
}
