export interface OllamaMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface OllamaChatRequest {
  model: string;
  messages: OllamaMessage[];
  options?: { temperature?: number; num_predict?: number };
}

export interface OllamaChatResponse {
  ok: boolean;
  content: string;
  error?: string;
}

export async function ollamaChat(baseUrl: string, body: OllamaChatRequest, timeoutMs = 15000): Promise<OllamaChatResponse> {
  if (!baseUrl) return { ok: false, content: "", error: "OLLAMA_URL not configured" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const url = baseUrl.replace(/\/$/, "") + "/api/chat";
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...body, stream: false }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) return { ok: false, content: "", error: "Ollama HTTP " + res.status };
    const data = (await res.json()) as { message?: { content?: string } };
    const content = (data?.message?.content || "").trim();
    if (!content) return { ok: false, content: "", error: "Ollama returned empty" };
    return { ok: true, content };
  } catch (err) {
    return { ok: false, content: "", error: err instanceof Error ? err.message : "Unknown error" };
  } finally {
    clearTimeout(timer);
  }
}
