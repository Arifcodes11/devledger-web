import { useQuery } from "@tanstack/react-query";
import { serverUrl } from "@/lib/environment";
import { apiResponseSchema } from "@/lib/extras/schemas/user";

/** Current user's full profile from GET /profile/me. */
export const useCurrentUser = () => {
  return useQuery({
    queryKey: ["current-user"],
    queryFn: async () => {
      const response = await fetch(`${serverUrl}/profile/me`, {
        credentials: "include",
      });
      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Please log in to view your profile"
            : "Failed to load your profile"
        );
      }
      const json = await response.json();
      return apiResponseSchema.parse(json).user;
    },
  });
};
