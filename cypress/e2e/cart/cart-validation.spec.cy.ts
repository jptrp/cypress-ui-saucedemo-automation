import { LoginPage } from '../../pageObjects/LoginPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';
import { CartPage } from '../../pageObjects/CartPage';

describe('Cart - Validation', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  beforeEach(() => {
    loginPage = new LoginPage();
    inventoryPage = new InventoryPage();
    cartPage = new CartPage();
    
    // Login and navigate to inventory
    cy.loginWithUser('standard_user');
    inventoryPage.verifyInventoryPageIsDisplayed();
  });

  it('should display empty cart message when no items added', () => {
    // Act
    inventoryPage.goToCart();

    // Assert
    cartPage.verifyCartPageIsDisplayed();
    cartPage.verifyCartIsEmpty();
  });

  it('should display correct item in cart after adding from inventory', () => {
    // Arrange
    const itemName = 'Sauce Labs Backpack';
    inventoryPage.addItemToCart(itemName);

    // Act
    inventoryPage.goToCart();

    // Assert
    cartPage.verifyCartPageIsDisplayed();
    cartPage.verifyCartItemCount(1);
    cartPage.verifyItemInCart(itemName);
  });

  it('should display multiple items with correct details', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.addItemToCart('Sauce Labs Bolt T-Shirt');

    // Act
    inventoryPage.goToCart();

    // Assert
    cartPage.verifyCartPageIsDisplayed();
    cartPage.verifyCartItemCount(3);
    cartPage.verifyItemInCart('Sauce Labs Backpack');
    cartPage.verifyItemInCart('Sauce Labs Bike Light');
    cartPage.verifyItemInCart('Sauce Labs Bolt T-Shirt');
  });

  it('should display correct item prices in cart', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');

    // Act
    inventoryPage.goToCart();

    // Assert
    cartPage.verifyCartPageIsDisplayed();
    cartPage.getItemPrice('Sauce Labs Backpack').should('contain.text', '$');
  });

  it('should display quantity as 1 for each item', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');

    // Act
    inventoryPage.goToCart();

    // Assert
    cartPage.verifyItemQuantity('Sauce Labs Backpack', 1);
    cartPage.verifyItemQuantity('Sauce Labs Bike Light', 1);
  });

  it('should remove item from cart', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.goToCart();
    cartPage.verifyCartItemCount(2);

    // Act
    cartPage.removeItem('Sauce Labs Backpack');

    // Assert
    cartPage.verifyCartItemCount(1);
    cartPage.verifyItemNotInCart('Sauce Labs Backpack');
    cartPage.verifyItemInCart('Sauce Labs Bike Light');
  });

  it('should remove all items from cart', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.goToCart();

    // Act
    cartPage.removeItem('Sauce Labs Backpack');
    cartPage.removeItem('Sauce Labs Bike Light');

    // Assert
    cartPage.verifyCartIsEmpty();
  });

  it('should navigate back to inventory with Continue Shopping', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();

    // Act
    cartPage.continueShopping();

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
    cy.url().should('include', '/inventory.html');
  });

  it('should maintain cart badge count sync with cart items', () => {
    // Add items
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.verifyCartBadgeCount(2);

    // Navigate to cart
    inventoryPage.goToCart();
    cartPage.verifyCartItemCount(2);

    // Remove one item
    cartPage.removeItem('Sauce Labs Backpack');
    
    // Go back and verify badge
    cartPage.continueShopping();
    inventoryPage.verifyCartBadgeCount(1);
  });

  it('should display checkout button when cart has items', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');

    // Act
    inventoryPage.goToCart();

    // Assert
    cy.get('[data-test="checkout"]').should('be.visible').and('be.enabled');
  });

  it('should display all cart item details correctly', () => {
    // Arrange
    const items = [
      'Sauce Labs Backpack',
      'Sauce Labs Bike Light',
      'Sauce Labs Bolt T-Shirt'
    ];
    
    items.forEach(item => inventoryPage.addItemToCart(item));

    // Act
    inventoryPage.goToCart();

    // Assert
    cartPage.verifyCartPageIsDisplayed();
    
    // Verify each item has name, price, and quantity
    items.forEach(item => {
      cartPage.verifyItemInCart(item);
      cartPage.getItemPrice(item).should('be.visible');
      cartPage.getItemQuantity(item).should('be.visible').and('have.text', '1');
    });
  });
});
