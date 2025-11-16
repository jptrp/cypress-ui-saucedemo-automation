import { LoginPage } from '../../pageObjects/LoginPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';

describe('Login - Valid Credentials', () => {
  let loginPage: LoginPage;
  let inventoryPage: InventoryPage;
  let users: any;

  before(() => {
    cy.fixture('users').then((data) => {
      users = data;
    });
  });

  beforeEach(() => {
    loginPage = new LoginPage();
    inventoryPage = new InventoryPage();
    loginPage.visit();
  });

  it('should successfully login with standard_user credentials', () => {
    // Arrange
    const user = users.standard_user;

    // Act
    loginPage.login(user.username, user.password);

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
    cy.url().should('include', '/inventory.html');
  });

  it('should successfully login using custom command', () => {
    // Act
    cy.loginWithUser('standard_user');

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
  });

  it('should display all inventory items after successful login', () => {
    // Arrange
    const user = users.standard_user;

    // Act
    loginPage.login(user.username, user.password);

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
    cy.get('.inventory_item').should('have.length.gt', 0);
  });

  it('should successfully login with problem_user credentials', () => {
    // Arrange
    const user = users.problem_user;

    // Act
    loginPage.login(user.username, user.password);

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
  });

  it('should successfully login with performance_glitch_user credentials', () => {
    // Arrange
    const user = users.performance_glitch_user;

    // Act
    loginPage.login(user.username, user.password);

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
  });

  it('should maintain session after page refresh', () => {
    // Arrange
    const user = users.standard_user;
    loginPage.login(user.username, user.password);
    inventoryPage.verifyInventoryPageIsDisplayed();

    // Act
    cy.reload();

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
    cy.url().should('include', '/inventory.html');
  });

  it('should successfully logout after login', () => {
    // Arrange
    const user = users.standard_user;
    loginPage.login(user.username, user.password);
    inventoryPage.verifyInventoryPageIsDisplayed();

    // Act
    inventoryPage.logout();

    // Assert
    loginPage.verifyLoginPageIsDisplayed();
    cy.url().should('not.include', '/inventory.html');
  });
});
