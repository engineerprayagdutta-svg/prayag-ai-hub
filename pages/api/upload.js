export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST allowed' });
  try {
    // This endpoint is a placeholder: it accepts file uploads but does not persist.
    // For production, connect to Supabase or storage and process files into embeddings.
    const id = Math.random().toString(36).substring(2,8);
    res.status(200).json({ id, status: 'uploaded' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Upload failed' });
  }
}
