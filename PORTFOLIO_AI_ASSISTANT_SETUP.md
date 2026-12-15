# Portfolio AI assistant setup

The portfolio chat UI calls a Supabase Edge Function. The Gemini API key stays server-side and must never be added to React environment variables or committed to Git.

## 1. Use a dedicated Supabase project

Do not deploy this function into the Saffron & Stone Supabase project. Create or select a separate project for the portfolio assistant.

## 2. Configure the Gemini secret

In the dedicated project's Supabase dashboard, open Edge Functions / Secrets and add:

- `GEMINI_API_KEY`: your Google AI Studio API key
- `GEMINI_MODEL`: optional model override; defaults to `gemini-2.5-flash`

Never put the Gemini key in `.env.local`, React code, GitHub Pages variables, or this repository.

## 3. Deploy the function

From the repository root, with the Supabase CLI installed and authenticated:

```bash
supabase link --project-ref YOUR_PORTFOLIO_PROJECT_REF
supabase secrets set GEMINI_API_KEY=YOUR_GEMINI_API_KEY
supabase functions deploy portfolio-chat --no-verify-jwt
```

The function is public because recruiters visit the portfolio without signing in. It applies request-size limits and uses a fixed portfolio knowledge prompt. Add provider-side quotas and monitoring before sharing widely.

## 4. Configure the React build

Copy `.env.example` to `.env.local` and set:

```env
REACT_APP_PORTFOLIO_CHAT_ENDPOINT=https://YOUR_PORTFOLIO_PROJECT.supabase.co/functions/v1/portfolio-chat
REACT_APP_WHATSAPP_NUMBER=91XXXXXXXXXX
```

The WhatsApp value is optional and must contain the public number with country code, digits only. The portfolio UI already includes email and LinkedIn links.

For GitHub Pages, make `REACT_APP_PORTFOLIO_CHAT_ENDPOINT` and (optionally) `REACT_APP_WHATSAPP_NUMBER` available to the GitHub Actions build environment, then rebuild and deploy. These values are public URLs/contact details, not secrets.
