# GitHub Actions Workflow Management Script (PowerShell)
# This script helps manage and validate the GitHub Actions workflows

param(
    [string]$Command = "menu"
)

$WorkflowsDir = ".github\workflows"
$EcommAppDir = "eCommApp"

Write-Host "🚀 GitHub Actions Workflow Management" -ForegroundColor Green
Write-Host "======================================" -ForegroundColor Green

# Function to check if we're in the right directory
function Test-Directory {
    if (!(Test-Path $WorkflowsDir) -or !(Test-Path $EcommAppDir)) {
        Write-Host "❌ Error: This script must be run from the repository root" -ForegroundColor Red
        Write-Host "   Expected directories: $WorkflowsDir and $EcommAppDir" -ForegroundColor Red
        exit 1
    }
}

# Function to validate workflow syntax
function Test-Workflows {
    Write-Host "📋 Validating workflow files..." -ForegroundColor Yellow
    
    $workflows = Get-ChildItem -Path $WorkflowsDir -Filter "*.yml"
    foreach ($workflow in $workflows) {
        Write-Host "  Checking $($workflow.Name)..." -ForegroundColor Cyan
        
        # Basic YAML syntax check by trying to parse
        try {
            $content = Get-Content $workflow.FullName -Raw
            # Simple check for basic YAML structure
            if ($content -match "^name:" -and $content -match "^on:") {
                Write-Host "    ✅ Basic structure looks good" -ForegroundColor Green
            } else {
                Write-Host "    ⚠️  Missing required fields (name or on)" -ForegroundColor Yellow
            }
        }
        catch {
            Write-Host "    ❌ Error reading file: $($_.Exception.Message)" -ForegroundColor Red
        }
    }
    Write-Host "✅ Workflow validation complete" -ForegroundColor Green
}

# Function to list all workflows
function Show-Workflows {
    Write-Host "📁 Available workflows:" -ForegroundColor Yellow
    
    $workflows = Get-ChildItem -Path $WorkflowsDir -Filter "*.yml"
    foreach ($workflow in $workflows) {
        $name = $workflow.BaseName
        $content = Get-Content $workflow.FullName
        $description = ($content | Where-Object { $_ -match "^name:" } | Select-Object -First 1) -replace "name:\s*", ""
        Write-Host "  • $name - $description" -ForegroundColor Cyan
    }
}

# Function to check Node.js and npm
function Test-Dependencies {
    Write-Host "🔍 Checking dependencies..." -ForegroundColor Yellow
    
    try {
        $nodeVersion = node --version 2>$null
        Write-Host "  ✅ Node.js: $nodeVersion" -ForegroundColor Green
    }
    catch {
        Write-Host "  ❌ Node.js not found" -ForegroundColor Red
    }
    
    try {
        $npmVersion = npm --version 2>$null
        Write-Host "  ✅ npm: $npmVersion" -ForegroundColor Green
    }
    catch {
        Write-Host "  ❌ npm not found" -ForegroundColor Red
    }
    
    if (Test-Path "$EcommAppDir\package.json") {
        Write-Host "  ✅ package.json found" -ForegroundColor Green
    } else {
        Write-Host "  ❌ package.json not found in $EcommAppDir" -ForegroundColor Red
    }
}

# Function to test build locally
function Test-Build {
    Write-Host "🔨 Testing local build..." -ForegroundColor Yellow
    Push-Location $EcommAppDir
    
    try {
        if (!(Test-Path "node_modules")) {
            Write-Host "  Installing dependencies..." -ForegroundColor Cyan
            npm install
        }
        
        Write-Host "  Running linter..." -ForegroundColor Cyan
        npm run lint
        
        Write-Host "  Running tests..." -ForegroundColor Cyan
        npm run test:run
        
        Write-Host "  Building application..." -ForegroundColor Cyan
        npm run build
        
        Write-Host "✅ Local build test complete" -ForegroundColor Green
    }
    catch {
        Write-Host "❌ Build failed: $($_.Exception.Message)" -ForegroundColor Red
    }
    finally {
        Pop-Location
    }
}

# Function to show GitHub Pages setup instructions
function Show-PagesSetup {
    Write-Host "📄 GitHub Pages Setup Instructions:" -ForegroundColor Yellow
    Write-Host "1. Go to your repository on GitHub" -ForegroundColor White
    Write-Host "2. Click 'Settings' tab" -ForegroundColor White
    Write-Host "3. Scroll down to 'Pages' section" -ForegroundColor White
    Write-Host "4. Under 'Source', select 'GitHub Actions'" -ForegroundColor White
    Write-Host "5. The deploy workflow will automatically deploy to Pages" -ForegroundColor White
    Write-Host ""
    Write-Host "📝 Note: The app will be available at:" -ForegroundColor Cyan
    Write-Host "   https://[username].github.io/signant-copilot-demo-lab/" -ForegroundColor White
}

# Function to show security setup instructions
function Show-SecuritySetup {
    Write-Host "🔒 Security Setup Instructions:" -ForegroundColor Yellow
    Write-Host "1. Go to your repository on GitHub" -ForegroundColor White
    Write-Host "2. Click 'Settings' tab" -ForegroundColor White
    Write-Host "3. Go to 'Security & analysis'" -ForegroundColor White
    Write-Host "4. Enable 'Dependency graph'" -ForegroundColor White
    Write-Host "5. Enable 'Dependabot alerts'" -ForegroundColor White
    Write-Host "6. Enable 'Dependabot security updates'" -ForegroundColor White
    Write-Host "7. Go to 'Code security and analysis'" -ForegroundColor White
    Write-Host "8. Enable 'CodeQL analysis'" -ForegroundColor White
}

# Function to show menu
function Show-Menu {
    Write-Host "Available commands:" -ForegroundColor Yellow
    Write-Host "  validate  - Validate workflow YAML syntax" -ForegroundColor White
    Write-Host "  list      - List all available workflows" -ForegroundColor White
    Write-Host "  check     - Check dependencies (Node.js, npm)" -ForegroundColor White
    Write-Host "  test      - Run local build test" -ForegroundColor White
    Write-Host "  pages     - Show GitHub Pages setup instructions" -ForegroundColor White
    Write-Host "  security  - Show security setup instructions" -ForegroundColor White
    Write-Host "  all       - Run all checks and tests" -ForegroundColor White
    Write-Host ""
    Write-Host "Usage: .\manage.ps1 -Command [command]" -ForegroundColor Cyan
}

# Main execution
switch ($Command.ToLower()) {
    "validate" {
        Test-Directory
        Test-Workflows
    }
    "list" {
        Test-Directory
        Show-Workflows
    }
    "check" {
        Test-Directory
        Test-Dependencies
    }
    "test" {
        Test-Directory
        Test-Build
    }
    "pages" {
        Show-PagesSetup
    }
    "security" {
        Show-SecuritySetup
    }
    "all" {
        Test-Directory
        Test-Dependencies
        Test-Workflows
        Show-Workflows
        Test-Build
    }
    default {
        Show-Menu
    }
}