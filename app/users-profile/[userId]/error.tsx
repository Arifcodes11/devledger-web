"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const ProfileError = ({ reset }: { error: Error; reset: () => void }) => {
  return (
    <Card className="mx-auto mt-10 max-w-2xl">
      <CardContent className="flex flex-col items-center gap-4 py-8 text-center">
        <p className="text-destructive">
          This profile could not be loaded. The free server may still be waking
          up.
        </p>
        <div className="flex gap-2">
          <Button variant="outline" onClick={reset}>
            Try again
          </Button>
          <Button asChild variant="secondary">
            <Link href="/feeds">Back to feed</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileError;
