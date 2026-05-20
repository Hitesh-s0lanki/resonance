"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { MessageSquare, LifeBuoy, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function DashboardHeader() {
  const { isLoaded, user } = useUser();

  const name = isLoaded
    ? (user?.firstName ?? user?.fullName?.split(" ")[0] ?? "there")
    : null;

  return (
    <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
      {/* Greeting */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-0.5 text-xs font-medium text-primary">
            <Sparkles className="size-3" />
            AI Studio
          </span>
        </div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
          {name ? (
            <>
              Welcome back,{" "}
              <span
                style={{
                  background: "linear-gradient(91deg, #3B35D4, #8238F5, #BA2DF4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {name}
              </span>
            </>
          ) : (
            <span className="inline-block w-48 animate-pulse rounded-lg bg-muted h-9" />
          )}
        </h1>
        <p className="text-sm text-muted-foreground">
          Transform text into lifelike speech. What will you create today?
        </p>
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-2 self-start">
        <Button
          variant="outline"
          size="sm"
          asChild
          className="gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Link href="mailto:hiteshsolanki4623@gmail.com">
            <MessageSquare className="size-3.5" />
            <span className="hidden sm:inline">Feedback</span>
          </Link>
        </Button>
        <Button
          variant="outline"
          size="sm"
          asChild
          className="gap-1.5 text-muted-foreground hover:text-foreground transition-colors"
        >
          <Link href="mailto:hiteshsolanki4623@gmail.com">
            <LifeBuoy className="size-3.5" />
            <span className="hidden sm:inline">Help</span>
          </Link>
        </Button>
      </div>
    </div>
  );
}
