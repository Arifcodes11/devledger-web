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
    <div className="mx-auto max-w-6xl pb-16">
      {/* Masthead */}
      <section className="reveal pt-10 text-center sm:pt-14">
        <div className="flex items-center justify-between border-y border-foreground/60 py-2 text-[11px] font-semibold tracking-[0.22em] uppercase">
          <span>Est. 2025</span>
          <span className="hidden sm:inline">For engineers, by engineers</span>
          <span>Free to read</span>
        </div>
        <div className="flex flex-col items-center gap-5 pt-10 pb-8 sm:pt-14">
          <LogoMark className="h-16 w-16 drop-shadow-md transition-transform duration-500 hover:rotate-[8deg] sm:h-20 sm:w-20" />
          <h1 className="font-display text-6xl font-semibold tracking-tight text-balance sm:text-7xl md:text-8xl">
            Dev<span className="text-primary italic">Ledger</span>
          </h1>
          <p className="font-display max-w-2xl text-2xl text-balance italic sm:text-3xl">
            Technology news and discussion for engineers.
          </p>
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            Post stories, argue about them with other developers, and search
            the whole archive by asking questions in plain English.
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 pt-2 sm:w-auto sm:flex-row">
            <Button asChild size="lg" className="w-full rounded-full px-7 shadow-md transition-transform hover:-translate-y-0.5 sm:w-auto">
              <Link href="/sign-up">
                Create a free account <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full rounded-full bg-card px-7 transition-transform hover:-translate-y-0.5 sm:w-auto">
              <Link href="/log-in">Log in</Link>
            </Button>
          </div>
          <div className="rounded-full border border-dashed border-primary/50 bg-card px-5 py-2.5 text-sm shadow-sm">
            <span className="font-semibold text-primary">Try the demo:</span>{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px]">
              demo@devledger.app
            </code>{" "}
            /{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[13px]">
              Demo@12345
            </code>{" "}
            — or one-click demo login on the{" "}
            <Link href="/log-in" className="font-medium text-primary underline underline-offset-4">
              log-in page
            </Link>
            .
          </div>
        </div>
        <div className="border-t-4 border-double border-foreground/60" />
      </section>

      {/* AI search index */}
      <section className="reveal reveal-1 grid gap-8 py-12 md:grid-cols-[1fr_1.4fr] md:gap-12">
        <div>
          <p className="text-[11px] font-semibold tracking-[0.22em] text-primary uppercase">
            The archive, interrogated
          </p>
          <h2 className="font-display pt-3 text-3xl font-semibold text-balance sm:text-4xl">
            Ask DevLedger anything
          </h2>
          <p className="pt-3 leading-relaxed text-muted-foreground">
            AI search ranks every post and comment by relevance to your
            question and returns a short answer with its sources. Start with
            one of these:
          </p>
        </div>
        <ol className="divide-y divide-border border-y border-border">
          {EXAMPLE_QUERIES.map((query, i) => (
            <li key={query}>
              <Link
                href={`/feeds/search?q=${encodeURIComponent(query)}`}
                className="group flex items-baseline gap-4 py-4 transition-colors hover:bg-accent/50"
              >
                <span className="font-display text-lg font-semibold text-primary tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl group-hover:underline group-hover:underline-offset-4">
                  “{query}”
                </span>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 self-center text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Features as editorial columns */}
      <section className="reveal reveal-2 border-t-2 border-foreground/60 py-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-8">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            Everything a developer community needs
          </h2>
          <span className="text-[11px] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
            Six sections
          </span>
        </div>
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <article
              key={feature.title}
              className="group border-t border-border pt-5 transition-colors hover:border-primary/60"
            >
              <div className="flex items-center justify-between">
                <feature.icon className="h-6 w-6 text-primary transition-transform duration-300 group-hover:-translate-y-0.5" />
                <span className="font-display text-sm text-muted-foreground tabular-nums">
                  §{i + 1}
                </span>
              </div>
              <h3 className="font-display pt-3 text-xl font-semibold">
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
      <section className="reveal reveal-3 rounded-2xl border border-border bg-card px-6 py-10 shadow-sm sm:px-10">
        <h2 className="font-display text-center text-3xl font-semibold sm:text-4xl">
          How it works
        </h2>
        <div className="grid gap-8 pt-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <div key={step.title} className="text-center md:text-left">
              <span className="font-display inline-flex h-11 w-11 items-center justify-center rounded-full bg-primary text-lg font-semibold text-primary-foreground shadow-md">
                {i + 1}
              </span>
              <h3 className="font-display pt-4 text-xl font-semibold">
                {step.title.replace(/^\d+\.\s*/, "")}
              </h3>
              <p className="pt-2 text-sm leading-relaxed text-muted-foreground">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-12 flex flex-col items-center gap-3 border-t border-foreground/60 pt-6 text-center text-sm text-muted-foreground">
        <LogoMark className="h-8 w-8" />
        <p>
          DevLedger · Built in 2025 · Next.js, Hono, Prisma, BetterAuth and
          Neon Postgres — entirely on free tiers (Vercel + Render + Neon).
        </p>
      </footer>
    </div>
  );
}
