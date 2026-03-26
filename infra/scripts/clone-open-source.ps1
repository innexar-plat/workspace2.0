param(
  [string]$BaseDir = "c:\ideias\workspace\vendor"
)

$ErrorActionPreference = "Stop"

$repositories = @(
  @{ Name = "evolution-api"; Url = "https://github.com/EvolutionAPI/evolution-api.git"; Branch = "main" },
  @{ Name = "n8n"; Url = "https://github.com/n8n-io/n8n.git"; Branch = "master" },
  @{ Name = "chatwoot"; Url = "https://github.com/chatwoot/chatwoot.git"; Branch = "develop" },
  @{ Name = "suitecrm-core"; Url = "https://github.com/salesagility/SuiteCRM-Core.git"; Branch = "main" },
  @{ Name = "litellm"; Url = "https://github.com/BerriAI/litellm.git"; Branch = "main" }
)

New-Item -ItemType Directory -Path $BaseDir -Force | Out-Null

foreach ($repo in $repositories) {
  $targetPath = Join-Path $BaseDir $repo.Name

  if (Test-Path $targetPath) {
    Write-Host "[skip] $($repo.Name) already exists at $targetPath"
    continue
  }

  Write-Host "[clone] $($repo.Name) ($($repo.Branch))"
  git clone --depth 1 --branch $repo.Branch $repo.Url $targetPath
}

Write-Host "Done. Repositories are available at $BaseDir"
