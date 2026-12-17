import path from "node:path";
import { ingestBook } from "../services/ingestion.service.js";

async function main() {
  await ingestBook({
    title: "Astronomy 2",
    filename: "astronomy-2.pdf",
    filepath: path.resolve("uploads/astronomy-2.pdf"),
    pagecount: 1151,
  })
}

main().catch((error) => {
  console.error("Book ingestion failed:", error);
  process.exitCode = 1;
});
