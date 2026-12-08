$ErrorActionPreference = "Stop"

Set-Location $PSScriptRoot

malloyyo lint .
if ($LASTEXITCODE -ne 0) {
    throw "Lint failed."
}

malloyyo dashboard bundle --out docs --title "US Domestic Flight Analytics" --no-serve
if ($LASTEXITCODE -ne 0) {
    throw "Bundle failed."
}

New-Item -ItemType Directory -Path .\docs\evaluation -Force | Out-Null

Copy-Item .\evaluation\evaluation_results.csv .\docs\evaluation\evaluation_results.csv -Force

Copy-Item .\portal\index.html .\docs\index.html -Force

Write-Host "Build completed. Master Dashboard restored." -ForegroundColor Green