# Portfolio AI assistant setup

The portfolio chat UI calls the dedicated Supabase Edge Function below. The Gemini API key stays server-side and is never added to React environment variables or committed to Git.

## Supabase project

- Project: `tanshi-portfolio-ai`
- Project ref: `wttaesvqoqwbnlcnwavz`
- Region: Mumbai (`ap-south-1`)
- Edge Function: `portfolio-chat`
- Function URL: https://wttaesvqoqwbnlcnwavz.supabase.co/functions/v1/portfolio-chat

The function has been deployed and is active. It uses Gemini `gemini-2.5-flash` by default, limits message size and conversation history, includes basic per-instance rate limiting, and only exposes portfolio information.

## Required one-time secret setup

Open the [Edge Function secrets page](https://supabase.com/dashboard/project/wttaesvqoqwbnlcnwavz/functions/secrets) and add:

- `GEMINI_API_KEY`: your Google AI Studio API key
- `GEMINI_MODEL`: optional; set to `gemini-2.5-flash` or another supported Gemini model

Save the secrets. Do not send the Gemini API key in this chat, put it in `.env.local`, React code, GitHub Actions, or this repository.

Until `GEMINI_API_KEY` is configured, the function deliberately returns a setup message rather than exposing any key or failing silently.

## Frontend configuration

The GitHub Pages workflow now injects the public function URL and WhatsApp contact number during the React build. The local `.env.example` also contains the same values for local development.

- Chat endpoint: `https://wttaesvqoqwbnlcnwavz.supabase.co/functions/v1/portfolio-chat`
- WhatsApp: `+91 7817822675`

These are public configuration values, not secrets. The GitHub Actions workflow will rebuild the site on the next push.

## Security notes

The function is public because portfolio visitors do not sign in. It validates request size, caps message/history length, uses a fixed portfolio knowledge prompt, and has basic in-memory per-instance rate limiting. Add provider-side Gemini quotas and monitor function usage before promoting the assistant widely. No Supabase service-role or secret key is placed in the browser.
