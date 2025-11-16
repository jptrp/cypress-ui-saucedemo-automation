/**
 * CartPage - Page Object Model for Saucedemo Cart Page
 * Encapsulates all cart page elements and actions
 */
export class CartPage {
  // Element getters
  private get cartItems() {
    return cy.get('.cart_item');
  }

  private get cartItemNames() {
    return cy.get('.inventory_item_name');
  }

  private get cartItemPrices() {
    return cy.get('.inventory_item_price');
  }

  private get cartItemQuantities() {
    return cy.get('.cart_quantity');
  }

  private get checkoutButton() {
    return cy.get('[data-test="checkout"]');
  }

  private get continueShoppingButton() {
    return cy.get('[data-test="continue-shopping"]');
  }

  private get removeButtons() {
    return cy.get('[class*="cart_button"]');
  }

  // Action methods
  /**
   * Verify cart page is displayed
   */
  verifyCartPageIsDisplayed(): void {
    cy.url().should('include', '/cart.html');
    cy.get('.title').should('have.text', 'Your Cart');
  }

  /**
   * Get cart item count
   * @returns Cypress chainable containing cart item count
   */
  getCartItemCount(): Cypress.Chainable<number> {
    return this.cartItems.its('length');
  }

  /**
   * Verify cart item count
   * @param expectedCount - The expected number of items
   */
  verifyCartItemCount(expectedCount: number): void {
    if (expectedCount === 0) {
      this.cartItems.should('not.exist');
    } else {
      this.cartItems.should('have.length', expectedCount);
    }
  }

  /**
   * Get item by name in cart
   * @param itemName - The name of the item to find
   */
  private getCartItemByName(itemName: string) {
    return cy.contains('.cart_item', itemName);
  }

  /**
   * Verify item is in cart
   * @param itemName - The name of the item to verify
   */
  verifyItemInCart(itemName: string): void {
    this.getCartItemByName(itemName).should('exist').and('be.visible');
  }

  /**
   * Verify item is not in cart
   * @param itemName - The name of the item to verify
   */
  verifyItemNotInCart(itemName: string): void {
    cy.contains('.cart_item', itemName).should('not.exist');
  }

  /**
   * Get item price by name
   * @param itemName - The name of the item
   * @returns Cypress chainable containing price element
   */
  getItemPrice(itemName: string) {
    return this.getCartItemByName(itemName).find('.inventory_item_price');
  }

  /**
   * Verify item price
   * @param itemName - The name of the item
   * @param expectedPrice - The expected price (e.g., "$29.99")
   */
  verifyItemPrice(itemName: string, expectedPrice: string): void {
    this.getItemPrice(itemName).should('have.text', expectedPrice);
  }

  /**
   * Get item quantity by name
   * @param itemName - The name of the item
   * @returns Cypress chainable containing quantity element
   */
  getItemQuantity(itemName: string) {
    return this.getCartItemByName(itemName).find('.cart_quantity');
  }

  /**
   * Verify item quantity
   * @param itemName - The name of the item
   * @param expectedQuantity - The expected quantity
   */
  verifyItemQuantity(itemName: string, expectedQuantity: number): void {
    this.getItemQuantity(itemName).should('have.text', expectedQuantity.toString());
  }

  /**
   * Remove item from cart by name
   * @param itemName - The name of the item to remove
   */
  removeItem(itemName: string): void {
    this.getCartItemByName(itemName).find('button').click();
  }

  /**
   * Click checkout button to proceed to checkout
   */
  proceedToCheckout(): void {
    this.checkoutButton.click();
  }

  /**
   * Click continue shopping to return to inventory
   */
  continueShopping(): void {
    this.continueShoppingButton.click();
  }

  /**
   * Get all cart item names
   * @returns Promise array of item names
   */
  getAllItemNames(): Cypress.Chainable<string[]> {
    return this.cartItemNames.then(($items) => {
      return $items.map((_, el) => Cypress.$(el).text()).get();
    });
  }

  /**
   * Get all cart item prices
   * @returns Promise array of prices
   */
  getAllItemPrices(): Cypress.Chainable<string[]> {
    return this.cartItemPrices.then(($prices) => {
      return $prices.map((_, el) => Cypress.$(el).text()).get();
    });
  }

  /**
   * Verify cart is empty
   */
  verifyCartIsEmpty(): void {
    this.cartItems.should('not.exist');
  }

  /**
   * Get total number of items with quantities
   * @returns Total quantity of all items
   */
  getTotalQuantity(): Cypress.Chainable<number> {
    return this.cartItemQuantities.then(($quantities) => {
      let total = 0;
      $quantities.each((_, el) => {
        total += parseInt(Cypress.$(el).text());
      });
      return total;
    });
  }
}
