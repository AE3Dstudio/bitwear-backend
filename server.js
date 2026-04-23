import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("BITWEAR backend online 🚀");
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.post("/prompt", async (req, res) => {
  const { prompt } = req.body;

  res.json({
    message: "recebido com sucesso",
    prompt: prompt
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server rodando na porta " + PORT);
});
