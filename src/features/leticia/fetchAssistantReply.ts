import type { Lang } from "../../i18n/translations";

export async function fetchAssistantReply(message: string, lang: Lang): Promise<string> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, lang }),
  });

  if (!response.ok) {
    throw new Error(`Chat API respondeu ${response.status}`);
  }

  const data = (await response.json()) as { reply?: string; error?: string };
  if (!data.reply) {
    throw new Error(data.error ?? "Resposta vazia da API");
  }

  return data.reply;
}
