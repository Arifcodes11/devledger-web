"use client";

import { PropsWithChildren, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { betterAuthClient } from "@/lib/integrations/better-auth";
import { Spinner } from "@/components/ui/spinner";

/**
 * Client-side route guard.
 *
 * The BetterAuth session cookie is set on the API domain
 * (*.onrender.com), so Next.js middleware / server components on the
 * frontend domain (*.vercel.app) can never see it. Guards therefore run
 * in the browser via useSession: pending -> loading, no session ->
 * /log-in, session -> render children.
 */
export const SessionLoading = () => {
  const [slow, setSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-3 text-center">
      <Spinner className="h-8 w-8" />
      <p className="text-sm text-muted-foreground">
        {slow
          ? "Waking up the free server — the first load can take up to a minute."
          : "Checking your session..."}
      </p>
    </div>
  );
};

export const RequireAuth = ({ children }: PropsWithChildren) => {
  const router = useRouter();
  const { data: session, isPending } = betterAuthClient.useSession();

  useEffect(() => {
    if (!isPending && !session?.user) {
      router.replace("/log-in");
    }
  }, [isPending, session, router]);

  if (isPending || !session?.user) {
    return <SessionLoading />;
  }

  return <>{children}</>;
};

/** For log-in / sign-up pages: already signed in -> /feeds. */
export const RedirectIfAuthenticated = ({ children }: PropsWithChildren) => {
  const router = useRouter();
  const { data: session, isPending } = betterAuthClient.useSession();

  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace("/feeds");
    }
  }, [isPending, session, router]);

  if (isPending || session?.user) {
    return <SessionLoading />;
  }

  return <>{children}</>;
};
