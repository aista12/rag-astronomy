import { readSync } from "node:fs";
import { pool } from "../config/database.js";
import { Book, BookChunk } from "../types.js";

export async function saveChunks(chunks: BookChunk[]): Promise<void> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    for (const chunk of chunks) {
      await client.query(
        `INSERT INTO book_chunks (
                book_id,
                content,
                chunk_index,
                embedding
                )
                VALUES( $1, $2, $3, $4::vector)
                ON CONFLICT (book_id, chunk_index) DO NOTHING`,
        [
          chunk.bookId,
          chunk.content,
          chunk.chunkIndex,
          JSON.stringify(chunk.embedding),
        ],
      );
    }

    await client.query("COMMIT");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
}


export async function getSavedChunks(bookId:string): Promise<number[]> {
  const result= await pool.query<{chunk_index: number}>(
    `SELECT chunk_index
    FROM book_chunks
    WHERE book_id = $1`,
    [bookId]
  )

  return result.rows.map((row) => row.chunk_index)
  
}
