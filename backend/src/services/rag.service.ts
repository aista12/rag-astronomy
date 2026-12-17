import { QuestionResult } from "../types.js";
import { generateAnswer } from "./gen.service.js";
import { retrieve } from "./retrieval.service.js";

export async function askQuestion(
  question: string,
  bookId: string,
): Promise<QuestionResult> {
  const chunks = await retrieve(question, bookId);
  const answer = await generateAnswer(question, chunks);

  return {
    answer,
    sources: chunks.map((chunk) => ({
      chunkIndex: chunk.chunkIndex,
      similarity: chunk.similarity,
    })),
  };
}
