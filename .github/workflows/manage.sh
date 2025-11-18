#!/bin/bash

# GitHub Actions Workflow Management Script
# This script helps manage and validate the GitHub Actions workflows

set -e

WORKFLOWS_DIR=".github/workflows"
ECOMMAPP_DIR="eCommApp"

echo "🚀 GitHub Actions Workflow Management"
echo "======================================"

# Function to check if we're in the right directory
check_directory() {
    if [ ! -d "$WORKFLOWS_DIR" ] || [ ! -d "$ECOMMAPP_DIR" ]; then
        echo "❌ Error: This script must be run from the repository root"
        echo "   Expected directories: $WORKFLOWS_DIR and $ECOMMAPP_DIR"
        exit 1
    fi
}

# Function to validate workflow syntax
validate_workflows() {
    echo "📋 Validating workflow files..."
    
    for workflow in "$WORKFLOWS_DIR"/*.yml; do
        if [ -f "$workflow" ]; then
            echo "  Checking $(basename "$workflow")..."
            # Check if the file has valid YAML syntax
            if command -v yamllint &> /dev/null; then
                yamllint "$workflow" || echo "    ⚠️  YAML validation issues found"
            else
                echo "    ℹ️  yamllint not installed, skipping YAML validation"
            fi
        fi
    done
    echo "✅ Workflow validation complete"
}

# Function to list all workflows
list_workflows() {
    echo "📁 Available workflows:"
    for workflow in "$WORKFLOWS_DIR"/*.yml; do
        if [ -f "$workflow" ]; then
            name=$(basename "$workflow" .yml)
            description=$(grep -m 1 "^name:" "$workflow" | sed 's/name: *//')
            echo "  • $name - $description"
        fi
    done
}

# Function to check Node.js and npm
check_dependencies() {
    echo "🔍 Checking dependencies..."
    
    if command -v node &> /dev/null; then
        echo "  ✅ Node.js: $(node --version)"
    else
        echo "  ❌ Node.js not found"
    fi
    
    if command -v npm &> /dev/null; then
        echo "  ✅ npm: $(npm --version)"
    else
        echo "  ❌ npm not found"
    fi
    
    if [ -f "$ECOMMAPP_DIR/package.json" ]; then
        echo "  ✅ package.json found"
    else
        echo "  ❌ package.json not found in $ECOMMAPP_DIR"
    fi
}

# Function to test build locally
test_build() {
    echo "🔨 Testing local build..."
    cd "$ECOMMAPP_DIR"
    
    if [ ! -d "node_modules" ]; then
        echo "  Installing dependencies..."
        npm install
    fi
    
    echo "  Running linter..."
    npm run lint
    
    echo "  Running tests..."
    npm run test:run
    
    echo "  Building application..."
    npm run build
    
    cd ..
    echo "✅ Local build test complete"
}

# Function to show GitHub Pages setup instructions
show_pages_setup() {
    echo "📄 GitHub Pages Setup Instructions:"
    echo "1. Go to your repository on GitHub"
    echo "2. Click 'Settings' tab"
    echo "3. Scroll down to 'Pages' section"
    echo "4. Under 'Source', select 'GitHub Actions'"
    echo "5. The deploy workflow will automatically deploy to Pages"
    echo ""
    echo "📝 Note: The app will be available at:"
    echo "   https://[username].github.io/signant-copilot-demo-lab/"
}

# Function to show security setup instructions
show_security_setup() {
    echo "🔒 Security Setup Instructions:"
    echo "1. Go to your repository on GitHub"
    echo "2. Click 'Settings' tab"
    echo "3. Go to 'Security & analysis'"
    echo "4. Enable 'Dependency graph'"
    echo "5. Enable 'Dependabot alerts'"
    echo "6. Enable 'Dependabot security updates'"
    echo "7. Go to 'Code security and analysis'"
    echo "8. Enable 'CodeQL analysis'"
}

# Main menu
case "${1:-menu}" in
    "validate")
        check_directory
        validate_workflows
        ;;
    "list")
        check_directory
        list_workflows
        ;;
    "check")
        check_directory
        check_dependencies
        ;;
    "test")
        check_directory
        test_build
        ;;
    "pages")
        show_pages_setup
        ;;
    "security")
        show_security_setup
        ;;
    "all")
        check_directory
        check_dependencies
        validate_workflows
        list_workflows
        test_build
        ;;
    "menu"|*)
        echo "Available commands:"
        echo "  validate  - Validate workflow YAML syntax"
        echo "  list      - List all available workflows"
        echo "  check     - Check dependencies (Node.js, npm)"
        echo "  test      - Run local build test"
        echo "  pages     - Show GitHub Pages setup instructions"
        echo "  security  - Show security setup instructions"
        echo "  all       - Run all checks and tests"
        echo ""
        echo "Usage: $0 [command]"
        ;;
esac