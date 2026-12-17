import { pool } from "../config/database.js"
import type {Book} from "../types.js"

export async function getBook(filename:string): Promise<Book | null> {
    const result = await pool.query<Book>(
        `SELECT id, title, filename FROM books WHERE filename = $1 LIMIT 1`, [filename]
    )

    return result.rows[0] ?? null
}

export async function createBook(
  title: string,
  filename: string,
  pagecount: number,
): Promise<Book> {
  const result = await pool.query<Book>(
    `INSERT INTO books (title, filename, page_count)
        VALUES ($1, $2, $3)
        RETURNING id, title, filename`,
    [title, filename, pagecount],
  );

  const book = result.rows[0];
  if(!book) {
    throw new Error("failed to create book")
  }

  return book;
}