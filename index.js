import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

const HF_API_URL = "https://api-inference.huggingface.co/models/gpt2-large";

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Missing message" });
    }

    const response = await fetch(HF_API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ inputs: message }),
    });

    if (!response.ok) {
      return res.status(response.status).json({ error: "HF API error" });
    }

    const data = await response.json();
    const reply = data[0]?.generated_text || "No response.";

    res.json({ reply });
  } catch (e) {
    res.status(500).json({ error: "Server error" });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`HF Proxy server running on port ${port}`);
});
