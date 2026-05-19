import "dotenv/config";
import { readFileSync } from "fs";
import { join } from "path";
import {
  S3Client,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import { z } from "zod";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { CANONICAL_SYSTEM_VOICE_NAMES } from "../src/features/voices/data/voice-scoping";
import type { VoiceCategory } from "../src/generated/prisma/client";

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  R2_ACCOUNT_ID: z.string().min(1),
  R2_ACCESS_KEY_ID: z.string().min(1),
  R2_SECRET_ACCESS_KEY: z.string().min(1),
  R2_BUCKET_NAME: z.string().min(1),
});

const env = envSchema.parse(process.env);

const adapter = new PrismaPg({ connectionString: env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
  },
});

type VoiceMeta = {
  description: string;
  category: VoiceCategory;
  language: string;
};

const VOICE_META: Record<string, VoiceMeta> = {
  Aaron:    { description: "Deep, authoritative narrator voice", category: "NARRATIVE", language: "en-US" },
  Abigail:  { description: "Warm, friendly conversational voice", category: "CONVERSATIONAL", language: "en-US" },
  Anaya:    { description: "Clear, approachable conversational voice", category: "CONVERSATIONAL", language: "en-US" },
  Andy:     { description: "Energetic podcast host voice", category: "PODCAST", language: "en-US" },
  Archer:   { description: "Polished professional voiceover", category: "VOICEOVER", language: "en-US" },
  Brian:    { description: "Smooth audiobook narrator", category: "AUDIOBOOK", language: "en-US" },
  Chloe:    { description: "Bright, expressive conversational voice", category: "CONVERSATIONAL", language: "en-US" },
  Dylan:    { description: "Playful character voice", category: "CHARACTERS", language: "en-US" },
  Emmanuel: { description: "Confident motivational speaker voice", category: "MOTIVATIONAL", language: "en-US" },
  Ethan:    { description: "Versatile general-purpose voice", category: "GENERAL", language: "en-US" },
  Evelyn:   { description: "Elegant audiobook narrator", category: "AUDIOBOOK", language: "en-US" },
  Gavin:    { description: "Casual podcast co-host voice", category: "PODCAST", language: "en-US" },
  Gordon:   { description: "Authoritative corporate voice", category: "CORPORATE", language: "en-US" },
  Ivan:     { description: "Dramatic character voice", category: "CHARACTERS", language: "en-US" },
  Laura:    { description: "Professional customer service voice", category: "CUSTOMER_SERVICE", language: "en-US" },
  Lucy:     { description: "Friendly conversational voice", category: "CONVERSATIONAL", language: "en-US" },
  Madison:  { description: "Engaging advertising voice", category: "ADVERTISING", language: "en-US" },
  Marisol:  { description: "Warm bilingual conversational voice", category: "CONVERSATIONAL", language: "en-US" },
  Meera:    { description: "Calming meditation guide voice", category: "MEDITATION", language: "en-US" },
  Walter:   { description: "Rich documentary narrator", category: "NARRATIVE", language: "en-US" },
};

function readSystemVoiceAudio(name: string): Buffer {
  const filePath = join(__dirname, "system-voices", `${name}.wav`);
  return readFileSync(filePath);
}

async function uploadSystemVoiceAudio(
  voiceId: string,
  buffer: Buffer,
): Promise<string> {
  const key = `voices/system/${voiceId}`;
  await r2.send(
    new PutObjectCommand({
      Bucket: env.R2_BUCKET_NAME,
      Key: key,
      Body: buffer,
      ContentType: "audio/wav",
    }),
  );
  return key;
}

async function seedSystemVoice(name: string): Promise<void> {
  const meta = VOICE_META[name];
  if (!meta) throw new Error(`No metadata for voice: ${name}`);

  const audio = readSystemVoiceAudio(name);

  const existing = await prisma.voice.findFirst({
    where: { name, variant: "SYSTEM" },
  });

  if (existing) {
    const key = await uploadSystemVoiceAudio(existing.id, audio);
    await prisma.voice.update({
      where: { id: existing.id },
      data: { ...meta, r2ObjectKey: key },
    });
    console.log(`Updated: ${name}`);
    return;
  }

  const voice = await prisma.voice.create({
    data: { name, variant: "SYSTEM", ...meta },
  });

  try {
    const key = await uploadSystemVoiceAudio(voice.id, audio);
    await prisma.voice.update({
      where: { id: voice.id },
      data: { r2ObjectKey: key },
    });
    console.log(`Seeded: ${name}`);
  } catch (err) {
    await prisma.voice.delete({ where: { id: voice.id } });
    throw err;
  }
}

async function main() {
  for (const name of CANONICAL_SYSTEM_VOICE_NAMES) {
    await seedSystemVoice(name);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
