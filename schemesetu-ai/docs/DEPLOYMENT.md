# Deployment (Vercel)
1. Push this folder (package.json at repo root, no node_modules) to a public GitHub repo.
2. vercel.com > Add New > Project > import the repo. vercel.json sets build and output.
3. Optional live AI: Project Settings > Environment Variables > ANTHROPIC_API_KEY. Without it the app shows DEMO MODE.
4. Local: `npm install`, `npm run dev`, and `npm run server` in a second terminal for /api/explain.
