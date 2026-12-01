$ErrorActionPreference = "Stop"
Set-Location "E:\antigravity\bright-tech-security"

Write-Host "=== 1. ESLINT CHECK ==="
npm run lint

Write-Host "`n=== 2. START NEXT.JS SERVER ON PORT 3099 ==="
$proc = Start-Process -FilePath "node" -ArgumentList "node_modules\next\dist\bin\next", "start", "-p", "3099" -PassThru -NoNewWindow
Start-Sleep -Seconds 4

$routes = @(
  "/",
  "/about",
  "/cctv-camera-solutions",
  "/ip-camera-solutions",
  "/dvr-and-nvr-systems",
  "/two-way-talk-cameras",
  "/cctv-installation-services",
  "/maintenance-and-support",
  "/our-work",
  "/faq",
  "/contact",
  "/sitemap.xml",
  "/robots.txt"
)

try {
  Write-Host "`n=== 3. VERIFY ALL ROUTES & SECURITY HEADERS ==="
  foreach ($r in $routes) {
    $resp = Invoke-WebRequest -Uri "http://127.0.0.1:3099$r" -UseBasicParsing -TimeoutSec 10
    Write-Host "$r -> HTTP $($resp.StatusCode) (bytes: $($resp.RawContentLength))"
    if ($r -eq "/") {
      Write-Host "  X-Frame-Options: $($resp.Headers['X-Frame-Options'])"
      Write-Host "  X-Content-Type-Options: $($resp.Headers['X-Content-Type-Options'])"
      Write-Host "  Referrer-Policy: $($resp.Headers['Referrer-Policy'])"
      Write-Host "  Permissions-Policy: $($resp.Headers['Permissions-Policy'])"
      $hasJsonLd = $resp.Content -match 'application/ld\+json'
      $hasH1 = $resp.Content -match '<h1'
      Write-Host "  JSON-LD Present: $hasJsonLd | H1 Present: $hasH1"
    }
  }

  Write-Host "`n=== 4. VERIFY CONTACT API VALIDATION ==="
  try {
    Invoke-RestMethod -Uri "http://127.0.0.1:3099/api/contact" -Method POST -ContentType "application/json" -Body '{"name":"A","phone":"123","message":"short"}' | Out-Null
    Write-Host "ERROR: Invalid payload unexpectedly succeeded"
  } catch {
    Write-Host "Invalid payload rejected as expected -> HTTP $($_.Exception.Response.StatusCode.value__)"
  }

  $validResp = Invoke-RestMethod -Uri "http://127.0.0.1:3099/api/contact" -Method POST -ContentType "application/json" -Body '{"name":"Test Client","phone":"01700000000","area":"Faridganj","service":"IP Camera Solutions","message":"Need 4 IP cameras for a shop in Faridganj Bazaar."}'
  Write-Host "Valid payload accepted -> ok=$($validResp.ok) | deliveryStatus=$($validResp.deliveryStatus)"
}
finally {
  Write-Host "`n=== 5. STOP SERVER ==="
  Stop-Process -Id $proc.Id -Force -ErrorAction SilentlyContinue
}
