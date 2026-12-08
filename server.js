const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.post("/api/chat", async (req, res) => {
  const message = String(req.body?.message || "").trim();
  if (!message) return res.status(400).json({ error: "Type a message first." });
  if (!process.env.OPENAI_API_KEY || !process.env.OPENAI_MODEL) {
    return res.json({ reply: "Demo mode is running. Add an API key and model on the server to enable live AI responses." });
  }
  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model: process.env.OPENAI_MODEL, input: message })
    });
    const data = await response.json();
    if (!response.ok) return res.status(502).json({ error: data.error?.message || "AI request failed." });
    const reply = (data.output || []).flatMap(x => x.content || []).filter(x => x.type === "output_text").map(x => x.text).join("\n");
    res.json({ reply: reply || "I couldn't generate a response this time." });
  } catch (_e) { res.status(500).json({ error: "The AI service could not be reached." }); }
});
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`NORTHSTAR AI running on ${port}`));
