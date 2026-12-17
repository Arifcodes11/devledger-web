"use client";

import { SearchBar } from "@/app/feeds/search/components/SearchBar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ModeToggle } from "@/components/ui/ModeToggle";
import { Logo } from "@/components/ui/Logo";
import { betterAuthClient } from "@/lib/integrations/better-auth";
import { House, LogOutIcon, SearchIcon, UserIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const NavigationBar = () => {
  const router = useRouter();
  const { data, isPending } = betterAuthClient.useSession();
  const user = data?.user;
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <nav className="sticky top-0 z-50 mx-auto w-full border-b-2 border-foreground/70 bg-background/92 shadow-[0_1px_0_0_var(--border)] backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href={user ? "/feeds" : "/"}
              aria-label="DevLedger home"
              className="transition-transform duration-300 hover:-rotate-3 hover:scale-[1.03]"
            >
              <Logo />
            </Link>
          </div>

          {user && (
            <div className="hidden max-w-2xl flex-1 lg:flex lg:items-center lg:justify-center">
              <SearchBar />
            </div>
          )}

          <div className="flex items-center gap-2 sm:gap-4">
            {user && (
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Search"
                onClick={() => setShowMobileSearch(!showMobileSearch)}
              >
                <SearchIcon className="h-5 w-5" />
              </Button>
            )}

            <ModeToggle />

            {user ? (
              <>
                <Link href="/feeds" aria-label="Feed" className="transition-colors hover:text-primary">
                  <House className="h-5 w-5" />
                </Link>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 rounded-full"
                    >
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={user.image || undefined}
                          alt={user.name || "User"}
                        />
                        <AvatarFallback>
                          {user.name?.charAt(0).toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <span className="hidden sm:inline">{user.name}</span>
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent align="end" className="w-56 bg-popover shadow-xl">
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={user.image || undefined}
                            alt={user.name || "User"}
                          />
                          <AvatarFallback>
                            {user.name?.charAt(0).toUpperCase() || "U"}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="truncate font-medium">{user.name}</span>
                          <span className="truncate text-xs text-muted-foreground">
                            {user.email}
                          </span>
                        </div>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem onClick={() => router.push("/profile")}>
                        <UserIcon className="mr-2 h-4 w-4" />
                        Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={async () => {
                          await betterAuthClient.signOut();
                          router.replace("/log-in");
                        }}
                      >
                        <LogOutIcon className="mr-2 h-4 w-4" />
                        Log out
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              !isPending && (
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href="/log-in">Log in</Link>
                  </Button>
                  <Button size="sm" asChild>
                    <Link href="/sign-up">Sign up</Link>
                  </Button>
                </div>
              )
            )}
          </div>
        </div>

        {user && showMobileSearch && (
          <div className="pb-4 lg:hidden">
            <SearchBar />
          </div>
        )}
      </div>
    </nav>
  );
};

export default NavigationBar;
