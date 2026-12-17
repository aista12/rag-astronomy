import { pool } from "../config/database.js"

export async function textSearch(
  chunkIds: string[],
  searchText: string,
): Promise<string[]> {
    if (chunkIds.length ===0 || !searchText.trim()){
        return[]
    }


    const result = await pool.query<{id: string}>(
        `SELECT id
        FROM book_chunks
        WHERE id = ANY($1::uuid[])
            AND search_vector @@  plainto_tsquery('english', $2)
        ORDER BY  array_position($1::uuid[], id)`,
        [
            chunkIds, searchText
        ]
    )

    return result.rows.map((row)=>row.id)
}
