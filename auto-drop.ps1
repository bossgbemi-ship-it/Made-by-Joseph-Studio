param(
  [string]$RepoName = "madebyjoseph-studio-os",
  [string]$Visibility = "--public"
)

Write-Host "=== MADE BY JOSEPH — AUTO-DROP GITHUB INITIALIZER ($RepoName) ===" -ForegroundColor Cyan

if (-not (Test-Path ".git")) {
  git init -b main
}

git add .
git commit -m "feat: drop Made by Joseph Studio OS ($RepoName v4.0)"

if (Get-Command gh -ErrorAction SilentlyContinue) {
  gh repo create $RepoName $Visibility --source=. --remote=origin --push
  if ($LASTEXITCODE -ne 0) { git push -u origin main }
  Write-Host "SUCCESS: Repo '$RepoName' live on GitHub." -ForegroundColor Green
} else {
  Write-Host "GitHub CLI (gh) not found. Push to your repo with:" -ForegroundColor Yellow
  Write-Host "  git remote add origin https://github.com/<YOUR-USERNAME>/$RepoName.git"
  Write-Host "  git push -u origin main"
}
