const CHUNK_SIZE = 750
const CHUNK_OVERLAP = 75

export function chunking(text:string): string[]{
    const words = text.trim().split(/\s+/);

    if (!text.trim()) {
        return []
    }


    const chunks: string[] = []
    const step = CHUNK_SIZE-CHUNK_OVERLAP

    for (let start=0; start <words.length; start += step){
        const chunk = words.slice(start, start + CHUNK_SIZE).join(" ")

        chunks.push(chunk)
    }


    return chunks
}