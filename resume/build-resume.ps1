# Regenerates public/Ishvar-Jangid-Resume.pdf from resume/resume.html using headless Microsoft Edge.
$root = Split-Path -Parent $PSScriptRoot
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$out  = Join-Path $root "public\Ishvar-Jangid-Resume.pdf"
$src  = ([System.Uri](Join-Path $PSScriptRoot "resume.html")).AbsoluteUri
$prof = Join-Path $env:TEMP "resume-edge-profile"
Start-Process -FilePath $edge -ArgumentList "--headless=new","--disable-gpu","--user-data-dir=`"$prof`"","--no-pdf-header-footer","--print-to-pdf=`"$out`"",$src -Wait
Write-Host "Wrote $out"
