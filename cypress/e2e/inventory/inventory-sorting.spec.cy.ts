import { LoginPage } from '../../pageObjects/LoginPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';

describe('Inventory - Sorting', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;

  beforeEach(() => {
    loginPage = new LoginPage();
    inventoryPage = new InventoryPage();
    
    // Login before each test
    cy.loginWithUser('standard_user');
    inventoryPage.verifyInventoryPageIsDisplayed();
  });

  it('should sort inventory items A to Z by default', () => {
    // Assert - Default sort should be A-Z
    cy.get('[data-test="product-sort-container"]').should('have.value', 'az');
    inventoryPage.verifyItemsSortedAZ();
  });

  it('should sort inventory items Z to A', () => {
    // Act
    inventoryPage.sortBy('za');

    // Assert
    cy.get('[data-test="product-sort-container"]').should('have.value', 'za');
    inventoryPage.verifyItemsSortedZA();
  });

  it('should sort inventory items by price low to high', () => {
    // Act
    inventoryPage.sortBy('lohi');

    // Assert
    cy.get('[data-test="product-sort-container"]').should('have.value', 'lohi');
    inventoryPage.verifyItemsSortedLowToHigh();
  });

  it('should sort inventory items by price high to low', () => {
    // Act
    inventoryPage.sortBy('hilo');

    // Assert
    cy.get('[data-test="product-sort-container"]').should('have.value', 'hilo');
    inventoryPage.verifyItemsSortedHighToLow();
  });

  it('should maintain sort order after adding item to cart', () => {
    // Arrange
    inventoryPage.sortBy('hilo');

    // Act
    inventoryPage.addItemToCart('Sauce Labs Backpack');

    // Assert
    inventoryPage.verifyItemsSortedHighToLow();
    cy.get('[data-test="product-sort-container"]').should('have.value', 'hilo');
  });

  it('should be able to change sort order multiple times', () => {
    // Act & Assert - Sort A-Z
    inventoryPage.sortBy('az');
    inventoryPage.verifyItemsSortedAZ();

    // Act & Assert - Sort Z-A
    inventoryPage.sortBy('za');
    inventoryPage.verifyItemsSortedZA();

    // Act & Assert - Sort Low to High
    inventoryPage.sortBy('lohi');
    inventoryPage.verifyItemsSortedLowToHigh();

    // Act & Assert - Sort High to Low
    inventoryPage.sortBy('hilo');
    inventoryPage.verifyItemsSortedHighToLow();

    // Act & Assert - Sort back to A-Z
    inventoryPage.sortBy('az');
    inventoryPage.verifyItemsSortedAZ();
  });

  it('should display all 6 inventory items regardless of sort order', () => {
    const expectedItemCount = 6;

    // Check default sort
    cy.get('.inventory_item').should('have.length', expectedItemCount);

    // Check Z-A sort
    inventoryPage.sortBy('za');
    cy.get('.inventory_item').should('have.length', expectedItemCount);

    // Check Low to High sort
    inventoryPage.sortBy('lohi');
    cy.get('.inventory_item').should('have.length', expectedItemCount);

    // Check High to Low sort
    inventoryPage.sortBy('hilo');
    cy.get('.inventory_item').should('have.length', expectedItemCount);
  });
});
