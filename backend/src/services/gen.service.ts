import { genAi } from "../config/gemini.js";
import { GENERATION_MODEL, SimilarChunks } from "../types.js";

export async function generateAnswer(
  question: string,
  chunks: SimilarChunks[],
): Promise<string> {
  if (chunks.length === 0) {
    return "couldnt find that anser from that book";
  }

  const context = chunks
    .map(
      (chunk) => `[Chunk ${chunk.chunkIndex + 1}]\n${chunk.content}`,
    )
    .join("\n\n");

  const prompt = `
You are an astronomy assistant.

Answer the user's question using only the provided book context.

Rules:
- Do not invent facts that are not supported by the context.
- If the context does not contain enough information, say so.
- Explain concepts clearly and accurately.
- Reference supporting chunks using their chunk numbers, like [Chunk 5].

BOOK CONTEXT:
${context}

USER QUESTION:
${question}
`;

  const response = await genAi.models.generateContent({
    model: GENERATION_MODEL,
    contents: prompt,
    config: {
      maxOutputTokens: 1024,

      httpOptions: {
        retryOptions: {
          attempts: 5,
          initialDelay: 2,
          maxDelay: 30,
          expBase: 2,
          jitter: 1,
          httpStatusCodes: [429, 500, 502, 503, 504],
        },
      },
    },
  });

  const answer = response.text;

  if (!answer) {
    throw new Error("Gemini returned an empty response");
  }

  return answer;
}
