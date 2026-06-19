"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getCurrentUser, signOut } from "aws-amplify/auth";
import { Hub } from "aws-amplify/utils";

import { Button } from "@/components/ui/8bit/button";
import { ThemeToggle } from "@/components/theme-toggle";

type AuthState = "checking" | "signedIn" | "signedOut";

const SIGNED_IN_LINKS = [
  { href: "/demo", label: "Demo" },
  { href: "/secret", label: "Secret" },
];

export function Nav() {
  const router = useRouter();
  const pathname = usePathname();
  const [auth, setAuth] = useState<AuthState>("checking");

  useEffect(() => {
    function check() {
      getCurrentUser()
        .then(() => setAuth("signedIn"))
        .catch(() => setAuth("signedOut"));
    }
    check();
    const stop = Hub.listen("auth", ({ payload }) => {
      if (payload.event === "signedIn" || payload.event === "signedOut") check();
    });
    return () => stop();
  }, []);

  async function handleSignOut() {
    await signOut();
    setAuth("signedOut");
    router.replace("/login");
  }

  return (
    <nav className="border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-6">
        <Link href="/" className="retro text-sm tracking-tight">
          FIREFLY
        </Link>

        {auth === "signedIn" && (
          <ul className="hidden items-center gap-5 text-sm sm:flex">
            {SIGNED_IN_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={
                    pathname === l.href || pathname?.startsWith(l.href + "/")
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {auth === "signedIn" && (
            <Button size="sm" variant="outline" onClick={handleSignOut}>
              Sign out
            </Button>
          )}
          {auth === "signedOut" && pathname !== "/login" && (
            <Button size="sm" asChild>
              <Link href="/login">Sign in</Link>
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
