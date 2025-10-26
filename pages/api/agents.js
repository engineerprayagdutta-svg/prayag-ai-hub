export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST allowed' });
  try {
    const { agent } = req.body || {};
    if (!agent) return res.status(400).json({ error: 'Missing agent name' });
    const supported = ['onboarding','analytics','auto-architect'];
    if (!supported.includes(agent)) return res.status(400).json({ error: 'Unsupported agent' });
    // Simulate async start
    return res.status(200).json({ status: `${agent} agent started` });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}
