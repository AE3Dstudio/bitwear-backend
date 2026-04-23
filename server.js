import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.get("/", (req, res) => {
  res.send("BITWEAR backend online 🚀");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/prompt", async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        error: "Prompt is required"
      });
    }

    const response = await client.responses.create({
      model: "gpt-5.4",
      input: prompt
    });

    res.json({
      message: response.output_text
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "OpenAI request failed"
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Server rodando na porta " + PORT);
});
