"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";


export function ModeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false); // Ensure the theme is mounted to avoid hydration mismatch

  useEffect(() => {
    setMounted(true);
  }, []);
  
  const toggleTheme = () => {
    if (resolvedTheme === "dark") {
      setTheme("light");
    } else {
      setTheme("dark");
    }
  };

  if (!mounted) return null;

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      className="ml-2 flex items-center rounded-md p-2 hover:bg-accent"
      onClick={toggleTheme}
    >

      {resolvedTheme === "dark" ? (
        <Sun className="h-[1.2rem] w-[1.2rem]" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem]" />
      )}
<span className="sr-only">Toggle theme</span> 
    </button>
  );
}
