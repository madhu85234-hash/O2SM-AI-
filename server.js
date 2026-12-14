import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";

const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (_req, res) => {
  res.json({
    success: true,
    name: "MADHU AI",
    status: "online",
    apiKeyConfigured: Boolean(process.env.GEMINI_API_KEY)
  });
});

app.post("/chat", async (req, res) => {
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (!message) return res.status(400).json({ success: false, error: "पहले अपना संदेश लिखें।" });
  if (message.length > 12000) return res.status(413).json({ success: false, error: "संदेश बहुत लंबा है।" });

  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.status(503).json({ success: false, error: "सर्वर में GEMINI_API_KEY अभी सेट नहीं है।" });

  try {
    const upstream = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: "You are MADHU AI, a helpful and honest assistant. Reply in the same language as the user. If the user writes in Hindi or Hinglish, reply in simple, clear Hindi. Never pretend an action was completed if it was not." }]
          },
          contents: [{ role: "user", parts: [{ text: message }] }],
          generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
        })
      }
    );

    const raw = await upstream.text();
    let data;
    try { data = JSON.parse(raw); } catch { data = {}; }
    if (!upstream.ok) {
      const detail = data?.error?.message || `Gemini API ने HTTP ${upstream.status} दिया।`;
      return res.status(502).json({ success: false, error: detail, providerStatus: upstream.status });
    }

    const reply = (data?.candidates?.[0]?.content?.parts || [])
      .map(part => typeof part.text === "string" ? part.text : "")
      .join("")
      .trim();

    if (!reply) return res.status(502).json({ success: false, error: "AI से खाली जवाब मिला। दोबारा कोशिश करें।" });
    return res.json({ success: true, reply });
  } catch (error) {
    return res.status(502).json({ success: false, error: "AI सर्वर से कनेक्शन नहीं हो पाया। कृपया इंटरनेट जाँचें।" });
  }
});

app.get("*", (req, res, next) => {
  if (req.path.startsWith("/chat") || req.path.startsWith("/health")) return next();
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => console.log(`MADHU AI server listening on ${PORT}`));
