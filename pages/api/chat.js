export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST allowed' });
  try {
    const { message } = req.body || {};
    if (!message) return res.status(400).json({ error: 'Missing message' });

    const OPENROUTER_KEY = process.env.OPENROUTER_API_KEY || '';

    // If no API key set, return a helpful local fallback reply (so dev works without key)
    if (!OPENROUTER_KEY) {
      const fallback = 'Hello — AssistBot running in local/dev mode. Set OPENROUTER_API_KEY in Vercel to enable real AI responses.';
      return res.status(200).json({ reply: fallback });
    }

    const aiRes = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${OPENROUTER_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: 'You are AssistBot for Prayag AI. Provide helpful, professional answers.' },
          { role: 'user', content: message }
        ]
      })
    });

    if (!aiRes.ok) {
      const txt = await aiRes.text();
      return res.status(500).json({ error: 'AI error', detail: txt });
    }

    const data = await aiRes.json();
    const reply = data?.choices?.[0]?.message?.content || 'No reply';
    res.status(200).json({ reply });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error', detail: err.message });
  }
}
