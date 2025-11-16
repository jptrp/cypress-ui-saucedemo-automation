/**
 * InventoryPage - Page Object Model for Saucedemo Inventory Page
 * Encapsulates all inventory page elements and actions
 */
export class InventoryPage {
  // Element getters
  private get inventoryContainer() {
    return cy.get('.inventory_container');
  }

  private get inventoryItems() {
    return cy.get('.inventory_item');
  }

  private get sortDropdown() {
    return cy.get('[data-test="product-sort-container"]');
  }

  private get shoppingCartBadge() {
    return cy.get('.shopping_cart_badge');
  }

  private get shoppingCartLink() {
    return cy.get('.shopping_cart_link');
  }

  private get burgerMenuButton() {
    return cy.get('#react-burger-menu-btn');
  }

  private get logoutLink() {
    return cy.get('#logout_sidebar_link');
  }

  // Action methods
  /**
   * Verify inventory page is displayed
   */
  verifyInventoryPageIsDisplayed(): void {
    this.inventoryContainer.should('be.visible');
    cy.url().should('include', '/inventory.html');
  }

  /**
   * Get item by name
   * @param itemName - The name of the item to find
   */
  private getItemByName(itemName: string) {
    return cy.contains('.inventory_item', itemName);
  }

  /**
   * Add item to cart by name
   * @param itemName - The name of the item to add
   */
  addItemToCart(itemName: string): void {
    this.getItemByName(itemName)
      .find('button')
      .should('contain.text', 'Add to cart')
      .click();
  }

  /**
   * Remove item from cart by name
   * @param itemName - The name of the item to remove
   */
  removeItemFromCart(itemName: string): void {
    this.getItemByName(itemName)
      .find('button')
      .should('contain.text', 'Remove')
      .click();
  }

  /**
   * Verify item is in cart (button shows "Remove")
   * @param itemName - The name of the item to verify
   */
  verifyItemIsInCart(itemName: string): void {
    this.getItemByName(itemName)
      .find('button')
      .should('contain.text', 'Remove');
  }

  /**
   * Verify item is not in cart (button shows "Add to cart")
   * @param itemName - The name of the item to verify
   */
  verifyItemIsNotInCart(itemName: string): void {
    this.getItemByName(itemName)
      .find('button')
      .should('contain.text', 'Add to cart');
  }

  /**
   * Sort inventory by option
   * @param sortOption - The sort option (az, za, lohi, hilo)
   */
  sortBy(sortOption: 'az' | 'za' | 'lohi' | 'hilo'): void {
    this.sortDropdown.select(sortOption);
  }

  /**
   * Get cart badge count
   * @returns Cypress chainable containing badge count
   */
  getCartBadgeCount() {
    return this.shoppingCartBadge;
  }

  /**
   * Verify cart badge count
   * @param count - The expected count
   */
  verifyCartBadgeCount(count: number): void {
    if (count === 0) {
      this.shoppingCartBadge.should('not.exist');
    } else {
      this.shoppingCartBadge.should('have.text', count.toString());
    }
  }

  /**
   * Click shopping cart to navigate to cart page
   */
  goToCart(): void {
    this.shoppingCartLink.click();
  }

  /**
   * Get all item names in current order
   * @returns Promise array of item names
   */
  getItemNames(): Cypress.Chainable<string[]> {
    return this.inventoryItems
      .find('.inventory_item_name')
      .then(($items) => {
        return $items.map((_, el) => Cypress.$(el).text()).get();
      });
  }

  /**
   * Get all item prices in current order
   * @returns Promise array of item prices as numbers
   */
  getItemPrices(): Cypress.Chainable<number[]> {
    return this.inventoryItems
      .find('.inventory_item_price')
      .then(($prices) => {
        return $prices
          .map((_, el) => parseFloat(Cypress.$(el).text().replace('$', '')))
          .get();
      });
  }

  /**
   * Verify items are sorted alphabetically A-Z
   */
  verifyItemsSortedAZ(): void {
    this.getItemNames().then((names) => {
      const sortedNames = [...names].sort();
      expect(names).to.deep.equal(sortedNames);
    });
  }

  /**
   * Verify items are sorted alphabetically Z-A
   */
  verifyItemsSortedZA(): void {
    this.getItemNames().then((names) => {
      const sortedNames = [...names].sort().reverse();
      expect(names).to.deep.equal(sortedNames);
    });
  }

  /**
   * Verify items are sorted by price low to high
   */
  verifyItemsSortedLowToHigh(): void {
    this.getItemPrices().then((prices) => {
      const sortedPrices = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sortedPrices);
    });
  }

  /**
   * Verify items are sorted by price high to low
   */
  verifyItemsSortedHighToLow(): void {
    this.getItemPrices().then((prices) => {
      const sortedPrices = [...prices].sort((a, b) => b - a);
      expect(prices).to.deep.equal(sortedPrices);
    });
  }

  /**
   * Get item price by name
   * @param itemName - The name of the item
   * @returns Cypress chainable containing price text
   */
  getItemPrice(itemName: string) {
    return this.getItemByName(itemName).find('.inventory_item_price');
  }

  /**
   * Click on item name to view details
   * @param itemName - The name of the item
   */
  clickItemName(itemName: string): void {
    this.getItemByName(itemName).find('.inventory_item_name').click();
  }

  /**
   * Logout from the application
   */
  logout(): void {
    this.burgerMenuButton.click();
    this.logoutLink.should('be.visible').click();
  }
}
