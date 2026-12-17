"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Heart,
  MessageSquare,
  Newspaper,
  Search,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { betterAuthClient } from "@/lib/integrations/better-auth";

const EXAMPLE_QUERIES = [
  "posts about scaling databases",
  "what are people saying about AI agents?",
  "how do cross-site cookies break login?",
  "running a side project on free tiers",
];

const FEATURES = [
  {
    icon: Newspaper,
    title: "A feed engineers actually read",
    text: "Post technology stories, read what the community is discussing, and keep up without the noise of a general social feed.",
  },
  {
    icon: Sparkles,
    title: "Natural-language AI search",
    text: "Ask a question in plain English. DevLedger ranks posts and comments by relevance (TF-IDF retrieval) and summarises the best matches — RAG-style search over the community's own knowledge.",
  },
  {
    icon: MessageSquare,
    title: "Discussion, not just links",
    text: "Comment on every story, edit or delete your own comments, and see comment counts at a glance in the feed.",
  },
  {
    icon: Heart,
    title: "Likes that feel instant",
    text: "Optimistic like/unlike with rollback on failure, so the interface never waits on the network to acknowledge you.",
  },
  {
    icon: UserRound,
    title: "Profiles with a paper trail",
    text: "Every member has a public profile of their posts, plus a private view of what they have liked and commented on.",
  },
  {
    icon: Search,
    title: "Keyword search too",
    text: "Prefer exact terms? Classic keyword search over titles and bodies sits right next to AI search.",
  },
];

const STEPS = [
  {
    title: "1. Create an account (or use the demo)",
    text: "Email and password, secured with BetterAuth sessions. The demo account below is seeded with real posts so you can explore immediately.",
  },
  {
    title: "2. Read, post, discuss",
    text: "Browse the latest feed, publish a story, comment, and like what is useful. Your profile collects everything you have done.",
  },
  {
    title: "3. Ask the archive",
    text: "Use AI search to ask natural-language questions across every post and comment, and get a short answer with ranked sources.",
  },
];

export default function RootPage() {
  const router = useRouter();
  const { data: session } = betterAuthClient.useSession();

  // Signed-in visitors go straight to the feed. This check must run
  // client-side: the session cookie lives on the API domain.
  useEffect(() => {
    if (session?.user) {
      router.replace("/feeds");
    }
  }, [session, router]);

  return (
    <div className="mx-auto max-w-5xl pb-20">
      {/* Hero */}
      <section className="flex flex-col items-center gap-6 py-16 text-center sm:py-24">
        <span className="rounded-full border px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Hacker News 2.0 — with AI search
        </span>
        <h1 className="max-w-3xl text-4xl font-extrabold text-balance sm:text-5xl md:text-6xl">
          DevLedger
        </h1>
        <p className="max-w-2xl text-lg text-balance text-muted-foreground sm:text-xl">
          Technology news and discussion for engineers.
        </p>
        <p className="max-w-2xl text-base text-muted-foreground">
          Post stories, discuss them with other developers, and search the
          whole archive by asking questions in plain English.
        </p>
        <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button asChild size="lg" className="w-full sm:w-auto">
            <Link href="/sign-up">
              Create a free account <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="w-full sm:w-auto">
            <Link href="/log-in">Log in</Link>
          </Button>
        </div>
        <div className="rounded-lg border bg-muted/40 px-4 py-3 text-sm">
          <span className="font-medium">Try the demo:</span>{" "}
          <code className="rounded bg-background px-1.5 py-0.5 font-mono text-[13px]">
            demo@devledger.app
          </code>{" "}
          /{" "}
          <code className="rounded bg-background px-1.5 py-0.5 font-mono text-[13px]">
            Demo@12345
          </code>{" "}
          — or use the one-click demo login on the{" "}
          <Link href="/log-in" className="font-medium underline underline-offset-4">
            log-in page
          </Link>
          .
        </div>
      </section>

      {/* AI search examples */}
      <section className="pb-16">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-xl">
              <Sparkles className="h-5 w-5" /> Ask DevLedger anything
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            <p className="text-sm text-muted-foreground">
              AI search ranks every post and comment by relevance to your
              question and returns a short answer with its sources. Try one:
            </p>
            <div className="flex flex-wrap gap-2">
              {EXAMPLE_QUERIES.map((query) => (
                <Button key={query} asChild variant="outline" size="sm" className="rounded-full">
                  <Link href={`/feeds/search?q=${encodeURIComponent(query)}`}>
                    {query}
                  </Link>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Features */}
      <section className="pb-16">
        <h2 className="pb-6 text-center text-2xl font-bold sm:text-3xl">
          Everything a developer community needs
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="h-6 w-6" />
                <CardTitle className="text-base">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{feature.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="pb-16">
        <h2 className="pb-6 text-center text-2xl font-bold sm:text-3xl">
          How it works
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step) => (
            <Card key={step.title}>
              <CardHeader>
                <CardTitle className="text-base">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <footer className="border-t pt-6 text-center text-sm text-muted-foreground">
        DevLedger — built with Next.js, Hono, Prisma, BetterAuth and Neon
        Postgres. Runs entirely on free tiers (Vercel + Render + Neon).
      </footer>
    </div>
  );
}
