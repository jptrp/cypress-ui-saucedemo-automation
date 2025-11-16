/**
 * CheckoutPage - Page Object Model for Saucedemo Checkout Pages
 * Encapsulates all checkout page elements and actions (Step 1, Step 2, Complete)
 */
export class CheckoutPage {
  // Step 1: Your Information - Element getters
  private get firstNameInput() {
    return cy.get('[data-test="firstName"]');
  }

  private get lastNameInput() {
    return cy.get('[data-test="lastName"]');
  }

  private get postalCodeInput() {
    return cy.get('[data-test="postalCode"]');
  }

  private get continueButton() {
    return cy.get('[data-test="continue"]');
  }

  private get cancelButton() {
    return cy.get('[data-test="cancel"]');
  }

  private get errorMessage() {
    return cy.get('[data-test="error"]');
  }

  // Step 2: Overview - Element getters
  private get checkoutSummaryItems() {
    return cy.get('.cart_item');
  }

  private get itemTotalLabel() {
    return cy.get('.summary_subtotal_label');
  }

  private get taxLabel() {
    return cy.get('.summary_tax_label');
  }

  private get totalLabel() {
    return cy.get('.summary_total_label');
  }

  private get finishButton() {
    return cy.get('[data-test="finish"]');
  }

  // Complete - Element getters
  private get completeHeader() {
    return cy.get('.complete-header');
  }

  private get completeText() {
    return cy.get('.complete-text');
  }

  private get backHomeButton() {
    return cy.get('[data-test="back-to-products"]');
  }

  // Step 1: Your Information - Action methods
  /**
   * Verify checkout step one page is displayed
   */
  verifyCheckoutStepOneIsDisplayed(): void {
    cy.url().should('include', '/checkout-step-one.html');
    cy.get('.title').should('have.text', 'Checkout: Your Information');
  }

  /**
   * Enter first name
   * @param firstName - The first name to enter
   */
  enterFirstName(firstName: string): void {
    this.firstNameInput.clear().type(firstName);
  }

  /**
   * Enter last name
   * @param lastName - The last name to enter
   */
  enterLastName(lastName: string): void {
    this.lastNameInput.clear().type(lastName);
  }

  /**
   * Enter postal code
   * @param postalCode - The postal code to enter
   */
  enterPostalCode(postalCode: string): void {
    this.postalCodeInput.clear().type(postalCode);
  }

  /**
   * Fill checkout information form
   * @param firstName - The first name
   * @param lastName - The last name
   * @param postalCode - The postal code
   */
  fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): void {
    this.enterFirstName(firstName);
    this.enterLastName(lastName);
    this.enterPostalCode(postalCode);
  }

  /**
   * Click continue button to proceed to step 2
   */
  clickContinue(): void {
    this.continueButton.click();
  }

  /**
   * Click cancel button to return to cart
   */
  clickCancel(): void {
    this.cancelButton.click();
  }

  /**
   * Get error message
   * @returns Cypress chainable containing error message
   */
  getErrorMessage() {
    return this.errorMessage;
  }

  /**
   * Verify error message is displayed
   * @param expectedMessage - The expected error message text
   */
  verifyErrorMessage(expectedMessage: string): void {
    this.errorMessage.should('be.visible').and('contain.text', expectedMessage);
  }

  // Step 2: Overview - Action methods
  /**
   * Verify checkout step two page is displayed
   */
  verifyCheckoutStepTwoIsDisplayed(): void {
    cy.url().should('include', '/checkout-step-two.html');
    cy.get('.title').should('have.text', 'Checkout: Overview');
  }

  /**
   * Get item count in checkout summary
   * @returns Cypress chainable containing item count
   */
  getSummaryItemCount(): Cypress.Chainable<number> {
    return this.checkoutSummaryItems.its('length');
  }

  /**
   * Verify item is in checkout summary
   * @param itemName - The name of the item to verify
   */
  verifyItemInSummary(itemName: string): void {
    cy.contains('.cart_item', itemName).should('exist');
  }

  /**
   * Get item total (subtotal before tax)
   * @returns Cypress chainable containing item total text
   */
  getItemTotal() {
    return this.itemTotalLabel;
  }

  /**
   * Get tax amount
   * @returns Cypress chainable containing tax text
   */
  getTax() {
    return this.taxLabel;
  }

  /**
   * Get total amount (subtotal + tax)
   * @returns Cypress chainable containing total text
   */
  getTotal() {
    return this.totalLabel;
  }

  /**
   * Extract numeric value from price text
   * @param priceText - The price text (e.g., "Item total: $29.99")
   * @returns The numeric value
   */
  private extractPrice(priceText: string): number {
    const match = priceText.match(/\$?(\d+\.\d{2})/);
    return match ? parseFloat(match[1]) : 0;
  }

  /**
   * Verify payment and shipping information is displayed
   */
  verifyPaymentInformationIsDisplayed(): void {
    cy.contains('.summary_info_label', 'Payment Information').should('be.visible');
    cy.contains('.summary_info_label', 'Shipping Information').should('be.visible');
  }

  /**
   * Verify price totals are calculated correctly
   */
  verifyPriceTotals(): void {
    let itemTotal = 0;
    let tax = 0;

    this.getItemTotal()
      .invoke('text')
      .then((text) => {
        itemTotal = this.extractPrice(text);
      });

    this.getTax()
      .invoke('text')
      .then((text) => {
        tax = this.extractPrice(text);
      });

    this.getTotal()
      .invoke('text')
      .then((text) => {
        const total = this.extractPrice(text);
        const expectedTotal = itemTotal + tax;
        expect(total).to.be.closeTo(expectedTotal, 0.01);
      });
  }

  /**
   * Click finish button to complete checkout
   */
  clickFinish(): void {
    this.finishButton.click();
  }

  // Complete - Action methods
  /**
   * Verify checkout complete page is displayed
   */
  verifyCheckoutCompleteIsDisplayed(): void {
    cy.url().should('include', '/checkout-complete.html');
    cy.get('.title').should('have.text', 'Checkout: Complete!');
  }

  /**
   * Verify order complete message
   */
  verifyOrderCompleteMessage(): void {
    this.completeHeader.should('have.text', 'Thank you for your order!');
    this.completeText.should('be.visible');
  }

  /**
   * Click back home button to return to inventory
   */
  clickBackHome(): void {
    this.backHomeButton.click();
  }

  /**
   * Complete full checkout process
   * @param firstName - The first name
   * @param lastName - The last name
   * @param postalCode - The postal code
   */
  completeCheckout(
    firstName: string,
    lastName: string,
    postalCode: string
  ): void {
    this.fillCheckoutInformation(firstName, lastName, postalCode);
    this.clickContinue();
    this.verifyCheckoutStepTwoIsDisplayed();
    this.clickFinish();
    this.verifyCheckoutCompleteIsDisplayed();
  }
}
