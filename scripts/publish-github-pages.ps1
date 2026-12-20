$ErrorActionPreference = "Stop"

$Repository = "thebazi/lernwelt"
$Branch = "main"
$Website = "https://thebazi.github.io/lernwelt/"
$GitExe = "C:\Program Files\Git\cmd\git.exe"
$GhExe = "C:\Program Files\GitHub CLI\gh.exe"

$env:PATH = "C:\Program Files\Git\cmd;C:\Program Files\GitHub CLI;$env:PATH"

if (-not (Test-Path $GitExe)) {
    throw "Git wurde nicht gefunden: $GitExe"
}

if (-not (Test-Path $GhExe)) {
    throw "GitHub CLI wurde nicht gefunden: $GhExe"
}

$remoteUrl = & $GitExe remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0 -or $remoteUrl -ne "https://github.com/$Repository.git") {
    throw "Das Repository braucht origin https://github.com/$Repository.git"
}

& $GhExe auth status
if ($LASTEXITCODE -ne 0) {
    throw "Nicht bei GitHub angemeldet. Fuhre gh auth login aus."
}

& $GhExe auth setup-git
if ($LASTEXITCODE -ne 0) {
    throw "Git konnte nicht mit GitHub CLI verbunden werden."
}

& $GitExe diff --check
if ($LASTEXITCODE -ne 0) {
    throw "Der Git-Diff enthalt Fehler."
}

$status = (& $GitExe status --short)
if (-not $status) {
    Write-Host "Keine Anderungen vorhanden."
} else {
    & $GitExe add --all
    if ($LASTEXITCODE -ne 0) {
        throw "Die Anderungen konnten nicht zum Commit vorbereitet werden."
    }

    & $GitExe diff --cached --check
    if ($LASTEXITCODE -ne 0) {
        throw "Der vorgemerkte Git-Diff enthalt Fehler."
    }

    & $GitExe config user.name "thebazi"
    & $GitExe config user.email "thebazi@users.noreply.github.com"

    & $GitExe commit -m "Publiziert Lernwelt-Aenderungen"
    if ($LASTEXITCODE -ne 0) {
        throw "Der Commit konnte nicht erstellt werden."
    }
}

& $GitExe branch -M $Branch
& $GitExe push -u origin $Branch
if ($LASTEXITCODE -ne 0) {
    throw "Der Push auf $Branch ist fehlgeschlagen."
}

$deadline = (Get-Date).AddMinutes(3)
do {
    Start-Sleep -Seconds 10
    $buildJson = & $GhExe api "repos/$Repository/pages/builds/latest"
    $build = $buildJson | ConvertFrom-Json
    Write-Host "GitHub-Pages-Status: $($build.status)"
} while ($build.status -eq "building" -and (Get-Date) -lt $deadline)

if ($build.status -ne "built") {
    throw "Der GitHub-Pages-Build wurde nicht erfolgreich abgeschlossen: $($build.status)"
}

$response = Invoke-WebRequest -Uri $Website -Method Head -UseBasicParsing -TimeoutSec 30
if ($response.StatusCode -lt 200 -or $response.StatusCode -ge 400) {
    throw "Die veroeffentlichte Website antwortet mit HTTP $($response.StatusCode)."
}

Write-Host "Veroeffentlicht: $Website"
