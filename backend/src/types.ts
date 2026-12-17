export interface BookChunk {
    bookId: string;
    content: string;
    chunkIndex: number;
    embedding: number[]
}

export interface SimilarChunks {
    id: string,
    content: string
    chunkIndex: number
    similarity: number
}

export interface Book {
    id: string,
    title: string,
    filename: string
}


export interface IngestBook {
    title: string
    filename: string
    filepath: string
    pagecount: number
}

export interface QuestionResult {
    answer: string;
    sources: {
        chunkIndex: number,
        similarity: number
    }[]
}


export const BATCH_SIZE = 10
export const VECTOR_SEARCH_LIMIT = 20

export const GENERATION_MODEL = "gemini-3.5-flash-lite";
