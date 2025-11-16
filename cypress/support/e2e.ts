// ***********************************************************
// This example support/e2e.ts is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands';

// Global before hook - runs once before all tests
before(() => {
  cy.log('Starting Cypress Test Suite');
});

// Global beforeEach hook - runs before each test
beforeEach(() => {
  // Clear cookies and local storage before each test
  cy.clearCookies();
  cy.clearLocalStorage();
});

// Global afterEach hook - runs after each test
afterEach(() => {
  // Log test completion
  cy.log('Test completed');
});

// Global error handler
Cypress.on('uncaught:exception', (err, runnable) => {
  // Returning false here prevents Cypress from failing the test
  // Add specific error handling logic if needed
  console.error('Uncaught exception:', err.message);
  return false;
});
