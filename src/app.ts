import express from "express";
import cors from "cors";
import pasteRoutes from "./routes/paste.routes"

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/paste",pasteRoutes)

export default app;