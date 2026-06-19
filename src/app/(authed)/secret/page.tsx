"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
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

export default function SecretPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  useEffect(() => {
    getCurrentUser()
      .then((u) => {
        setEmail(u.signInDetails?.loginId ?? u.username);
        setUserId(u.userId);
      })
      .catch(() => {});
  }, []);

  async function handleSignOut() {
    await signOut();
    router.replace("/login");
  }

  return (
    <div className="min-h-screen bg-background p-6 text-foreground">
      <div className="mx-auto max-w-2xl space-y-8 py-16">
        <header className="space-y-3">
          <Badge>protected</Badge>
          <h1 className="retro text-3xl">Secret Page</h1>
          <p className="text-muted-foreground">
            If you can read this, the (authed) layout did its job.
          </p>
        </header>

        <Card>
          <CardHeader>
            <CardTitle>Session</CardTitle>
            <CardDescription>Live user info from Cognito.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">Email</span>
              <span className="truncate font-mono">{email ?? "—"}</span>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-muted-foreground">User ID</span>
              <span className="truncate font-mono">{userId ?? "—"}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button variant="destructive" onClick={handleSignOut} className="w-full">
              Sign out
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
