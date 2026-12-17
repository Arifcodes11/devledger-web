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
import { LogoMark } from "@/components/ui/Logo";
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
    <div className="mx-auto max-w-6xl pb-20">
      {/* Hero */}
      <section className="reveal flex flex-col items-center px-2 pt-16 text-center sm:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Technology news and discussion for engineers
        </span>
        <h1 className="max-w-3xl pt-7 text-5xl font-bold tracking-tight text-balance sm:text-6xl lg:text-7xl">
          Where engineers read, post, and{" "}
          <span className="text-primary">ask anything</span>
        </h1>
        <p className="max-w-2xl pt-6 text-lg leading-relaxed text-muted-foreground">
          DevLedger is a community for developers: share technology stories,
          discuss them with other engineers, and search the whole archive by
          asking questions in plain English.
        </p>
        <div className="flex w-full flex-col items-center justify-center gap-3 pt-9 sm:w-auto sm:flex-row">
          <Button asChild size="lg" className="w-full rounded-full px-7 shadow-sm transition-transform hover:-translate-y-0.5 sm:w-auto">
            <Link href="/sign-up">
              Create a free account <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="w-full rounded-full bg-card px-7 shadow-sm transition-transform hover:-translate-y-0.5 sm:w-auto">
            <Link href="/log-in">Log in</Link>
          </Button>
        </div>
        <div className="mt-7 rounded-full border border-border bg-card px-5 py-2.5 text-sm text-muted-foreground shadow-sm">
          <span className="font-semibold text-foreground">Try the demo:</span>{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[13px] text-foreground">
            demo@devledger.app
          </code>{" "}
          /{" "}
          <code className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[13px] text-foreground">
            Demo@12345
          </code>{" "}
          — or one-click demo login on the{" "}
          <Link href="/log-in" className="font-medium text-primary hover:underline hover:underline-offset-4">
            log-in page
          </Link>
        </div>
      </section>

      {/* AI search */}
      <section className="reveal reveal-1 mx-auto max-w-3xl pt-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          Ask DevLedger anything
        </h2>
        <p className="mx-auto max-w-xl pt-4 leading-relaxed text-muted-foreground">
          AI search ranks every post and comment by relevance to your
          question and returns a short answer with its sources. Try one:
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-7">
          {EXAMPLE_QUERIES.map((query) => (
            <Link
              key={query}
              href={`/feeds/search?q=${encodeURIComponent(query)}`}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary hover:shadow"
            >
              <Search className="h-3.5 w-3.5 text-muted-foreground transition-colors group-hover:text-primary" />
              {query}
            </Link>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="reveal reveal-2 pt-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Everything a developer community needs
          </h2>
          <p className="pt-4 leading-relaxed text-muted-foreground">
            A focused feed, real discussion, and search that understands
            questions — nothing else in the way.
          </p>
        </div>
        <div className="grid gap-5 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-md"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary transition-transform duration-300 group-hover:scale-105">
                <feature.icon className="h-5 w-5" />
              </span>
              <h3 className="pt-5 text-lg font-semibold tracking-tight">
                {feature.title}
              </h3>
              <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="reveal reveal-3 mt-24 rounded-3xl border border-border bg-card px-6 py-12 shadow-sm sm:px-10">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          How it works
        </h2>
        <div className="grid gap-10 pt-10 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="text-center md:text-left">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground shadow-sm">
                {i + 1}
              </span>
              <h3 className="pt-4 text-lg font-semibold tracking-tight">
                {step.title.replace(/^\d+\.\s*/, "")}
              </h3>
              <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-16 flex flex-col items-center gap-3 border-t border-border pt-8 text-center text-sm text-muted-foreground">
        <LogoMark className="h-8 w-8" />
        <p>
          DevLedger · Built in 2025 · Next.js, Hono, Prisma, BetterAuth and
          Neon Postgres — entirely on free tiers (Vercel + Render + Neon).
        </p>
      </footer>
    </div>
  );
}
