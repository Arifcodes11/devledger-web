import { PropsWithChildren } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppShell } from "@/components/providers/app-shell";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: {
    default: "DevLedger — Technology news and discussion for engineers",
    template: "%s | DevLedger",
  },
  description:
    "DevLedger is a Hacker News-style community for engineers: post, discuss, like and search technology stories — including natural-language AI search over everything the community has shared.",
};

const RootLayout = ({ children }: PropsWithChildren) => {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.variable}>
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
};

export default RootLayout;
