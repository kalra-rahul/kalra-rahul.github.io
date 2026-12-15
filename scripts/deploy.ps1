# Build the site and publish it to the `gh-pages` branch.
# Usage:  npm run deploy
$ErrorActionPreference = "Stop"

$repo = Split-Path -Parent $PSScriptRoot
Push-Location $repo
try {
  Write-Host "Building production bundle..." -ForegroundColor Cyan
  npm run build

  $tmp = Join-Path $env:TEMP ("rk-portfolio-deploy-" + [guid]::NewGuid())
  New-Item -ItemType Directory -Path $tmp | Out-Null
  Copy-Item "dist/*" $tmp -Recurse -Force
  New-Item -ItemType File -Path (Join-Path $tmp ".nojekyll") | Out-Null

  git -C $tmp init -q
  git -C $tmp checkout -q -b gh-pages
  git -C $tmp add -A
  git -C $tmp commit -q -m ("Deploy portfolio " + (Get-Date -Format s))

  $url = git -C $repo remote get-url origin
  git -C $tmp remote add origin $url
  Write-Host "Pushing to gh-pages..." -ForegroundColor Cyan
  git -C $tmp push -f origin gh-pages
  Remove-Item $tmp -Recurse -Force

  Write-Host "Done! Live at https://kalra-rahul.github.io/" -ForegroundColor Green
}
finally {
  Pop-Location
}
