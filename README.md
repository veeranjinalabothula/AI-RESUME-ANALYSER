# Resume Insight

A full-stack resume review tool inspired by the feature set of the public AI Resume Analyzer project. This is an independent implementation; it does not include that project's source code or assets.

## What it does

- Accepts resume text or PDF uploads and an optional job description.
- Produces an ATS-style score, section checks, matched and missing keywords, and actionable suggestions.
- Uses OpenAI when configured; otherwise uses a transparent local scoring engine.
- Includes demo mode, browser-local analysis history, and optional JWT accounts with MongoDB-backed history.
- Supports exporting an analysis as a printable PDF from the browser.

## Requirements

- Node.js 20.19+ or 22.12+
- npm
- MongoDB and an OpenAI API key are optional. Without them, the API still runs in demo mode with local scoring. Authentication and server-side history require MongoDB.

## Run locally

```powershell
npm install
npm install --prefix server
npm install --prefix client
Copy-Item server\.env.example server\.env
npm run dev
```

Open the Vite URL printed in the terminal (normally `http://localhost:5173`). You can analyze a resume immediately without creating an account.

## Deploy a live demo

The app runs as two Vercel Services under one deployment URL: the React frontend is served as a static build, and `/api/*` requests are routed to the Express API.

1. Import this repository into Vercel and keep the project root at the repository root. Vercel reads `vercel.json` for the install, build, and output settings.
2. Deploy without environment variables for demo mode. The analyzer uses local scoring; accounts and saved history stay disabled.
3. Optionally add `MONGODB_URI` and a random `JWT_SECRET` of at least 32 characters to enable accounts and saved history. Add `OPENAI_API_KEY` to enable AI-generated analysis. Set these only as server environment variables in Vercel, never as `VITE_` variables.
4. The API health check is available at `<Vercel deployment URL>/api/health`.

Resume PDFs must be 4 MB or smaller on Vercel to stay within the serverless request-size limit. Never put MongoDB credentials, JWT secrets or OpenAI keys in frontend variables or source control.

## Publish a demo video

Record a short walkthrough of the deployed app: open the analyzer, enter sample (non-personal) resume text and a job description, run the review, then show the score, keywords and suggestions. Upload the recording to YouTube and choose **Unlisted** or **Public**. The share URL YouTube provides is the demo video link; it cannot be created until the recording is uploaded.

## Configuration

Edit `server/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=
JWT_SECRET=
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4o-mini
```

Set `MONGODB_URI` to enable registration, login and cross-device saved history. Generate a unique `JWT_SECRET` with at least 32 random characters before enabling accounts. In PowerShell, generate one with:

```powershell
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Copy the output into `server/.env`. The server refuses to start with a missing or known example JWT secret when MongoDB is enabled. Set `OPENAI_API_KEY` to enable AI-generated analysis. Keep secrets in the server environment; never put them in the frontend. The analysis API allows 10 requests per 15 minutes per IP when OpenAI is configured, or 30 when using local scoring.

## Project layout

```text
client/                 React + Vite application
  src/
    components/         Shared app interface
    lib/                API client and local demo analyzer
    App.jsx              Main analysis, history and account flows
    styles.css           Responsive visual system
server/
  src/
    config/              Optional MongoDB connection
    middleware/          Authentication and request validation
    models/              User and analysis schemas
    routes/              Auth and analysis API endpoints
    services/            PDF extraction and resume scoring
```

## API

- `GET /api/health`
- `POST /api/analyze` (JSON `{ resumeText, jobDescription }` or multipart `resume` and `jobDescription`)
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/analyses` (Bearer token)
- `DELETE /api/analyses/:id` (Bearer token)

PDFs are parsed in memory, size-limited, and are not stored. Demo analyses stay in the browser. Account history is stored only when MongoDB is configured and the user is signed in.
