"use client";

import { useState } from "react";
import { useQueryState } from "nuqs";
import { useDebouncedCallback } from "use-debounce";
import { Search, Sparkles, Mic2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "@/components/ui/input-group";
import { voicesSearchParams } from "@/features/voices/lib/params";
import { VoiceCreateDialog } from "./voice-create-dialog";

export function VoicesToolbar() {
  const [query, setQuery] = useQueryState("query", voicesSearchParams.query);
  const [localQuery, setLocalQuery] = useState(query);

  const debouncedSetQuery = useDebouncedCallback(
    (value: string) => setQuery(value),
    300,
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <Mic2 className="size-4 text-primary" />
            </div>
            <h2 className="font-display text-xl font-bold tracking-tight text-foreground lg:text-2xl">
              Voice Library
            </h2>
          </div>
          <p className="text-sm text-muted-foreground">
            Browse built-in voices or clone your own with a 10-second sample
          </p>
        </div>

        <VoiceCreateDialog>
          <Button
            size="sm"
            className="shrink-0 gap-1.5 font-semibold text-white border-0 hover:opacity-90 transition-opacity"
            style={{
              background: "linear-gradient(91deg, #3B35D4, #8238F5, #BA2DF4)",
            }}
          >
            <Sparkles className="size-3.5" />
            Clone a voice
          </Button>
        </VoiceCreateDialog>
      </div>

      {/* Search */}
      <InputGroup className="max-w-sm">
        <InputGroupAddon>
          <Search className="size-4 text-muted-foreground" />
        </InputGroupAddon>
        <InputGroupInput
          placeholder="Search voices by name or language..."
          value={localQuery}
          onChange={(e) => {
            setLocalQuery(e.target.value);
            debouncedSetQuery(e.target.value);
          }}
        />
      </InputGroup>
    </div>
  );
}
