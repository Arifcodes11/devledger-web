import React, { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";
import SearchResults from "./components/SearchResults";

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-6 pb-16">
      <h1 className="font-display text-4xl font-semibold">Search DevLedger</h1>
      <Suspense
        fallback={
          <div className="flex justify-center p-8">
            <Spinner className="h-8 w-8" />
          </div>
        }
      >
        <SearchResults />
      </Suspense>
    </div>
  );
}
