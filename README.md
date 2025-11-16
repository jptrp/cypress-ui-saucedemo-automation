# Cypress UI Saucedemo Automation

UI automation testing for Saucedemo using Cypress.

## Prerequisites

- Node.js 20.x
- npm or yarn

## Installation

```bash
npm install
```

## Running Tests

```bash
# Open Cypress Test Runner (interactive mode)
npm run cy:open

# Run all tests headlessly
npm run cy:run

# Run tests in Chrome
npm run cy:run:chrome

# Run tests in Firefox
npm run cy:run:firefox

# Run tests in headed mode
npm run cy:run:headed
```

## Project Structure

```
├── cypress/
│   ├── e2e/           # Test files
│   ├── fixtures/      # Test data
│   ├── support/       # Custom commands and utilities
│   └── downloads/     # Downloaded files
├── cypress.config.ts  # Cypress configuration
└── package.json       # Project dependencies
```

## Branching Strategy

- Main branch: `main`
- Feature branches: `feat/<short-name>`
  - Example: `feat/initial-setup`, `feat/ci-pipeline`

## Commit Conventions

- `feat:` - New features/tests
- `docs:` - Documentation changes
- `ci:` - CI changes
- `chore:` - Config/tooling
- `fix:` - Bug/failing test fixes

## Application Under Test

- Base URL: <https://www.saucedemo.com>
- Demo e-commerce website with various user scenarios
