const express = require("express");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.post("/api/chat", (req, res) => {
  const message = req.body.message || "";

  res.json({
    reply: "NORTHSTAR AI received your question: " + message +
    "\n\nYour AI connection is not set up yet. We need to connect an AI service next."
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("NORTHSTAR AI is running on port " + PORT);
});
