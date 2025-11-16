/**
 * LoginPage - Page Object Model for Saucedemo Login Page
 * Encapsulates all login page elements and actions
 */
export class LoginPage {
  // Element getters
  private get usernameInput() {
    return cy.get('[data-test="username"]');
  }

  private get passwordInput() {
    return cy.get('[data-test="password"]');
  }

  private get loginButton() {
    return cy.get('[data-test="login-button"]');
  }

  private get errorMessage() {
    return cy.get('[data-test="error"]');
  }

  private get errorButton() {
    return cy.get('[data-test="error-button"]');
  }

  // Action methods
  /**
   * Navigate to the login page
   */
  visit(): void {
    cy.visit('/');
  }

  /**
   * Enter username into the username field
   * @param username - The username to enter
   */
  enterUsername(username: string): void {
    this.usernameInput.clear().type(username);
  }

  /**
   * Enter password into the password field
   * @param password - The password to enter
   */
  enterPassword(password: string): void {
    this.passwordInput.clear().type(password);
  }

  /**
   * Click the login button
   */
  clickLogin(): void {
    this.loginButton.click();
  }

  /**
   * Complete login process with credentials
   * @param username - The username to login with
   * @param password - The password to login with
   */
  login(username: string, password: string): void {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLogin();
  }

  /**
   * Get the error message text
   * @returns Cypress chainable containing error message
   */
  getErrorMessage() {
    return this.errorMessage;
  }

  /**
   * Close the error message
   */
  closeErrorMessage(): void {
    this.errorButton.click();
  }

  /**
   * Verify login page is displayed
   */
  verifyLoginPageIsDisplayed(): void {
    this.usernameInput.should('be.visible');
    this.passwordInput.should('be.visible');
    this.loginButton.should('be.visible');
  }

  /**
   * Verify error message is displayed
   * @param expectedMessage - The expected error message text
   */
  verifyErrorMessage(expectedMessage: string): void {
    this.errorMessage.should('be.visible').and('contain.text', expectedMessage);
  }

  /**
   * Clear all input fields
   */
  clearInputs(): void {
    this.usernameInput.clear();
    this.passwordInput.clear();
  }
}
