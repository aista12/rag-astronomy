import { textSearch } from "../repositories/text-search.repository.js";
import { searchSimilar } from "../repositories/vector-search.repository.js";
import { VECTOR_SEARCH_LIMIT } from "../types.js";
import { embedding } from "./embedding.service.js";

export async function retrieve(question: string, bookId: string) {
  if (!question.trim()) {
    throw new Error("question cant be empty");
  }

  const [questionembedding] = await embedding([question]);

  if (!questionembedding) {
    throw new Error(" cant embedding the question");
  }

  const vectorResults = await searchSimilar(
    bookId,
    questionembedding,
    VECTOR_SEARCH_LIMIT,
  );

  const matchingIds = await textSearch(
    vectorResults.map((chunk) => chunk.id),
    question,
  );

  const matchingIdSet = new Set(matchingIds);

  return vectorResults.filter((chunk) => matchingIdSet.has(chunk.id));
}
