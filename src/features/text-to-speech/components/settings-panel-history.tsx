"use client";

import Link from "next/link";
import { useSuspenseQuery } from "@tanstack/react-query";
import { formatDistanceToNow } from "date-fns";
import { AudioWaveform, Clock3, ChevronRight } from "lucide-react";

import { VoiceAvatar } from "@/components/voice-avatar/voice-avatar";
import { useTRPC } from "@/trpc/client";

export function SettingsPanelHistory() {
  const trpc = useTRPC();
  const { data: generations } = useSuspenseQuery(
    trpc.generations.getAll.queryOptions(),
  );

  if (!generations.length) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
          <AudioWaveform className="size-5 text-muted-foreground" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">No history yet</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Your generations will appear here
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col p-2">
      {generations.map((generation) => (
        <Link
          href={`/app/text-to-speech/${generation.id}`}
          key={generation.id}
          className="group flex items-center gap-2.5 rounded-lg p-2.5 transition-colors hover:bg-accent"
        >
          {/* Waveform icon */}
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted group-hover:bg-background transition-colors">
            <AudioWaveform className="size-4 text-muted-foreground" />
          </div>

          {/* Text */}
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <p className="truncate text-xs font-medium text-foreground leading-snug">
              {generation.text}
            </p>
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <VoiceAvatar
                seed={generation.voiceId ?? generation.voiceName}
                name={generation.voiceName}
                className="size-3 shrink-0"
              />
              <span className="truncate">{generation.voiceName}</span>
              <span className="shrink-0 text-muted-foreground/40">·</span>
              <Clock3 className="size-2.5 shrink-0" />
              <span className="shrink-0">
                {formatDistanceToNow(new Date(generation.createdAt), {
                  addSuffix: true,
                })}
              </span>
            </div>
          </div>

          {/* Arrow */}
          <ChevronRight className="size-3.5 shrink-0 text-muted-foreground/40 transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      ))}
    </div>
  );
}
