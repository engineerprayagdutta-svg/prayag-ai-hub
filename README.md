# Prayag AI Hub - Ready-to-deploy Starter

This is a starter Next.js project (React + Tailwind) built to demonstrate:
- Chatbot UI (AssistBot) with a serverless `/api/chat` endpoint (OpenRouter compatible)
- Agent dashboard (`/api/agents`)
- File upload placeholder (`/api/upload`)
- Free-tier friendly: deploy to Vercel and set `OPENROUTER_API_KEY` to enable real AI replies.

## Quick local run

1. Install dependencies
```bash
npm install
```

2. Run dev server
```bash
npm run dev
```

3. Open `http://localhost:3000`

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo into Vercel.
3. In Vercel dashboard set Environment Variable:
   - `OPENROUTER_API_KEY` = your OpenRouter API key (optional; without it, a local fallback reply is used)
4. Deploy. Site will be live at `https://<your-project>.vercel.app`

## Notes & Next steps

- For a production knowledge base, connect `/api/upload` to Supabase storage and a vector DB (PGVector, Milvus, or Pinecone).
- Replace placeholder agent logic with real orchestration (Workflows, durable functions, or your chosen agent framework).
- Secure authentication: add NextAuth, Clerk, or Azure AD B2C.
