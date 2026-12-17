import test from "node:test";
import { genAi } from "../config/gemini.js";

const MODEL = "gemini-embedding-2"
const DIMENTIONS = 768

export async function embedding(texts:string[]): Promise<number[][]> {
    if(texts.length === 0){
        return []
    }

    const response = await genAi.models.embedContent({
        model: MODEL,
        contents: texts.map((text)=>({
            parts: [{text}],
        }))
        ,
        config: {
            outputDimensionality: DIMENTIONS,
        }
    })

    const embeddings = response.embeddings

    if(!embeddings || embeddings.length !== texts.length){
        throw new Error("failed to gen ALL embeddings")
    }

    return embeddings.map((embedding)=>{
        const value = embedding.values;

        if(!value || value.length !== DIMENTIONS){
            throw new Error("invalid embedding dimentions")
        }

        return value
    })
    
}