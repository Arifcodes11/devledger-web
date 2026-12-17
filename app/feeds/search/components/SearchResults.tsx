"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Heart, MessageSquare, Sparkles } from "lucide-react";
import { serverUrl } from "@/lib/environment";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type SearchPost = {
  id: string;
  title: string;
  text: string;
  createdAt: string;
  author: { id: string; name: string | null; image?: string | null } | null;
  likeCount?: number;
  commentCount?: number;
  relevance?: number;
};

type AiSearchResponse = {
  success: boolean;
  query: string;
  answer: string;
  answerSource: "gemini" | "extractive";
  data: SearchPost[];
  meta: { count: number; corpusSize: number };
};

const EXAMPLE_QUERIES = [
  "posts about scaling databases",
  "what are people saying about AI agents?",
  "how do cross-site cookies break login?",
  "running a side project on free tiers",
];

const PostResult = ({ post, showRelevance }: { post: SearchPost; showRelevance: boolean }) => (
  <Card className="hover:bg-accent/40">
    <CardHeader className="pb-2">
      <div className="flex items-start justify-between gap-3">
        <CardTitle className="text-lg">
          <Link href={`/posts/${post.id}`} className="hover:underline hover:underline-offset-4">
            {post.title}
          </Link>
        </CardTitle>
        {showRelevance && typeof post.relevance === "number" && (
          <span className="shrink-0 rounded-full border px-2 py-0.5 text-xs font-medium text-muted-foreground">
            {Math.round(post.relevance * 100)}% match
          </span>
        )}
      </div>
    </CardHeader>
    <CardContent>
      <p className="line-clamp-3 text-sm text-muted-foreground">{post.text}</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
        <span>
          by{" "}
          {post.author ? (
            <Link href={`/users-profile/${post.author.id}`} className="hover:underline">
              {post.author.name ?? "Anonymous"}
            </Link>
          ) : (
            "Anonymous"
          )}{" "}
          ·{" "}
          {new Date(post.createdAt).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </span>
        {typeof post.likeCount === "number" && (
          <span className="flex items-center gap-1">
            <Heart className="h-3.5 w-3.5" /> {post.likeCount}
          </span>
        )}
        {typeof post.commentCount === "number" && (
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" /> {post.commentCount}
          </span>
        )}
      </div>
    </CardContent>
  </Card>
);

export default function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const router = useRouter();
  const [mode, setMode] = useState<"ai" | "keyword">("ai");

  const aiQuery = useQuery<AiSearchResponse>({
    queryKey: ["ai-search", query],
    queryFn: async () => {
      const res = await fetch(`${serverUrl}/feeds/ai-search`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, limit: 10 }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.message || "AI search failed. Please try again.");
      }
      return res.json();
    },
    enabled: !!query && mode === "ai",
    retry: 1,
  });

  const keywordQuery = useQuery<{ data: SearchPost[] }>({
    queryKey: ["keyword-search", query],
    queryFn: async () => {
      const res = await fetch(
        `${serverUrl}/feeds/search?q=${encodeURIComponent(query)}`,
        { method: "GET", credentials: "include" }
      );
      if (!res.ok) throw new Error("Keyword search failed. Please try again.");
      return res.json();
    },
    enabled: !!query && mode === "keyword",
    retry: 1,
  });

  const active = mode === "ai" ? aiQuery : keywordQuery;
  const posts: SearchPost[] =
    mode === "ai" ? aiQuery.data?.data ?? [] : keywordQuery.data?.data ?? [];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant={mode === "ai" ? "default" : "outline"}
          onClick={() => setMode("ai")}
        >
          <Sparkles className="mr-1 h-4 w-4" /> AI search
        </Button>
        <Button
          size="sm"
          variant={mode === "keyword" ? "default" : "outline"}
          onClick={() => setMode("keyword")}
        >
          Keyword search
        </Button>
        <span className="text-xs text-muted-foreground">
          {mode === "ai"
            ? "Ask in plain English — posts and comments are ranked by relevance."
            : "Exact keyword matching over titles and bodies."}
        </span>
      </div>

      {!query && (
        <div className="flex flex-col gap-3">
          <p className="text-muted-foreground">
            Type a question in the search bar, or try an example:
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_QUERIES.map((example) => (
              <Button
                key={example}
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() =>
                  router.push(`/feeds/search?q=${encodeURIComponent(example)}`)
                }
              >
                {example}
              </Button>
            ))}
          </div>
        </div>
      )}

      {query && active.isLoading && (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-muted-foreground">
            {mode === "ai"
              ? "Reading the community's posts to answer your question..."
              : "Searching..."}
          </p>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-lg border p-4">
              <Skeleton className="mb-2 h-5 w-3/4" />
              <Skeleton className="mb-1 h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ))}
        </div>
      )}

      {query && active.isError && (
        <Card>
          <CardContent className="flex flex-col items-center gap-3 py-8 text-center">
            <p className="text-destructive">{active.error.message}</p>
            <Button variant="outline" onClick={() => active.refetch()}>
              Try again
            </Button>
          </CardContent>
        </Card>
      )}

      {query && mode === "ai" && aiQuery.data && (
        <Card className="border-blue-200 bg-blue-50/60 dark:border-blue-900 dark:bg-blue-950/30">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <Sparkles className="h-4 w-4" /> Answer
              <span className="text-xs font-normal text-muted-foreground">
                {aiQuery.data.answerSource === "gemini"
                  ? "summarised by Gemini from the posts below"
                  : "summarised from the posts below"}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm whitespace-pre-line">{aiQuery.data.answer}</p>
          </CardContent>
        </Card>
      )}

      {query && !active.isLoading && !active.isError && posts.length === 0 && (
        <div className="flex flex-col gap-3">
          <p className="text-muted-foreground">
            No posts matched &ldquo;{query}&rdquo;. Try different words, or
            start the discussion yourself from the feed.
          </p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLE_QUERIES.map((example) => (
              <Button
                key={example}
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() =>
                  router.push(`/feeds/search?q=${encodeURIComponent(example)}`)
                }
              >
                {example}
              </Button>
            ))}
          </div>
        </div>
      )}

      {posts.map((post) => (
        <PostResult key={post.id} post={post} showRelevance={mode === "ai"} />
      ))}
    </div>
  );
}
