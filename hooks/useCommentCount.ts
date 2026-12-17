import { serverUrl } from "@/lib/environment";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export const useCommentCount = (postId: string) => {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ["comment-count", postId],
    queryFn: async () => {
      const res = await fetch(`${serverUrl}/comments/count/${postId}`, {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to fetch comment count");
      const count = await res.json();
      return Number(count) as number;
    },
    staleTime: 60_000,
  });

  const updateCount = (adjustment: number) => {
    queryClient.setQueryData<number>(
      ["comment-count", postId],
      (old) => Math.max(0, (old ?? 0) + adjustment)
    );
  };

  return {
    count: query.data ?? 0,
    isLoading: query.isLoading,
    error: query.error,
    updateCount,
  };
};
