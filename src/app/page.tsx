"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getCurrentUser, signOut } from "aws-amplify/auth";

import { Button } from "@/components/ui/8bit/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/8bit/card";
import { Badge } from "@/components/ui/8bit/badge";

type AuthState =
  | { kind: "checking" }
  | { kind: "signedOut" }
  | { kind: "signedIn"; email: string; userId: string };

export default function Home() {
  const router = useRouter();
  const [auth, setAuth] = useState<AuthState>({ kind: "checking" });

  useEffect(() => {
    let cancelled = false;
    getCurrentUser()
      .then((u) => {
        if (cancelled) return;
        setAuth({
          kind: "signedIn",
          email: u.signInDetails?.loginId ?? u.username,
          userId: u.userId,
        });
      })
      .catch(() => {
        if (cancelled) return;
        setAuth({ kind: "signedOut" });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  async function handleSignOut() {
    await signOut();
    setAuth({ kind: "signedOut" });
    router.refresh();
  }

  return (
    <div className="flex flex-1 flex-col items-center bg-background text-foreground">
      <main className="flex w-full max-w-4xl flex-1 flex-col gap-12 px-6 py-20">
        <header className="space-y-4">
          <h1 className="retro text-3xl tracking-tight md:text-5xl">
            Amplify Quickstart
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Next.js 16 + AWS Amplify Gen 2 + Tailwind v4 + shadcn (Radix Nova)
            + 8bitcn UI. Cognito auth with NEW_PASSWORD_REQUIRED challenge,
            route-group guard, theme toggle, and a module-level Amplify
            config that prevents the auth-race-on-mount issue.
          </p>

          {auth.kind === "checking" && (
            <p className="text-sm text-muted-foreground">Checking session...</p>
          )}

          {auth.kind === "signedOut" && (
            <div className="flex flex-wrap gap-3 pt-2">
              <Button size="lg" asChild>
                <Link href="/login">
                  Sign in <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          )}
        </header>

        {auth.kind === "signedIn" && (
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle>Session</CardTitle>
                <Badge>signed in</Badge>
              </div>
              <CardDescription>Live user info from Cognito.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">Email</span>
                <span className="truncate font-mono">{auth.email}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-muted-foreground">User ID</span>
                <span className="truncate font-mono">{auth.userId}</span>
              </div>
            </CardContent>
            <CardFooter className="flex justify-between gap-3">
              <Button variant="outline" asChild>
                <Link href="/secret">Go to /secret</Link>
              </Button>
              <Button variant="destructive" onClick={handleSignOut}>
                Sign out
              </Button>
            </CardFooter>
          </Card>
        )}
      </main>
    </div>
  );
}
