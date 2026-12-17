"use client";

import { RedirectIfAuthenticated } from "@/components/auth/RequireAuth";
import { LogInCard } from "./components/LogInCard";

const LogInPage = () => {
  return (
    <RedirectIfAuthenticated>
      <div className="flex min-h-svh items-center justify-center px-4">
        <LogInCard />
      </div>
    </RedirectIfAuthenticated>
  );
};

export default LogInPage;
