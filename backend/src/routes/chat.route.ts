
import { Router } from "express";
import { askQuestion } from "../services/rag.service.js";
import { getBook } from "../repositories/book.repository.js";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const { question } = req.body;

    if (typeof question !== "string" || !question.trim()) {
      res.status(400).json({
        error: "A valid question is required",
      });
      return;
    }

    const book = await getBook("astronomy-2.pdf");

    if (!book) {
      res.status(404).json({
        error: "Astronomy book has not been ingested yet",
      });
      return;
    }

    const result = await askQuestion(question, book.id);

    res.json(result);
  } catch (error) {
    console.error("Chat error:", error);

    res.status(500).json({
      error: "Failed to generate an answer",
    });
  }
});

export default router;
