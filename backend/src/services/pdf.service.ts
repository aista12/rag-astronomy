import { PDFParse } from "pdf-parse";

export async function parsePdf(filepath:string): Promise<string>{

    const parser = new PDFParse({url: filepath})

    try{
        const result = await parser.getText()
        return result.text

    }finally{
        await parser.destroy()
    }
    
}