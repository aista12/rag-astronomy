import {
  createBook,
  getBook,
} from "../repositories/book.repository.js";
import { getSavedChunks, saveChunks } from "../repositories/chunk.repository.js";
import { BATCH_SIZE, IngestBook } from "../types.js";
import { chunking } from "./chunk.service.js";
import { embedding } from "./embedding.service.js";
import { parsePdf } from "./pdf.service.js";

export async function ingestBook(options: IngestBook): Promise<void> {
  const { title, filename, filepath, pagecount } = options;

  let book = await getBook(filename);

  if (!book) {
    book = await createBook(title, filename, pagecount);
  }

  console.log("extracting");
  const text = await parsePdf(filepath);

  console.log("chunking");
  const chunks = await chunking(text);

  console.log(`total chunks ${chunks.length}`);

  const savedIndexes = new Set(await getSavedChunks(book.id));

  //TODO
  //read the rest ->
  const pendingChunks = chunks
    .map((content, chunkIndex) => ({ content, chunkIndex }))
    .filter((chunk) => !savedIndexes.has(chunk.chunkIndex));

  console.log(`Already saved: ${savedIndexes.size}`);
  console.log(`Remaining: ${pendingChunks.length}`);

  // Generate embeddings and save in batches
  for (let i = 0; i < pendingChunks.length; i += BATCH_SIZE) {
    const batch = pendingChunks.slice(i, i + BATCH_SIZE);

    const embeddings = await embedding(
      batch.map((chunk) => chunk.content),
    );

    await saveChunks(
      batch.map((chunk, index) => {
        const embedding = embeddings[index];

        if (!embedding) {
          throw new Error("Missing chunk embedding");
        }

        return {
          bookId: book.id,
          content: chunk.content,
          chunkIndex: chunk.chunkIndex,
          embedding,
        };
      }),
    );

    console.log(
      `Saved ${Math.min(i + BATCH_SIZE, pendingChunks.length)} / ${pendingChunks.length} remaining chunks`,
    );
  }

  console.log("Book ingestion completed!");
}
