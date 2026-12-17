"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { feedSchema } from "@/lib/extras/schemas/post";
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import CommentCount from "./components/comment-post/CommentCount";
import { serverUrl } from "@/lib/environment";
import LikeButton from "./components/like-post/LikeButton";
import DeleteButton from "./components/delete-post/DeletePostButton";
import CreatePost from "./components/create-post/CreatePost";
import { Skeleton } from "@/components/ui/skeleton";

const FeedPage = () => {
  const [page, setPage] = useState(1);
  const [slowLoad, setSlowLoad] = useState(false);
  const limit = 10;

  const { data, error, isPending, refetch, isFetching } = useQuery({
    queryKey: ["feeds", page],
    queryFn: async () => {
      const response = await fetch(
        `${serverUrl}/feeds?page=${page}&limit=${limit}`,
        { method: "GET", credentials: "include" }
      );
      if (!response.ok) {
        throw new Error(
          response.status === 401
            ? "Your session has expired. Please log in again."
            : "Failed to load the feed. The free server may still be waking up."
        );
      }
      return feedSchema.parse(await response.json());
    },
    placeholderData: keepPreviousData,
    // Render free tier cold-starts can take ~a minute: retry a couple of
    // times with backoff instead of failing on the first attempt.
    retry: 2,
    retryDelay: (attempt) => Math.min(2000 * 2 ** attempt, 8000),
  });

  useEffect(() => {
    if (!isPending) return;
    const timer = setTimeout(() => setSlowLoad(true), 4000);
    return () => clearTimeout(timer);
  }, [isPending]);

  if (error) {
    return (
      <Card className="mx-auto mt-10 max-w-2xl">
        <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
          <p className="text-destructive">{error.message}</p>
          <Button variant="outline" onClick={() => refetch()}>
            Try again
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (isPending) {
    return (
      <div className="mx-auto mt-4 flex max-w-4xl flex-col gap-4 px-4">
        {slowLoad && (
          <p className="text-center text-sm text-muted-foreground">
            Waking up the free server — the first load can take up to a
            minute.
          </p>
        )}
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i} className="w-full">
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
            </CardHeader>
            <CardContent className="space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-2/3" />
            </CardContent>
            <CardFooter className="flex items-center justify-between">
              <Skeleton className="h-4 w-24" />
              <div className="flex gap-4">
                <Skeleton className="h-4 w-8" />
                <Skeleton className="h-4 w-12" />
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }

  const totalPages = data.totalPages ?? page;

  return (
    <div className="relative pb-16">
      <div className="mx-auto flex max-w-4xl flex-col items-stretch gap-4 px-4">
        <header className="reveal border-b-2 border-foreground/60 pb-4">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
            The front page · {new Date().toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </p>
          <h1 className="font-display pt-2 text-4xl font-semibold sm:text-5xl">
            Latest on DevLedger
          </h1>
        </header>
        <CreatePost />

        {data.data.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-muted-foreground">
              No posts yet. Be the first to share something with the
              community.
            </CardContent>
          </Card>
        ) : (
          data.data.map((post, index) => (
            <Card
              key={post.id}
              className="reveal group w-full overflow-hidden border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-md"
              style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
            >
              <CardHeader className="flex flex-row items-baseline gap-4">
                <span className="font-display shrink-0 text-2xl font-semibold text-primary/80 tabular-nums">
                  {String((page - 1) * limit + index + 1).padStart(2, "0")}
                </span>
                <h2 className="font-display text-2xl font-semibold text-balance">
                  <Link
                    href={`/posts/${post.id}`}
                    className="transition-colors group-hover:text-primary hover:underline hover:underline-offset-4"
                  >
                    {post.title}
                  </Link>
                </h2>
              </CardHeader>

              <CardContent className="sm:pl-16">
                <p className="leading-relaxed whitespace-pre-line text-muted-foreground">
                  {post.text.length > 280
                    ? `${post.text.slice(0, 280)}...`
                    : post.text}
                </p>
                {post.text.length > 280 && (
                  <Link
                    href={`/posts/${post.id}`}
                    className="mt-2 inline-block text-sm text-primary hover:underline hover:underline-offset-2 dark:text-blue-400"
                  >
                    Read more
                  </Link>
                )}
              </CardContent>

              <CardFooter className="flex flex-col items-start justify-between gap-3 border-t bg-muted/35 sm:flex-row sm:items-center sm:pl-16">
                <span className="text-xs text-muted-foreground">
                  by{" "}
                  <Link
                    href={`/users-profile/${post.author.id}`}
                    className="hover:text-primary hover:underline"
                  >
                    {post.author.name ?? "Anonymous"}
                  </Link>{" "}
                  · {new Date(post.createdAt).toLocaleString()}
                </span>
                <div className="flex w-full items-center justify-between gap-2 sm:w-auto sm:justify-normal">
                  <div className="flex items-center gap-2 sm:gap-4">
                    <LikeButton postId={post.id} />
                    <div className="flex items-center">
                      <Link
                        href={`/posts/${post.id}`}
                        className="text-primary whitespace-nowrap hover:underline dark:text-blue-400"
                      >
                        Comments
                      </Link>
                      <CommentCount postId={post.id} />
                    </div>
                  </div>
                  <DeleteButton postId={post.id} authorId={post.author.id} />
                </div>
              </CardFooter>
            </Card>
          ))
        )}

        {totalPages > 1 && (
          <div className="mt-4 flex items-center justify-between">
            <Button
              variant="outline"
              onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
              disabled={page === 1 || isFetching}
            >
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              onClick={() => setPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={page >= totalPages || isFetching}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedPage;
