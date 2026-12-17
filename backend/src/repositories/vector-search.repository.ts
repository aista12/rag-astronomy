import { pool } from "../config/database.js";
import { SimilarChunks } from "../types.js";

export async function searchSimilar(
  bookId: string,
  embedding: number[],
  limit: number,
): Promise<SimilarChunks[]> {
  const result = await pool.query<SimilarChunks>(
    `SELECT
    id,
    content,
    chunk_index AS "chunkIndex",
    1 - (embedding <=> $2::vector) AS similarity
FROM book_chunks
WHERE book_id = $1
ORDER BY embedding <=> $2::vector
LIMIT $3`,
    [bookId, JSON.stringify(embedding), limit],
  );

  return result.rows;
}
