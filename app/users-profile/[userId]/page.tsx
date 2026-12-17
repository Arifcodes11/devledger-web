import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { serverUrl } from "@/lib/environment";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import LikeButton from "@/app/feeds/components/like-post/LikeButton";
import DeleteButton from "@/app/feeds/components/delete-post/DeletePostButton";
import CommentCount from "@/app/feeds/components/comment-post/CommentCount";
import { apiResponseSchema } from "@/lib/extras/schemas/user";

const ProfilePage = async ({
  params,
}: {
  params: Promise<{ userId: string }>;
}) => {
  const userId = (await params).userId;

  // Public profile: the API intentionally does not expose email here.
  const response = await fetch(`${serverUrl}/users-profile/${userId}`, {
    method: "GET",
    cache: "no-store",
  });

  if (response.status === 404) {
    notFound();
  }
  if (!response.ok) {
    throw new Error("Failed to load this profile. Please try again.");
  }

  const data = apiResponseSchema.parse(await response.json());
  const user = data.user;

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8 pb-16">
      <Card className="mx-auto mb-8 w-full max-w-4xl px-4 py-6 sm:px-6">
        <CardHeader className="flex flex-col items-center gap-4 sm:flex-row">
          <Avatar className="h-16 w-16">
            <AvatarImage
              src={user.image || undefined}
              alt={user.name || "User"}
            />
            <AvatarFallback>
              {user.name?.charAt(0)?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col text-center sm:text-left">
            <CardTitle className="text-xl sm:text-2xl">
              {user.name || "Anonymous User"}
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              Joined{" "}
              {new Date(user.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}{" "}
              · {user.posts.length} post{user.posts.length === 1 ? "" : "s"}
            </p>
          </div>
        </CardHeader>

        <CardContent className="mt-4">
          {user.about ? (
            <p className="text-center text-sm sm:text-left sm:text-base">
              {user.about}
            </p>
          ) : (
            <p className="text-center text-sm text-muted-foreground sm:text-left">
              No bio provided
            </p>
          )}
        </CardContent>
      </Card>

      <h2 className="font-display mb-4 border-b border-border pb-2 text-2xl font-semibold">
        Posts by {user.name || "this member"}
      </h2>
      {user.posts.length === 0 ? (
        <Card>
          <CardContent className="py-8 text-center text-muted-foreground">
            No posts yet.
          </CardContent>
        </Card>
      ) : (
        <div className="flex flex-col gap-4">
          {user.posts.map((post) => (
            <Card key={post.id} className="w-full hover:bg-accent/40">
              <CardHeader>
                <Link
                  href={`/posts/${post.id}`}
                  className="font-semibold hover:underline hover:underline-offset-4"
                >
                  {post.title}
                </Link>
              </CardHeader>
              <CardContent>
                <p className="line-clamp-3 text-sm text-muted-foreground">
                  {post.text}
                </p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {new Date(post.createdAt).toLocaleDateString()}
                </p>
              </CardContent>
              <CardFooter className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <LikeButton postId={post.id} />
                  <div className="flex items-center">
                    <Link
                      href={`/posts/${post.id}`}
                      className="text-primary hover:underline dark:text-blue-400"
                    >
                      Comments
                    </Link>
                    <CommentCount postId={post.id} />
                  </div>
                </div>
                <DeleteButton postId={post.id} authorId={post.authorId} />
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
