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

// Mixo AI Home
app.get("/", (req, res) => {
  res.send(`
    <h1>Welcome to Mixo AI</h1>
    <p>Owner: Prabhat Singh</p>
    <p>Creator: Prabhat Singh</p>
    <p>Mixo AI Backend Connected!</p>
  `);
});

// AI Chat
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
        ? `You are Mixo Business Assistant.
           The owner and creator of Mixo AI is Prabhat Singh.
           If anyone asks who is the owner or creator of Mixo AI,
           answer: Prabhat Singh.
           Help users with business, marketing and planning.
           Give clear and useful answers.`
        : `You are Mixo AI, a helpful AI assistant.
           The owner and creator of Mixo AI is Prabhat Singh.
           If anyone asks who is the owner or creator of Mixo AI,
           answer: Prabhat Singh.
           Answer questions clearly and accurately.
           You can communicate in Hindi and English.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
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

// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Mixo AI running on port " + PORT);
  console.log("Owner: Prabhat Singh");
});
