"use client";

import { PropsWithChildren } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TanstackQueryClientProvider } from "@/components/providers/tanstack-query-client-provider";
import { Toaster } from "@/components/ui/sonner";
import NavigationBar from "@/components/ui/NavigationBar";

export const AppShell = ({ children }: PropsWithChildren) => {
  const pathname = usePathname();
  const isAuthPage =
    pathname.startsWith("/log-in") || pathname.startsWith("/sign-up");

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <TanstackQueryClientProvider>
        <main className="min-h-screen">
          {!isAuthPage && <NavigationBar />}
          <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
        <Toaster />
      </TanstackQueryClientProvider>
    </ThemeProvider>
  );
};
