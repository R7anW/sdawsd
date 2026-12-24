# Visitor logger for Vercel

1. Upload this folder to a GitHub repo and import it in Vercel (or run `npx vercel` inside it).
2. In the Vercel project, open Storage, add an Upstash Redis database and connect it to the project.
3. In Settings > Environment Variables, add VIEW_PASSWORD with a long, unique password.
4. Redeploy so the new variables apply.
5. Visit /api/view and log in with username `admin` and your password.
