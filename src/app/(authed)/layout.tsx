"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getCurrentUser } from "aws-amplify/auth";

type AuthState = "checking" | "authed" | "redirecting";

export default function AuthedLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [state, setState] = useState<AuthState>("checking");

  useEffect(() => {
    let cancelled = false;
    getCurrentUser()
      .then(() => {
        if (!cancelled) setState("authed");
      })
      .catch(() => {
        if (cancelled) return;
        setState("redirecting");
        router.replace("/login");
      });
    return () => {
      cancelled = true;
    };
  }, [router]);

  if (state !== "authed") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
        <p className="text-sm">
          {state === "checking" ? "Checking session..." : "Redirecting..."}
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
