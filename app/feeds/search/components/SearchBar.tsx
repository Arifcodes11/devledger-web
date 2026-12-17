"use client";

import { Input } from "@/components/ui/input";
import { usePathname, useRouter } from "next/navigation";
import { useDebounce } from "use-debounce";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

export const SearchBar = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [debouncedQuery] = useDebounce(query, 600);
  const [isHovered, setIsHovered] = useState(false);
  // Only navigate in response to typing. Without this guard the effect
  // fires on mount with an empty query and bounces every page (profile,
  // post detail, ...) back to /feeds.
  const hasTyped = useRef(false);

  useEffect(() => {
    if (!hasTyped.current) return;
    const trimmed = debouncedQuery.trim();
    if (trimmed) {
      router.push(`/feeds/search?q=${encodeURIComponent(trimmed)}`);
    } else if (pathname === "/feeds/search") {
      router.push("/feeds");
    }
  }, [debouncedQuery, pathname, router]);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full transition-all duration-300 sm:w-auto"
    >
      <Input
        placeholder="Ask a question or search posts..."
        aria-label="Search posts"
        value={query}
        onChange={(e) => {
          hasTyped.current = true;
          setQuery(e.target.value);
        }}
        className={clsx(
          "w-full border-primary/50 transition-all duration-300",
          isHovered ? "sm:w-96" : "sm:w-64"
        )}
      />
    </div>
  );
};
