#!/usr/bin/env bash
set -euo pipefail

REPO_NAME="${1:-madebyjoseph-studio-os}"
VISIBILITY="${2:---public}"

echo "=== MADE BY JOSEPH — AUTO-DROP GITHUB INITIALIZER ($REPO_NAME) ==="

if ! command -v git >/dev/null 2>&1; then
  echo "Error: git is not installed."
  exit 1
fi

if [ ! -d ".git" ]; then
  git init -b main
fi

git add .
git commit -m "feat: drop Made by Joseph Studio OS ($REPO_NAME v4.0)" || echo "Nothing new to commit."

if command -v gh >/dev/null 2>&1; then
  echo "Creating/pushing GitHub repository '$REPO_NAME' ($VISIBILITY)..."
  gh repo create "$REPO_NAME" "$VISIBILITY" --source=. --remote=origin --push || git push -u origin main
  echo "SUCCESS: Repo '$REPO_NAME' live on GitHub."
else
  echo "GitHub CLI (gh) not found. Push to your repo with:"
  echo "  git remote add origin https://github.com/<YOUR-USERNAME>/$REPO_NAME.git"
  echo "  git push -u origin main"
fi
