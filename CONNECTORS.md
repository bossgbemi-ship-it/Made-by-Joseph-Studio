# Connect `madebyjoseph-studio-os` to Gemini

Once `madebyjoseph-studio-os` is pushed to GitHub (`<your-github-username>/madebyjoseph-studio-os`), connect it once so Gemini enforces your studio rules automatically across every session.

## 1. Gemini Web App (Use Right Now in This Chat)
1. **Enable GitHub in Gemini:**
   - Open `gemini.google.com` -> **Settings / Customization -> Connected Apps (Connectors)** -> toggle **GitHub** ON and link your GitHub account.
   - *(Tip for Private Repos)*: Also install the **Google Integrations** GitHub App at `https://github.com/apps/google-integrations/installations/new` and grant access to `madebyjoseph-studio-os` (and your project repos), or keep `madebyjoseph-studio-os` **Public** (it holds zero secrets) so Gemini reads it with zero friction.
2. **Import into Any Chat:**
   - Click **`+` (Add file) -> Import code** -> select `https://github.com/<your-github-username>/madebyjoseph-studio-os` (or any project repo).
   - Paste the master prompt from `STUDIO-BOOTSTRAP-PROMPT.md`. Gemini immediately loads `AGENTS.md`, `GEMINI.md`, `constitution/`, and `skills/`.

## 2. Gemini CLI (Terminal / Local Machine)
```bash
git clone https://github.com/<your-github-username>/madebyjoseph-studio-os.git ~/.made-by-joseph/madebyjoseph-studio-os
cp ~/.made-by-joseph/madebyjoseph-studio-os/AGENTS.md ./AGENTS.md
cp ~/.made-by-joseph/madebyjoseph-studio-os/GEMINI.md ./GEMINI.md
gemini
```
