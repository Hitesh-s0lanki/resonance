"use client";

import { useState } from "react";
import Link from "next/link";
import { Mic, MoreHorizontal, Pause, Play, Trash2, Wand2 } from "lucide-react";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { inferRouterOutputs } from "@trpc/server";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Spinner } from "@/components/ui/spinner";
import { VoiceAvatar } from "@/components/voice-avatar/voice-avatar";
import type { AppRouter } from "@/trpc/routers/_app";
import { VOICE_CATEGORY_LABELS } from "@/features/voices/data/voice-categories";
import { useAudioPlayback } from "@/hooks/use-audio-playback";
import { useTRPC } from "@/trpc/client";
import { cn } from "@/lib/utils";

export type VoiceItem =
  inferRouterOutputs<AppRouter>["voices"]["getAll"]["custom"][number];

interface VoiceCardProps {
  voice: VoiceItem;
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

function parseLanguage(locale: string) {
  const [, country] = locale.split("-");
  if (!country) return { flag: "", region: locale };

  const flag = [...country.toUpperCase()]
    .map((c) => String.fromCodePoint(0x1f1e6 + c.charCodeAt(0) - 65))
    .join("");

  const region = regionNames.of(country) ?? country;
  return { flag, region };
}

export function VoiceCard({ voice }: VoiceCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const { flag, region } = parseLanguage(voice.language);
  const isCustom = voice.variant === "CUSTOM";

  const audioSrc = `/api/voices/${encodeURIComponent(voice.id)}`;
  const { isPlaying, isLoading, togglePlay } = useAudioPlayback(audioSrc);

  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const deleteMutation = useMutation(
    trpc.voices.delete.mutationOptions({
      onSuccess: () => {
        toast.success("Voice deleted");
        queryClient.invalidateQueries({ queryKey: trpc.voices.getAll.queryKey() });
      },
      onError: (error) => {
        toast.error(error.message ?? "Failed to delete voice");
      },
    }),
  );

  return (
    <>
      <div
        className={cn(
          "group relative flex items-center gap-3 overflow-hidden rounded-xl border bg-card p-3 transition-all duration-200",
          "hover:border-primary/20 hover:shadow-md hover:shadow-primary/5",
        )}
      >
        {/* Avatar with gradient bg */}
        <div className="relative shrink-0">
          <div
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-xl",
              isCustom
                ? "bg-gradient-to-br from-primary/20 to-violet-500/20"
                : "bg-gradient-to-br from-slate-100 to-slate-200",
            )}
          >
            <VoiceAvatar
              seed={voice.id}
              name={voice.name}
              className="size-10 rounded-lg"
            />
          </div>
          {/* Playing indicator dot */}
          {isPlaying && (
            <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-primary" />
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="truncate text-sm font-semibold text-foreground">
              {voice.name}
            </span>
            {isCustom && (
              <Badge
                variant="outline"
                className="shrink-0 h-4 px-1.5 text-[10px] font-medium border-primary/30 text-primary bg-primary/5"
              >
                <Wand2 className="size-2.5 mr-0.5" />
                Custom
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="font-medium text-primary/80">
              {VOICE_CATEGORY_LABELS[voice.category]}
            </span>
            <span className="text-muted-foreground/40">·</span>
            <span className="flex items-center gap-0.5 truncate">
              <span>{flag}</span>
              <span className="truncate">{region}</span>
            </span>
          </div>

          {voice.description && (
            <p className="truncate text-[11px] text-muted-foreground/70 leading-none mt-0.5">
              {voice.description}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1.5">
          {/* Play button */}
          <Button
            variant="outline"
            size="icon-sm"
            className={cn(
              "rounded-full transition-all duration-200",
              isPlaying && "border-primary/30 bg-primary/5 text-primary",
            )}
            onClick={togglePlay}
            disabled={isLoading}
            aria-label={isPlaying ? "Pause preview" : "Play preview"}
          >
            {isLoading ? (
              <Spinner className="size-3.5" />
            ) : isPlaying ? (
              <Pause className="size-3.5 fill-current" />
            ) : (
              <Play className="size-3.5" />
            )}
          </Button>

          {/* More menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon-sm"
                className="rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Voice options"
              >
                <MoreHorizontal className="size-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem asChild>
                <Link href={`/app/text-to-speech?voiceId=${voice.id}`}>
                  <Mic className="size-3.5" />
                  Use this voice
                </Link>
              </DropdownMenuItem>
              {isCustom && (
                <DropdownMenuItem
                  onClick={() => setShowDeleteDialog(true)}
                  className="text-destructive focus:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                  Delete voice
                </DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Delete confirmation */}
      {isCustom && (
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete voice</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete &quot;{voice.name}&quot;? This
                action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={deleteMutation.isPending}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                variant="destructive"
                disabled={deleteMutation.isPending}
                onClick={(e) => {
                  e.preventDefault();
                  deleteMutation.mutate(
                    { id: voice.id },
                    { onSuccess: () => setShowDeleteDialog(false) },
                  );
                }}
              >
                {deleteMutation.isPending ? "Deleting…" : "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </>
  );
}
