
import type { ChatRequest, ChatResponse } from "../types/chat";

const API_URL = "http://localhost:5000/api/chat";

export async function sendMessage(
  question: string
): Promise<ChatResponse> {
  const request: ChatRequest = { question };

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || "Failed to send message");
  }

  return response.json() as Promise<ChatResponse>;
}
