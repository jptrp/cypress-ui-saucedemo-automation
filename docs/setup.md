# Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 20.x or higher
- **npm** 10.x or higher
- **Git** (for version control)

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd cypress-ui-saucedemo-automation
```

### 2. Install Dependencies

```bash
npm install
```

This will install:
- Cypress (latest version)
- TypeScript
- ESLint and TypeScript ESLint plugins
- All required type definitions

### 3. Verify Installation

```bash
npx cypress verify
```

## Running Tests

### Interactive Mode (Cypress Test Runner)

Open the Cypress Test Runner with a GUI:

```bash
npm run cy:open
```

This allows you to:
- See tests executing in real-time
- Interactively debug tests
- Select specific tests to run
- Take snapshots at each step

### Headless Mode (CI/CD)

Run all tests headlessly (no GUI):

```bash
npm run cy:run
```

Or use the shorthand:

```bash
npm test
```

### Run Tests in Specific Browsers

```bash
# Chrome
npm run cy:run:chrome

# Firefox
npm run cy:run:firefox

# Edge
npm run cy:run:edge
```

### Run Tests in Headed Mode

Run tests with visible browser (headless=false):

```bash
npm run cy:run:headed
```

Or:

```bash
npm run test:headed
```

### Run Specific Test Suites

```bash
# Login tests only
npm run cy:run:login

# Inventory tests only
npm run cy:run:inventory

# Cart tests only
npm run cy:run:cart

# Checkout tests only
npm run cy:run:checkout
```

### Run Specific Test File

```bash
npx cypress run --spec "cypress/e2e/login/login-valid.spec.cy.ts"
```

## TypeScript Type Checking

Run TypeScript compiler to check for type errors without emitting files:

```bash
npm run type-check
```

## Linting

Run ESLint to check code quality:

```bash
npm run lint
```

## Test Results

### HTML Reports

After running tests, open the HTML report:

```bash
npx cypress open --config-file cypress.config.ts
```

### Videos

Test execution videos are saved in:

```
cypress/videos/
```

### Screenshots

Screenshots from failed tests are saved in:

```
cypress/screenshots/
```

## Debugging

### Using Cypress Debug

Add `.debug()` to your test commands:

```typescript
cy.get('[data-test="username"]').debug().type('standard_user');
```

### Using Console Logs

In Page Objects or tests:

```typescript
cy.log('Custom log message');
```

### Browser DevTools

When running in headed mode or Test Runner, you can:
1. Right-click and select "Inspect"
2. Use browser DevTools as you normally would
3. Set breakpoints using `debugger;` statement

## Configuration

### Environment Variables

Create a `cypress.env.json` file for environment-specific variables:

```json
{
  "apiUrl": "https://api.example.com",
  "customTimeout": 5000
}
```

### Base URL

The base URL is configured in `cypress.config.ts`:

```typescript
export default defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    // ... other config
  },
});
```

## Troubleshooting

### Cypress Binary Not Found

```bash
npx cypress install --force
```

### Port Already in Use

If Cypress fails to start, ensure no other Cypress instances are running:

```bash
# Kill any running Cypress processes
pkill -f cypress
```

### TypeScript Errors

Ensure your IDE is using the workspace TypeScript version:

1. VS Code: `Cmd/Ctrl + Shift + P` → "TypeScript: Select TypeScript Version" → "Use Workspace Version"
2. Run `npm install` to ensure all type definitions are installed

### Test Timeouts

Increase timeouts in `cypress.config.ts`:

```typescript
defaultCommandTimeout: 10000, // 10 seconds
requestTimeout: 10000,
responseTimeout: 10000,
pageLoadTimeout: 30000,
```

## Continuous Integration

This project includes GitHub Actions CI configuration. See `.github/workflows/ci.yml` for details.

### Running Tests in CI

Tests automatically run on:
- Push to `main` branch
- Pull requests to `main` branch

### Viewing CI Results

1. Navigate to the **Actions** tab in your GitHub repository
2. Select the workflow run
3. View test results, screenshots, and videos as artifacts

## Best Practices

1. **Keep Page Objects Clean**: Only add selectors and actions to Page Objects
2. **Use Custom Commands**: For repeated actions across multiple tests
3. **Explicit Waits**: Use `.should()` for dynamic waits instead of fixed `cy.wait()`
4. **Test Independence**: Each test should be able to run independently
5. **Descriptive Test Names**: Use clear, descriptive test names that explain what is being tested

## Additional Resources

- [Cypress Documentation](https://docs.cypress.io)
- [Cypress Best Practices](https://docs.cypress.io/guides/references/best-practices)
- [TypeScript Support](https://docs.cypress.io/guides/tooling/typescript-support)
- [Page Object Model Pattern](https://martinfowler.com/bliki/PageObject.html)
