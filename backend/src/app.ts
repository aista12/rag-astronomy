import express from "express"
import healthroutes from "./routes/health.route.js"
import chatRoutes from "./routes/chat.route.js";
import cors from "cors";

const app = express()
app.use(cors());

app.use(express.json())

app.use("/api/health", healthroutes)
app.use("/api/chat", chatRoutes)

export default app