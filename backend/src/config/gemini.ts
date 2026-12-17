import "dotenv/config"
import { GoogleGenAI } from "@google/genai"

const apiKey = process.env.GEMINI_API_KEY
if (!apiKey){
    throw new Error("no apikey: GEMINI_API_KEY")
}

export const genAi = new GoogleGenAI({
  apiKey,
});