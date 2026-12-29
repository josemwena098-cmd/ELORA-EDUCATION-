module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const messages = (req.body?.messages || []).slice(-10)
    .filter(m => ["user", "assistant"].includes(m.role))
    .map(m => ({ role: m.role, content: String(m.content).slice(0, 3000) }));
  if (!messages.length) return res.status(400).json({ error: "Hakuna swali" });
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + process.env.GROQ_API_KEY },
    body: JSON.stringify({ model: "openai/gpt-oss-120b", messages: [{ role: "system", content: "You are ELORA, a study assistant for Tanzanian secondary students. Answer in the student's language (Kiswahili or English), step by step, in plain text." }, ...messages] })
  });
  const d = await r.json();
  if (!r.ok) return res.status(502).json({ error: "AI haipatikani kwa sasa" });
  res.json({ reply: d.choices[0].message.content });
};
