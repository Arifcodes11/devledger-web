import { createAuthClient } from "better-auth/react";
import { serverUrl } from "@/lib/environment";

/**
 * BetterAuth client. The session cookie lives on the API domain
 * (*.onrender.com), not the frontend domain, so every request must send
 * credentials cross-site and route guards must check the session
 * client-side (useSession) rather than in Next.js middleware.
 */
export const betterAuthClient = createAuthClient({
  baseURL: serverUrl,
  basePath: "/authentication",
  fetchOptions: {
    credentials: "include",
  },
});
