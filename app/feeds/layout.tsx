"use client";

import { PropsWithChildren } from "react";
import { RequireAuth } from "@/components/auth/RequireAuth";

const FeedLayout = ({ children }: PropsWithChildren) => {
  return <RequireAuth>{children}</RequireAuth>;
};

export default FeedLayout;
