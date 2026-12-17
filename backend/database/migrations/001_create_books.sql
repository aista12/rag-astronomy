CREATE TABLE books (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    title VARCHAR(255) NOT NULL,
    filename VARCHAR(255) NOT NULL,

    page_count INTEGER,
    source_url TEXT,
    license TEXT,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
)