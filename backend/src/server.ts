import app from "./app.js"
import { pool } from "./config/database.js"

const PORT = process.env.PORT || 5000

async function  startServer() {
    await pool.query("SELECT 1")

    console.log("db connected success")
    
    app.listen(PORT, ()=>{
        console.log(`server is running at http://localhost:${PORT}`)
    })
} 


startServer()
