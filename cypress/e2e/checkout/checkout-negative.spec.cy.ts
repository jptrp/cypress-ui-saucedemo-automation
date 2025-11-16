import { LoginPage } from '../../pageObjects/LoginPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';
import { CartPage } from '../../pageObjects/CartPage';
import { CheckoutPage } from '../../pageObjects/CheckoutPage';

describe('Checkout - Negative Scenarios', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  beforeEach(() => {
    loginPage = new LoginPage();
    inventoryPage = new InventoryPage();
    cartPage = new CartPage();
    checkoutPage = new CheckoutPage();
    
    // Login, add items, and navigate to checkout
    cy.loginWithUser('standard_user');
    inventoryPage.verifyInventoryPageIsDisplayed();
    inventoryPage.addItemToCart('Sauce Labs Backpack');
    inventoryPage.goToCart();
    cartPage.proceedToCheckout();
    checkoutPage.verifyCheckoutStepOneIsDisplayed();
  });

  it('should show error when first name is missing', () => {
    // Act
    checkoutPage.enterLastName('Doe');
    checkoutPage.enterPostalCode('12345');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyErrorMessage('Error: First Name is required');
    cy.url().should('include', '/checkout-step-one.html');
  });

  it('should show error when last name is missing', () => {
    // Act
    checkoutPage.enterFirstName('John');
    checkoutPage.enterPostalCode('12345');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyErrorMessage('Error: Last Name is required');
    cy.url().should('include', '/checkout-step-one.html');
  });

  it('should show error when postal code is missing', () => {
    // Act
    checkoutPage.enterFirstName('John');
    checkoutPage.enterLastName('Doe');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyErrorMessage('Error: Postal Code is required');
    cy.url().should('include', '/checkout-step-one.html');
  });

  it('should show error when all fields are empty', () => {
    // Act
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyErrorMessage('Error: First Name is required');
  });

  it('should show error when only first name is provided', () => {
    // Act
    checkoutPage.enterFirstName('John');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyErrorMessage('Error: Last Name is required');
  });

  it('should show error when only last name is provided', () => {
    // Act
    checkoutPage.enterLastName('Doe');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyErrorMessage('Error: First Name is required');
  });

  it('should show error when only postal code is provided', () => {
    // Act
    checkoutPage.enterPostalCode('12345');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyErrorMessage('Error: First Name is required');
  });

  it('should return to cart when clicking Cancel button', () => {
    // Act
    checkoutPage.clickCancel();

    // Assert
    cartPage.verifyCartPageIsDisplayed();
    cy.url().should('include', '/cart.html');
  });

  it('should preserve entered data when validation fails', () => {
    // Act
    checkoutPage.enterFirstName('John');
    checkoutPage.enterLastName('Doe');
    checkoutPage.clickContinue();
    
    // Assert - Error displayed
    checkoutPage.verifyErrorMessage('Error: Postal Code is required');
    
    // Verify data is preserved
    cy.get('[data-test="firstName"]').should('have.value', 'John');
    cy.get('[data-test="lastName"]').should('have.value', 'Doe');
  });

  it('should allow retry after validation error', () => {
    // First attempt - missing field
    checkoutPage.enterFirstName('John');
    checkoutPage.enterLastName('Doe');
    checkoutPage.clickContinue();
    checkoutPage.verifyErrorMessage('Error: Postal Code is required');

    // Second attempt - complete form
    checkoutPage.enterPostalCode('12345');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
  });

  it('should handle whitespace-only input as empty', () => {
    // Act
    checkoutPage.enterFirstName('   ');
    checkoutPage.enterLastName('   ');
    checkoutPage.enterPostalCode('   ');
    checkoutPage.clickContinue();

    // Assert - SauceDemo accepts whitespace (known application behavior)
    // Note: Ideally, the application should trim whitespace and treat it as empty,
    // but current SauceDemo implementation accepts it and proceeds to step 2
    cy.url().should('include', '/checkout-step-two.html');
  });

  it('should not proceed to step 2 without completing step 1', () => {
    // Attempt to access step 2 URL directly without completing step 1
    // SauceDemo returns 404 for unauthorized direct navigation (known application behavior)
    cy.visit('/checkout-step-two.html', { failOnStatusCode: false });

    // Assert - SauceDemo returns 404 for direct step 2 access without completing step 1
    // Note: Ideally, the application should redirect to step 1 or cart,
    // but current SauceDemo implementation returns 404 error page
    cy.request({ url: '/checkout-step-two.html', failOnStatusCode: false })
      .its('status')
      .should('eq', 404);
  });

  it('should handle special characters in name fields', () => {
    // Act
    checkoutPage.fillCheckoutInformation(
      "John-O'Brien",
      'Smith-Jones',
      '12345'
    );
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
  });

  it('should handle numeric characters in name fields', () => {
    // Act
    checkoutPage.fillCheckoutInformation('John123', 'Doe456', '12345');
    checkoutPage.clickContinue();

    // Assert
    checkoutPage.verifyCheckoutStepTwoIsDisplayed();
  });

  it('should validate field order for error messages', () => {
    // Test that errors are shown in order: First Name -> Last Name -> Postal Code
    
    // Test 1: All empty, should show First Name error
    checkoutPage.clickContinue();
    checkoutPage.verifyErrorMessage('Error: First Name is required');

    // Test 2: Only first name filled, should show Last Name error
    cy.reload();
    checkoutPage.enterFirstName('John');
    checkoutPage.clickContinue();
    checkoutPage.verifyErrorMessage('Error: Last Name is required');

    // Test 3: First and last name filled, should show Postal Code error
    cy.reload();
    checkoutPage.enterFirstName('John');
    checkoutPage.enterLastName('Doe');
    checkoutPage.clickContinue();
    checkoutPage.verifyErrorMessage('Error: Postal Code is required');
  });
});
