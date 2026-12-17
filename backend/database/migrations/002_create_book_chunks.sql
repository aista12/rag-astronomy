CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE book_chunks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    book_id UUID NOT NULL REFERENCES books(id)
        ON DELETE CASCADE,

    content TEXT NOT NULL,
    chunk_index INTEGER NOT NULL,
    pdf_page_number INTEGER,
    book_page_number INTEGER,
    embedding VECTOR(768),
    search_vector TSVECTOR GENERATED ALWAYS AS (
        to_tsvector('english', content)
    ) STORED,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (book_id, chunk_index)

);


CREATE INDEX book_chunks_embedding_idx
ON book_chunks USING hnsw (embedding vector_cosine_ops);

CREATE INDEX book_chunks_search_idx
ON book_chunks USING GIN (search_vector);