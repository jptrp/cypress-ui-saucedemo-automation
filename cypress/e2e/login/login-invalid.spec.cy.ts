import { LoginPage } from '../../pageObjects/LoginPage';
import { InventoryPage } from '../../pageObjects/InventoryPage';

describe('Login - Invalid Credentials', () => {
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

  it('should display error message with invalid username', () => {
    // Arrange
    const user = users.invalid_user;

    // Act
    loginPage.login(user.username, user.password);

    // Assert
    loginPage.verifyErrorMessage(
      'Username and password do not match any user in this service'
    );
    cy.url().should('not.include', '/inventory.html');
  });

  it('should display error message with wrong password', () => {
    // Arrange
    const validUsername = users.standard_user.username;
    const invalidPassword = 'wrong_password';

    // Act
    loginPage.login(validUsername, invalidPassword);

    // Assert
    loginPage.verifyErrorMessage(
      'Username and password do not match any user in this service'
    );
  });

  it('should display error message with locked_out_user', () => {
    // Arrange
    const user = users.locked_out_user;

    // Act
    loginPage.login(user.username, user.password);

    // Assert
    loginPage.verifyErrorMessage(
      'Epic sadface: Sorry, this user has been locked out'
    );
    cy.url().should('not.include', '/inventory.html');
  });

  it('should display error message with empty username', () => {
    // Arrange
    const password = 'secret_sauce';

    // Act
    loginPage.enterPassword(password);
    loginPage.clickLogin();

    // Assert
    loginPage.verifyErrorMessage('Epic sadface: Username is required');
  });

  it('should display error message with empty password', () => {
    // Arrange
    const username = 'standard_user';

    // Act
    loginPage.enterUsername(username);
    loginPage.clickLogin();

    // Assert
    loginPage.verifyErrorMessage('Epic sadface: Password is required');
  });

  it('should display error message with both fields empty', () => {
    // Act
    loginPage.clickLogin();

    // Assert
    loginPage.verifyErrorMessage('Epic sadface: Username is required');
  });

  it('should close error message when clicking X button', () => {
    // Arrange
    const user = users.invalid_user;
    loginPage.login(user.username, user.password);
    loginPage.verifyErrorMessage(
      'Username and password do not match any user in this service'
    );

    // Act
    loginPage.closeErrorMessage();

    // Assert
    loginPage.getErrorMessage().should('not.exist');
  });

  it('should allow retry after failed login attempt', () => {
    // Arrange
    const invalidUser = users.invalid_user;
    const validUser = users.standard_user;

    // Act - First attempt with invalid credentials
    loginPage.login(invalidUser.username, invalidUser.password);
    loginPage.verifyErrorMessage(
      'Username and password do not match any user in this service'
    );

    // Clear and retry with valid credentials
    loginPage.clearInputs();
    loginPage.login(validUser.username, validUser.password);

    // Assert
    inventoryPage.verifyInventoryPageIsDisplayed();
  });

  it('should maintain login form state after failed attempt', () => {
    // Arrange
    const username = 'test_user';

    // Act
    loginPage.enterUsername(username);
    loginPage.clickLogin();

    // Assert
    loginPage.verifyErrorMessage('Epic sadface: Password is required');
    cy.get('[data-test="username"]').should('have.value', username);
  });

  it('should not allow SQL injection in username field', () => {
    // Arrange
    const sqlInjection = "' OR '1'='1";

    // Act
    loginPage.login(sqlInjection, 'secret_sauce');

    // Assert
    loginPage.verifyErrorMessage(
      'Username and password do not match any user in this service'
    );
    cy.url().should('not.include', '/inventory.html');
  });
});
