"use client";

import { RedirectIfAuthenticated } from "@/components/auth/RequireAuth";
import { SignUpCard } from "./components/sign-up-card/SignUpCard";

const SignUpPage = () => {
  return (
    <RedirectIfAuthenticated>
      <div className="flex min-h-svh items-center justify-center px-4">
        <SignUpCard />
      </div>
    </RedirectIfAuthenticated>
  );
};

export default SignUpPage;
