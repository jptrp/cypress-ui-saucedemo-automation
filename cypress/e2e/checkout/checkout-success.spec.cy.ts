import { LoginPage } from '../../pageObjects/LoginPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';
import { CartPage } from '../../pageObjects/CartPage';
import { CheckoutPage } from '../../pageObjects/CheckoutPage';

describe('Checkout - Success Flow', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  beforeEach(() => {
    loginPage = new LoginPage();
    inventoryPage = new InventoryPage();
    cartPage = new CartPage();
    checkoutPage = new CheckoutPage();
    
    // Login and add items to cart
    cy.loginWithUser('standard_user');
    inventoryPage.verifyInventoryPageIsDisplayed();
  });

  it('should complete full checkout process successfully', () => {
    // Arrange - Add item and go to cart
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();
    cartPage.verifyCartPageIsDisplayed();

    // Act - Proceed to checkout
    cartPage.proceedToCheckout();
    
    // Step 1: Fill information
    checkoutPage.verifyCheckoutStepOneIsDisplayed();
    checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    checkoutPage.clickContinue();

    // Step 2: Verify overview
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
    checkoutPage.verifyItemInSummary('Sauce Labs Backpack');
    checkoutPage.clickFinish();

    // Assert - Verify completion
    checkoutPage.verifyCheckoutCompleteIsDisplayed();
    checkoutPage.verifyOrderCompleteMessage();
  });

  it('should display correct item details in checkout overview', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.goToCart();
    cartPage.proceedToCheckout();

    // Act
    checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
    checkoutPage.getSummaryItemCount().should('eq', 2);
    checkoutPage.verifyItemInSummary('Sauce Labs Backpack');
    checkoutPage.verifyItemInSummary('Sauce Labs Bike Light');
  });

  it('should display payment and shipping information', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();
    cartPage.proceedToCheckout();
    checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
    checkoutPage.verifyPaymentInformationIsDisplayed();
  });

  it('should display price summary with tax in checkout overview', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();
    cartPage.proceedToCheckout();
    checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
    checkoutPage.getItemTotal().should('be.visible').and('contain.text', 'Item total:');
    checkoutPage.getTax().should('be.visible').and('contain.text', 'Tax:');
    checkoutPage.getTotal().should('be.visible').and('contain.text', 'Total:');
  });

  it('should return to inventory from checkout complete page', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();
    cartPage.proceedToCheckout();
    checkoutPage.completeCheckout('John', 'Doe', '12345');

    // Act
    checkoutPage.clickBackHome();

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
    cy.url().should('include', '/inventory.html');
  });

  it('should checkout with multiple items successfully', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.addItemToCart('Sauce Labs Bike Light');
    inventoryPage.addItemToCart('Sauce Labs Bolt T-Shirt');
    inventoryPage.goToCart();

    // Act
    cartPage.proceedToCheckout();
    checkoutPage.completeCheckout('Jane', 'Smith', '54321');

    // Assert
    checkoutPage.verifyCheckoutCompleteIsDisplayed();
  });

  it('should accept various postal code formats', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();
    cartPage.proceedToCheckout();

    // Act
    checkoutPage.fillCheckoutInformation('John', 'Doe', 'AB123CD');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
  });

  it('should handle long names in checkout form', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();
    cartPage.proceedToCheckout();

    // Act
    checkoutPage.fillCheckoutInformation(
      'Christopher Alexander',
      'Montgomery-Richardson',
      '12345'
    );
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
  });

  it('should complete checkout with single character names', () => {
    // Arrange
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();
    cartPage.proceedToCheckout();

    // Act
    checkoutPage.fillCheckoutInformation('A', 'B', '1');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
    checkoutPage.clickFinish();
    checkoutPage.verifyCheckoutCompleteIsDisplayed();
  });

  it('should maintain cart contents through checkout flow', () => {
    // Arrange
    const item1 = 'Sauce Labs Backpack';
    const item2 = 'Sauce Labs Bike Light';
    inventoryPage.addItemToCart(item1);
    inventoryPage.addItemToCart(item2);
    inventoryPage.goToCart();
    cartPage.verifyItemInCart(item1);
    cartPage.verifyItemInCart(item2);

    // Act
    cartPage.proceedToCheckout();
    checkoutPage.fillCheckoutInformation('John', 'Doe', '12345');
    checkoutPage.clickContinue();

    // Assert - Items still present in overview
    checkoutPage.verifyItemInSummary(item1);
    checkoutPage.verifyItemInSummary(item2);
  });
});
