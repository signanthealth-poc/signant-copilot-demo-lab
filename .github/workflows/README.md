# GitHub Actions Workflows

This directory contains GitHub Actions workflows that automate various aspects of the development lifecycle for The Daily Harvest e-commerce application.

## Workflows Overview

### 1. CI Workflow (`ci.yml`)
**Triggers:** Push to `main`/`development` branches, Pull requests to `main`

**Jobs:**
- **Test and Lint**: Runs ESLint and Vitest tests with coverage
- **Build**: Builds the application and uploads artifacts
- **Security Scan**: Runs npm audit and CodeQL analysis

**Key Features:**
- Uses Node.js 18
- Caches npm dependencies for faster builds
- Uploads test coverage to Codecov
- Stores build artifacts for 7 days

### 2. Deploy Workflow (`deploy.yml`)
**Triggers:** Push to `main` branch, Manual dispatch

**Jobs:**
- **GitHub Pages**: Deploys to GitHub Pages (enabled by default)
- **Azure Static Web Apps**: Deploys to Azure (disabled by default)

**Configuration:**
- Requires GitHub Pages to be enabled in repository settings
- Azure deployment requires `AZURE_STATIC_WEB_APPS_API_TOKEN` secret

### 3. Pull Request Checks (`pr-checks.yml`)
**Triggers:** Pull request events (opened, synchronized, reopened)

**Jobs:**
- **PR Quality Checks**: Runs linting, tests, and build
- **Bundle Size Check**: Analyzes and reports bundle sizes
- **Accessibility Check**: Runs axe-core accessibility tests

**Features:**
- Comments on PRs with build status
- Generates bundle size reports in job summary
- Validates accessibility compliance

### 4. Dependency Updates (`dependency-updates.yml`)
**Triggers:** Weekly schedule (Mondays at 9 AM UTC), Manual dispatch

**Jobs:**
- **Update Dependencies**: Updates npm packages and creates PR
- **Security Audit**: Checks for vulnerabilities and creates issues

**Automation:**
- Creates automated PRs for dependency updates
- Opens GitHub issues for security vulnerabilities
- Runs against `development` branch

## Setup Requirements

### Repository Settings
1. **GitHub Pages**: Enable Pages in repository settings for deployment
2. **Branch Protection**: Configure protection rules for `main` branch
3. **Secrets**: Add required secrets for external services

### Required Secrets
- `AZURE_STATIC_WEB_APPS_API_TOKEN`: For Azure deployment (if enabled)
- `CODECOV_TOKEN`: For coverage reporting (optional but recommended)

### Permissions
The workflows use the default `GITHUB_TOKEN` with these permissions:
- `contents: read` - Read repository contents
- `pages: write` - Deploy to GitHub Pages
- `id-token: write` - OIDC token for secure deployments
- `issues: write` - Create issues for security alerts

## Customization

### Environment Variables
- `NODE_VERSION`: Currently set to '18', can be updated for all workflows
- Application directory is hardcoded to `eCommApp/`

### Enabling Azure Deployment
1. Set up Azure Static Web App
2. Add `AZURE_STATIC_WEB_APPS_API_TOKEN` to repository secrets
3. Change `if: false` to `if: true` in the deploy workflow

### Modifying Schedules
- Dependency updates: Modify cron expression in `dependency-updates.yml`
- Add new scheduled workflows as needed

## Branch Strategy

The workflows assume this branching strategy:
- `main`: Production-ready code, triggers deployments
- `development`: Integration branch for feature development
- Feature branches: Create PRs to `development` or `main`

## Monitoring

### Workflow Status
- Check Actions tab in GitHub repository
- Review workflow run summaries and logs
- Monitor artifact uploads and deployments

### Notifications
- Failed workflows will show in repository badges
- Security issues create GitHub issues automatically
- PR checks comment directly on pull requests

## Troubleshooting

### Common Issues
1. **Build Failures**: Check Node.js version compatibility
2. **Test Failures**: Ensure all tests pass locally first
3. **Deployment Issues**: Verify repository settings and secrets
4. **Permission Errors**: Check workflow permissions in repository settings

### Debug Tips
- Use `workflow_dispatch` triggers for manual testing
- Add debug steps with `run: env` to check environment variables
- Review workflow logs for detailed error messages
- Test workflows on feature branches before merging

## Best Practices

1. **Keep workflows DRY**: Use composite actions for repeated steps
2. **Secure secrets**: Never log or expose sensitive information
3. **Optimize performance**: Use caching and parallelization
4. **Monitor resource usage**: Be mindful of GitHub Actions minutes
5. **Document changes**: Update this README when modifying workflows