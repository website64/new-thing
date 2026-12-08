# NORTHSTAR AI starter

A responsive learning-platform starter with an AI assistant demo, research library, learning paths, and workspace landing page.

## Run locally
1. Install Node.js.
2. In this folder run `npm install`.
3. Run `npm start`.
4. Open `http://localhost:3000`.

## Deploy on Render
Create a **Web Service** connected to this repository. Use:
- Build command: `npm install`
- Start command: `npm start`
- Root directory: leave blank

For live AI responses, add `OPENAI_API_KEY` and `OPENAI_MODEL` as environment variables in the hosting dashboard. Keep the key private. API usage may cost money; have a parent/guardian manage API billing and limits. Without those variables, the assistant remains in demo mode.

This is a starter project, not a finished production platform. It does not yet include user accounts, database-backed storage, full research ingestion, or production security review.
