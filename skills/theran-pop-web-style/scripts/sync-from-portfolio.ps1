param(
  [string]$PortfolioRoot = "C:\Users\heran\Coding\heran-portfolio-new"
)

$ErrorActionPreference = "Stop"

$skillRoot = Split-Path -Parent $PSScriptRoot
$uiTarget = Join-Path $skillRoot "resources\ui"
$refTarget = Join-Path $skillRoot "references"

New-Item -ItemType Directory -Force -Path $uiTarget | Out-Null
New-Item -ItemType Directory -Force -Path $refTarget | Out-Null

$uiSource = Join-Path $PortfolioRoot "src\components\ui"
Get-ChildItem -Path $uiSource -File | ForEach-Object {
  Copy-Item -Path $_.FullName -Destination (Join-Path $uiTarget $_.Name) -Force
}

$docSource = Join-Path $PortfolioRoot "neo_pop_tactile_design_system.md"
$docTarget = Join-Path $refTarget "design-system.md"
$docContent = Get-Content -Path $docSource -Raw
$docContent = $docContent -replace 'exporting into a reusable `/mystyle` skill & GitHub reference', 'the reusable `/theran-pop-web-style` plugin & skill'
$docContent = $docContent -replace '\*\*Stage 2 \(`/mystyle` skill\)\*\*: Package this canonical `src/components/ui/` kit \+ `globals\.css` tokens \+ these 10 rules into a global `/mystyle` skill pulling the latest files from GitHub/local repo for new React/Next\.js apps\.', '**Stage 2 (`/theran-pop-web-style` plugin & skill)**: Packages the canonical `src/components/ui/` kit (with offline snapshot in `resources/ui/`) + `globals.css` tokens + these 10 rules into a reusable plugin/skill pulling the latest files from GitHub/local repo for new React/Next.js apps.'
Set-Content -Path $docTarget -Value $docContent -NoNewline

$globalsSource = Join-Path $PortfolioRoot "src\app\globals.css"
$globalsContent = Get-Content -Path $globalsSource -Raw

# Strip portfolio-specific desktop windowing/floaty rules while keeping tokens, scrollbar, and component keyframes
$portableCss = $globalsContent -replace '(?s)/\*\s*Smooth color transitions for interactive elements\s*\*/.*?@keyframes wave-drift', '@keyframes wave-drift'
$portableCss = $portableCss -replace '(?s)\r?\n@keyframes float-bob \{.*$', ''

$tokensOut = Join-Path $skillRoot "resources\tokens-and-scrollbar.css"
Set-Content -Path $tokensOut -Value ($portableCss.Trim() + "`n") -NoNewline

Write-Host "Synced UI kit, portable tokens-and-scrollbar.css, and design-system.md from $PortfolioRoot"
