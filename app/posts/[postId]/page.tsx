import CommentForm from "@/app/feeds/components/comment-post/CommentForm";
import CommentList from "@/app/feeds/components/comment-post/CommentList";
import DeleteButton from "@/app/feeds/components/delete-post/DeletePostButton";
import LikeButton from "@/app/feeds/components/like-post/LikeButton";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { serverUrl } from "@/lib/environment";
import { postUserSchema } from "@/lib/extras/schemas/user";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";

const PostPage = async ({
  params,
}: {
  params: Promise<{ postId: string }>;
}) => {
  const postId = (await params).postId;

  // Public read: no session cookie is forwarded (it lives on the API
  // domain anyway). Like/comment controls check the session client-side.
  const response = await fetch(`${serverUrl}/posts/${postId}`, {
    method: "GET",
    cache: "no-store",
  });

  if (response.status === 404) {
    notFound();
  }
  if (!response.ok) {
    throw new Error("Failed to load this post. Please try again.");
  }

  const data = postUserSchema.parse(await response.json());

  return (
    <div className="relative pb-16">
      <div className="mx-auto flex max-w-4xl flex-col items-stretch gap-4 px-4">
        <Link
          href="/feeds"
          className="text-sm text-muted-foreground hover:underline"
        >
          ← Back to feed
        </Link>
        <Card className="w-full border-border bg-card shadow-sm">
          <CardHeader>
            <h1 className="font-display text-3xl font-semibold text-balance sm:text-4xl">{data.title}</h1>
          </CardHeader>

          <CardContent>
            <p className="text-base leading-relaxed whitespace-pre-line text-foreground/85">
              {data.text}
            </p>
          </CardContent>

          <Separator />

          <CardFooter className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <span className="text-xs text-muted-foreground">
              by{" "}
              <Link
                href={`/users-profile/${data.authorId}`}
                className="hover:text-primary hover:underline"
              >
                {data.author.name ?? "Anonymous"}
              </Link>{" "}
              · {new Date(data.createdAt).toLocaleString()}
            </span>
            <div className="flex items-center gap-4">
              <LikeButton postId={data.id} />
              <DeleteButton postId={data.id} authorId={data.author.id} />
            </div>
          </CardFooter>
        </Card>

        <h2 className="font-display border-b border-border pt-4 pb-2 text-2xl font-semibold">Discussion</h2>
        <CommentForm postId={data.id} />
        <CommentList postId={data.id} />
      </div>
    </div>
  );
};

export default PostPage;
