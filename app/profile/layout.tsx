"use client";

import { PropsWithChildren } from "react";
import { RequireAuth } from "@/components/auth/RequireAuth";

const ProfileLayout = ({ children }: PropsWithChildren) => {
  return <RequireAuth>{children}</RequireAuth>;
};

export default ProfileLayout;
