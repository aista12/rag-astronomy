# RAG Astronomy

A full-stack RAG application that answers astronomy questions using the *Astronomy 2* textbook. It retrieves relevant book content and uses Gemini to generate answers grounded in that content.

## Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript
- **Database:** PostgreSQL, pgvector, no ORM
- **AI:** Gemini Embedding 2 (in the future, we can add picture ref from book, that's why, otherswise 001 version is already good for text)
- **PDF processing:** node pdf-parse

## How It Works

1. **Ingestion:** Extract text from the PDF, split it into chunks, generate embeddings, and store them in PostgreSQL.
2. **Retrieval:** Embed the user's question, find similar chunks with pgvector, then filter those results using PostgreSQL full-text search.
3. **Generation:** Send the question and retrieved chunks to Gemini. The model is instructed to answer using the book context only.
4. **Response:** Return the answer with the source chunk numbers and similarity scores.

## Chunking

The current implementation uses **fixed-size chunking**: 750 words per chunk with a 75-word overlap.

This is a simple starting point, but it can split ideas across sections. Since the source is a textbook, **chapter- or section-based chunking** would be a better next step: it can preserve the book's structure and keep related concepts together.

## Searching

Right now, it does vector search and get the results and do plain search within them and give response after it.

## Run Locally

You need Node.js, Docker, a Gemini API key, and the `astronomy-2.pdf` file.

1. Start PostgreSQL:

   ```bash
   docker compose up -d
   ```

2. Create `backend/.env`:

   ```env
   GEMINI_API_KEY=your_gemini_api_key
   PORT=5000
   ```

3. Run the SQL files in `backend/database/migrations/` in order.

4. Put the PDF at `backend/uploads/astronomy-2.pdf`, then ingest it:

   ```bash
   cd backend
   npm install
   npx tsx src/scripts/ingest.ts
   npm run dev
   ```

5. In another terminal, start the frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## API

- `GET /api/health` — check whether the backend is running.
- `POST /api/chat` — ask a question.

  ```json
  { "question": "What is a black hole?" }
  ```

The PDF is not included in this repository. Add it locally before running ingestion. source: https://openstax.org/subjects/science#Astronomy
