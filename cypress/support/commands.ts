/// <reference types="cypress" />

import { LoginPage } from '../pageObjects/LoginPage';

/**
 * Custom Cypress Commands for Saucedemo Application
 */

/**
 * Login command - logs in a user with provided credentials
 * @example cy.login('standard_user', 'secret_sauce')
 */
Cypress.Commands.add('login', (username: string, password: string) => {
  const loginPage = new LoginPage();
  loginPage.visit();
  loginPage.login(username, password);
});

/**
 * Login with fixture data
 * @example cy.loginWithUser('standard_user')
 */
Cypress.Commands.add('loginWithUser', (userType: string) => {
  cy.fixture('users').then((users) => {
    const user = users[userType];
    cy.login(user.username, user.password);
  });
});

/**
 * Clear session and cookies
 */
Cypress.Commands.add('clearSession', () => {
  cy.clearCookies();
  cy.clearLocalStorage();
  cy.window().then((win) => {
    win.sessionStorage.clear();
  });
});

// TypeScript declarations for custom commands
declare global {
  namespace Cypress {
    interface Chainable {
      /**
       * Custom command to login with username and password
       * @example cy.login('standard_user', 'secret_sauce')
       */
      login(username: string, password: string): Chainable<void>;

      /**
       * Custom command to login using fixture user data
       * @example cy.loginWithUser('standard_user')
       */
      loginWithUser(userType: string): Chainable<void>;

      /**
       * Custom command to clear session data
       * @example cy.clearSession()
       */
      clearSession(): Chainable<void>;
    }
  }
}

export {};
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
//
// declare global {
//   namespace Cypress {
//     interface Chainable {
//       login(email: string, password: string): Chainable<void>
//       drag(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       dismiss(subject: string, options?: Partial<TypeOptions>): Chainable<Element>
//       visit(originalFn: CommandOriginalFn, url: string, options: Partial<VisitOptions>): Chainable<Element>
//     }
//   }
// }

export {};
