import { LoginPage } from '../../pageObjects/LoginPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';
import { CartPage } from '../../pageObjects/CartPage';

describe('Inventory - Cart Actions', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  beforeEach(() => {
    loginPage = new LoginPage();
    inventoryPage = new InventoryPage();
    cartPage = new CartPage();
    
    // Login before each test
    cy.loginWithUser('standard_user');
    inventoryPage.verifyInventoryPageIsDisplayed();
  });

  it('should add single item to cart', () => {
    // Act
    inventoryPage.addItemToCart('Sauce Labs Backpack');

    // Assert
    inventoryPage.verifyItemIsInCart('Sauce Labs Backpack');
    inventoryPage.verifyCartBadgeCount(1);
  });

  it('should add multiple items to cart', () => {
    // Act
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.addItemToCart('Sauce Labs Bolt T-Shirt');

    // Assert
    inventoryPage.verifyItemIsInCart('Sauce Labs Backpack');
    inventoryPage.verifyItemIsInCart('Sauce Labs Bike Light');
    inventoryPage.verifyItemIsInCart('Sauce Labs Bolt T-Shirt');
    inventoryPage.verifyCartBadgeCount(3);
  });

  it('should remove item from cart on inventory page', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.verifyCartBadgeCount(1);

    // Act
    inventoryPage.removeItemFromCart('Sauce Labs Backpack');

    // Assert
    inventoryPage.verifyItemIsNotInCart('Sauce Labs Backpack');
    inventoryPage.verifyCartBadgeCount(0);
  });

  it('should update cart badge when adding and removing items', () => {
    // Add first item
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.verifyCartBadgeCount(1);

    // Add second item
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.verifyCartBadgeCount(2);

    // Add third item
    inventoryPage.addItemToCart('Sauce Labs Bolt T-Shirt');
    inventoryPage.verifyCartBadgeCount(3);

    // Remove one item
    inventoryPage.removeItemFromCart('Sauce Labs Bike Light');
    inventoryPage.verifyCartBadgeCount(2);

    // Remove another item
    inventoryPage.removeItemFromCart('Sauce Labs Backpack');
    inventoryPage.verifyCartBadgeCount(1);

    // Remove last item
    inventoryPage.removeItemFromCart('Sauce Labs Bolt T-Shirt');
    inventoryPage.verifyCartBadgeCount(0);
  });

  it('should add all items to cart', () => {
    // Act - Add all 6 items
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.addItemToCart('Sauce Labs Bolt T-Shirt');
    inventoryPage.addItemToCart('Sauce Labs Fleece Jacket');
    inventoryPage.addItemToCart('Sauce Labs Onesie');
    inventoryPage.addItemToCart('Test.allTheThings() T-Shirt (Red)');

    // Assert
    inventoryPage.verifyCartBadgeCount(6);
  });

  it('should navigate to cart page when clicking cart icon', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');

    // Act
    inventoryPage.goToCart();

    // Assert
    cartPage.verifyCartPageIsDisplayed();
  });

  it('should persist cart items after navigation', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');

    // Act
    inventoryPage.goToCart();
    cartPage.continueShopping();

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
    inventoryPage.verifyCartBadgeCount(2);
    inventoryPage.verifyItemIsInCart('Sauce Labs Backpack');
    inventoryPage.verifyItemIsInCart('Sauce Labs Bike Light');
  });

  it('should verify item button text changes after adding to cart', () => {
    const itemName = 'Sauce Labs Backpack';

    // Initial state
    cy.contains('.inventory_item', itemName)
      .find('button')
      .should('have.text', 'Add to cart');

    // After adding
    inventoryPage.addItemToCart(itemName);
    cy.contains('.inventory_item', itemName)
      .find('button')
      .should('have.text', 'Remove');

    // After removing
    inventoryPage.removeItemFromCart(itemName);
    cy.contains('.inventory_item', itemName)
      .find('button')
      .should('have.text', 'Add to cart');
  });

  it('should verify cart is empty by default', () => {
    // Assert
    inventoryPage.verifyCartBadgeCount(0);
  });
});
