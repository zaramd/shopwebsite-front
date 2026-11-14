"use client";

import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

export function useQueryUpdate() {
  const router = useRouter();
  const pathName = usePathname();
  const searchParams = useSearchParams();

  return (updates: Record<string, string | number | null>, scroll = false) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value == null || value == "") params.delete(key);
      else params.set(key, String(value));
    });
    router.push(`${pathName}/?${params.toString()}`, { scroll: false });
  };
}
