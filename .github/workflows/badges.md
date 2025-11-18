# GitHub Actions Status Badges

Add these badges to your README.md to show the status of your workflows:

## CI Status Badge
```markdown
[![CI](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/ci.yml)
```

## Deploy Status Badge
```markdown
[![Deploy](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/deploy.yml/badge.svg)](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/deploy.yml)
```

## Security Audit Badge
```markdown
[![Security Audit](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/dependency-updates.yml/badge.svg)](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/dependency-updates.yml)
```

## All Badges Combined
```markdown
[![CI](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/ci.yml)
[![Deploy](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/deploy.yml/badge.svg)](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/deploy.yml)
[![Security](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/dependency-updates.yml/badge.svg)](https://github.com/signanthealth-poc/signant-copilot-demo-lab/actions/workflows/dependency-updates.yml)
```

## Usage Instructions

1. Copy the desired badge markdown from above
2. Paste it into your README.md file (typically near the top)
3. The badges will automatically update to reflect the current status of your workflows

## Badge Colors
- 🟢 Green: All workflows passing
- 🔴 Red: One or more workflows failing
- 🟡 Yellow: Workflows running or pending
- ⚫ Gray: No recent runs or workflow disabled