import "server-only";

import OpenAI from "openai";

export const defaultOpenAIModel = process.env.OPENAI_MODEL?.trim() || "gpt-5-mini";

let client: OpenAI | null = null;

export function getOpenAIClient() {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error("Configura OPENAI_API_KEY en tu archivo .env.local.");
  }

  client ??= new OpenAI({ apiKey });

  return client;
}
