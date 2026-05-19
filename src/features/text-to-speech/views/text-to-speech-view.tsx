"use client";

import { TTSVoicesProvider } from "../contexts/tts-voices-context";
import {
  TextToSpeechForm,
  defaultTTSValues,
} from "../components/text-to-speech-form";
import { TextInputPanel } from "../components/text-input-panel";
import { SettingsPanel } from "../components/settings-panel";
import type { VoiceCategory } from "@/features/voices/data/voice-categories";

const SYSTEM_VOICES: { id: string; name: string; category: VoiceCategory }[] =
  [
    { id: "aria", name: "Aria", category: "CONVERSATIONAL" },
    { id: "sarah", name: "Sarah", category: "CONVERSATIONAL" },
    { id: "adam", name: "Adam", category: "NARRATIVE" },
    { id: "emily", name: "Emily", category: "NARRATIVE" },
    { id: "james", name: "James", category: "PODCAST" },
    { id: "callum", name: "Callum", category: "VOICEOVER" },
  ];

interface TextToSpeechViewProps {
  initialValues?: { text?: string; voiceId?: string };
}

export function TextToSpeechView({ initialValues }: TextToSpeechViewProps) {
  const resolvedVoiceId =
    initialValues?.voiceId &&
    SYSTEM_VOICES.some((v) => v.id === initialValues.voiceId)
      ? initialValues.voiceId
      : (SYSTEM_VOICES[0]?.id ?? "");

  const defaultValues = {
    ...defaultTTSValues,
    text: initialValues?.text ?? "",
    voiceId: resolvedVoiceId,
  };

  return (
    <TTSVoicesProvider
      value={{
        customVoices: [],
        systemVoices: SYSTEM_VOICES,
        allVoices: SYSTEM_VOICES,
      }}
    >
      <TextToSpeechForm defaultValues={defaultValues}>
        <div className="flex flex-1 min-h-0 overflow-hidden">
          <div className="flex flex-1 min-h-0 flex-col border-r">
            <TextInputPanel />
          </div>
          <SettingsPanel />
        </div>
      </TextToSpeechForm>
    </TTSVoicesProvider>
  );
}
