import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.get("/", (req, res) => {
  res.send("Mixo AI Backend Connected!");
});

app.post("/chat", async (req, res) => {
  try {
    const { message, mode } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const systemPrompt =
      mode === "business"
        ? "You are Mixo Business Assistant. Help with business, marketing and planning."
        : "You are Mixo AI, a helpful AI assistant. Answer clearly and accurately.";

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message,
      config: {
        systemInstruction: systemPrompt
      }
    });

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("Mixo AI Error:", error.message);

    res.status(500).json({
      error: "Mixo AI is temporarily unavailable."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Mixo AI running on port ${PORT}`);
});
