# Test Plan

## Document Information

- **Project**: Saucedemo UI Automation
- **Application Under Test**: <https://www.saucedemo.com>
- **Test Framework**: Cypress with TypeScript
- **Test Approach**: End-to-End UI Automation using Page Object Model
- **Last Updated**: 2025

## Test Objectives

### Primary Objectives

1. Validate core user journeys through the Saucedemo e-commerce application
2. Ensure critical business flows function correctly (login, shopping, checkout)
3. Verify error handling and validation messages
4. Maintain high test coverage with automated regression suite
5. Provide fast feedback on application stability

### Success Criteria

- ✅ 20-30 automated UI tests covering critical paths
- ✅ Tests execute successfully in CI/CD pipeline
- ✅ Clear, maintainable test code following POM pattern
- ✅ Comprehensive documentation for test execution and maintenance
- ✅ Fast execution time (< 5 minutes for full suite)

## Scope

### In Scope

- **Login functionality** (valid/invalid credentials, locked users)
- **Inventory management** (sorting, viewing products)
- **Shopping cart operations** (add, remove, validate)
- **Checkout process** (form validation, order completion)
- **Navigation flows** between pages
- **Error message validation**
- **UI element visibility** and state

### Out of Scope

- API-level testing (covered in separate API test suite)
- Performance/load testing
- Security testing (penetration, SQL injection deep testing)
- Mobile native app testing
- Browser compatibility testing (focus on Chrome)
- Accessibility testing (WCAG compliance)
- Visual regression testing

## Test Environment

### Application Details

- **URL**: <https://www.saucedemo.com>
- **Type**: Web application (responsive design)
- **Technology**: React-based e-commerce demo

### Test Credentials

Available test users:

1. **standard_user** - Normal user with full access
2. **locked_out_user** - User locked from system
3. **problem_user** - User with application issues
4. **performance_glitch_user** - User experiencing delays

### Browser Support

**Primary**:

- Chrome (latest)

**Future** (not currently tested):

- Firefox
- Edge
- Safari

### Test Data

- User credentials stored in `cypress/fixtures/users.json`
- Product names and prices are application-dependent
- No test data seeding required (demo app with static data)

## Test Strategy

### Test Types

#### 1. Functional Tests (85%)

Verify application features work as expected.

#### 2. Negative Tests (15%)

Verify error handling and validation.

### Test Levels

#### End-to-End Tests (100%)

Complete user journeys from login to checkout completion.

### Test Design Techniques

1. **Equivalence Partitioning**: Valid/invalid user credentials
2. **Boundary Value Analysis**: Form field min/max lengths
3. **Decision Table**: Checkout field validation combinations
4. **Error Guessing**: Common user mistakes

## Test Cases

### Feature 1: Login

#### TC-LOGIN-001: Valid Login with Standard User

**Objective**: Verify standard user can successfully log in

**Preconditions**: User is on login page

**Test Steps**:

1. Enter username "standard_user"
2. Enter password "secret_sauce"
3. Click Login button

**Expected Result**:

- User is redirected to inventory page
- Inventory items are visible
- URL contains "/inventory.html"

**Priority**: Critical

**Test File**: `login-valid.spec.cy.ts`

---

#### TC-LOGIN-002: Invalid Login with Wrong Password

**Objective**: Verify error message for incorrect password

**Preconditions**: User is on login page

**Test Steps**:

1. Enter valid username "standard_user"
2. Enter invalid password "wrong_password"
3. Click Login button

**Expected Result**:

- Error message displayed: "Username and password do not match"
- User remains on login page
- No navigation occurs

**Priority**: High

**Test File**: `login-invalid.spec.cy.ts`

---

#### TC-LOGIN-003: Locked Out User Login Attempt

**Objective**: Verify locked user cannot log in

**Preconditions**: User is on login page

**Test Steps**:

1. Enter username "locked_out_user"
2. Enter password "secret_sauce"
3. Click Login button

**Expected Result**:

- Error message: "Sorry, this user has been locked out"
- User remains on login page

**Priority**: High

**Test File**: `login-invalid.spec.cy.ts`

---

#### TC-LOGIN-004: Empty Username Field

**Objective**: Verify validation for empty username

**Preconditions**: User is on login page

**Test Steps**:

1. Leave username field empty
2. Enter password "secret_sauce"
3. Click Login button

**Expected Result**:

- Error message: "Username is required"
- Login does not proceed

**Priority**: Medium

**Test File**: `login-invalid.spec.cy.ts`

---

#### TC-LOGIN-005: Empty Password Field

**Objective**: Verify validation for empty password

**Preconditions**: User is on login page

**Test Steps**:

1. Enter username "standard_user"
2. Leave password field empty
3. Click Login button

**Expected Result**:

- Error message: "Password is required"
- Login does not proceed

**Priority**: Medium

**Test File**: `login-invalid.spec.cy.ts`

---

### Feature 2: Inventory

#### TC-INV-001: Sort Products A to Z

**Objective**: Verify products sort alphabetically ascending

**Preconditions**: User is logged in and on inventory page

**Test Steps**:

1. Select "Name (A to Z)" from sort dropdown

**Expected Result**:

- Products are sorted alphabetically A-Z
- Sort dropdown shows "az" value

**Priority**: High

**Test File**: `inventory-sorting.spec.cy.ts`

---

#### TC-INV-002: Sort Products Z to A

**Objective**: Verify products sort alphabetically descending

**Preconditions**: User is logged in and on inventory page

**Test Steps**:

1. Select "Name (Z to A)" from sort dropdown

**Expected Result**:

- Products are sorted alphabetically Z-A
- Sort dropdown shows "za" value

**Priority**: High

**Test File**: `inventory-sorting.spec.cy.ts`

---

#### TC-INV-003: Sort Products by Price Low to High

**Objective**: Verify products sort by price ascending

**Preconditions**: User is logged in and on inventory page

**Test Steps**:

1. Select "Price (low to high)" from sort dropdown

**Expected Result**:

- Products sorted by price ascending
- Lowest price product appears first

**Priority**: High

**Test File**: `inventory-sorting.spec.cy.ts`

---

#### TC-INV-004: Sort Products by Price High to Low

**Objective**: Verify products sort by price descending

**Preconditions**: User is logged in and on inventory page

**Test Steps**:

1. Select "Price (high to low)" from sort dropdown

**Expected Result**:

- Products sorted by price descending
- Highest price product appears first

**Priority**: High

**Test File**: `inventory-sorting.spec.cy.ts`

---

#### TC-INV-005: Add Single Item to Cart

**Objective**: Verify user can add product to cart

**Preconditions**: User is logged in and on inventory page

**Test Steps**:

1. Click "Add to cart" button for "Sauce Labs Backpack"

**Expected Result**:

- Button text changes to "Remove"
- Cart badge shows "1"
- Product added to cart

**Priority**: Critical

**Test File**: `inventory-cart-actions.spec.cy.ts`

---

#### TC-INV-006: Add Multiple Items to Cart

**Objective**: Verify user can add multiple products

**Preconditions**: User is logged in and on inventory page

**Test Steps**:

1. Click "Add to cart" for "Sauce Labs Backpack"
2. Click "Add to cart" for "Sauce Labs Bike Light"
3. Click "Add to cart" for "Sauce Labs Bolt T-Shirt"

**Expected Result**:

- All three buttons show "Remove"
- Cart badge shows "3"
- All products in cart

**Priority**: Critical

**Test File**: `inventory-cart-actions.spec.cy.ts`

---

#### TC-INV-007: Remove Item from Cart

**Objective**: Verify user can remove product from cart

**Preconditions**:

- User is logged in
- "Sauce Labs Backpack" is in cart

**Test Steps**:

1. Click "Remove" button for "Sauce Labs Backpack"

**Expected Result**:

- Button text changes to "Add to cart"
- Cart badge decreases by 1
- Product removed from cart

**Priority**: High

**Test File**: `inventory-cart-actions.spec.cy.ts`

---

### Feature 3: Shopping Cart

#### TC-CART-001: View Empty Cart

**Objective**: Verify empty cart displays correctly

**Preconditions**: User is logged in with empty cart

**Test Steps**:

1. Click cart icon

**Expected Result**:

- Cart page displays
- No items shown
- "Checkout" button visible

**Priority**: Medium

**Test File**: `cart-validation.spec.cy.ts`

---

#### TC-CART-002: Verify Cart Item Details

**Objective**: Verify cart displays item correctly

**Preconditions**:

- User is logged in
- "Sauce Labs Backpack" added to cart

**Test Steps**:

1. Navigate to cart page

**Expected Result**:

- Item name displayed correctly
- Item price displayed
- Item quantity shows "1"
- Item description visible

**Priority**: High

**Test File**: `cart-validation.spec.cy.ts`

---

#### TC-CART-003: Remove Item from Cart Page

**Objective**: Verify item removal from cart page

**Preconditions**:

- User is on cart page
- Cart contains items

**Test Steps**:

1. Click "Remove" button for item

**Expected Result**:

- Item removed from cart
- Cart badge count decreases
- Item no longer visible in cart

**Priority**: High

**Test File**: `cart-validation.spec.cy.ts`

---

#### TC-CART-004: Continue Shopping from Cart

**Objective**: Verify navigation back to inventory

**Preconditions**: User is on cart page

**Test Steps**:

1. Click "Continue Shopping" button

**Expected Result**:

- User returns to inventory page
- Cart contents preserved
- Cart badge shows correct count

**Priority**: Medium

**Test File**: `cart-validation.spec.cy.ts`

---

### Feature 4: Checkout

#### TC-CHK-001: Complete Successful Checkout

**Objective**: Verify full checkout flow completes

**Preconditions**:

- User logged in
- Items in cart

**Test Steps**:

1. Navigate to cart
2. Click "Checkout"
3. Enter First Name: "John"
4. Enter Last Name: "Doe"
5. Enter Postal Code: "12345"
6. Click "Continue"
7. Review order summary
8. Click "Finish"

**Expected Result**:

- Order complete page displayed
- Success message: "Thank you for your order!"
- URL contains "checkout-complete"

**Priority**: Critical

**Test File**: `checkout-success.spec.cy.ts`

---

#### TC-CHK-002: Checkout with Missing First Name

**Objective**: Verify validation for missing first name

**Preconditions**:

- User on checkout information page
- Cart contains items

**Test Steps**:

1. Leave First Name empty
2. Enter Last Name: "Doe"
3. Enter Postal Code: "12345"
4. Click "Continue"

**Expected Result**:

- Error message: "Error: First Name is required"
- User remains on step 1
- No navigation occurs

**Priority**: High

**Test File**: `checkout-negative.spec.cy.ts`

---

#### TC-CHK-003: Checkout with Missing Last Name

**Objective**: Verify validation for missing last name

**Preconditions**: User on checkout information page

**Test Steps**:

1. Enter First Name: "John"
2. Leave Last Name empty
3. Enter Postal Code: "12345"
4. Click "Continue"

**Expected Result**:

- Error message: "Error: Last Name is required"
- User remains on step 1

**Priority**: High

**Test File**: `checkout-negative.spec.cy.ts`

---

#### TC-CHK-004: Checkout with Missing Postal Code

**Objective**: Verify validation for missing postal code

**Preconditions**: User on checkout information page

**Test Steps**:

1. Enter First Name: "John"
2. Enter Last Name: "Doe"
3. Leave Postal Code empty
4. Click "Continue"

**Expected Result**:

- Error message: "Error: Postal Code is required"
- User remains on step 1

**Priority**: High

**Test File**: `checkout-negative.spec.cy.ts`

---

#### TC-CHK-005: Verify Order Summary

**Objective**: Verify checkout overview displays correctly

**Preconditions**:

- User completed step 1 of checkout
- On checkout overview page

**Test Steps**:

1. Verify items displayed
2. Verify item total shown
3. Verify tax displayed
4. Verify total price calculated

**Expected Result**:

- All cart items listed
- Item total matches sum of prices
- Tax amount displayed
- Total = Item total + Tax

**Priority**: High

**Test File**: `checkout-success.spec.cy.ts`

---

#### TC-CHK-006: Cancel Checkout

**Objective**: Verify user can cancel checkout

**Preconditions**: User on checkout step 1

**Test Steps**:

1. Click "Cancel" button

**Expected Result**:

- User returns to cart page
- Cart items preserved
- No checkout data saved

**Priority**: Medium

**Test File**: `checkout-negative.spec.cy.ts`

---

## Test Execution

### Test Execution Schedule

- **On-Demand**: Developers run tests locally before commits
- **Continuous**: Tests run on every push to feature branches
- **Nightly**: Full regression suite runs nightly
- **Pre-Release**: Complete test suite before production deployments

### Entry Criteria

- Application deployed and accessible
- Test environment configured
- Test data available
- No blocking defects

### Exit Criteria

- All test cases executed
- Pass rate > 95% for critical tests
- All critical defects resolved
- Test report generated

### Test Metrics

- **Total Tests**: 28+ automated tests
- **Test Distribution**:
  - Login: 17 tests (7 valid + 10 invalid)
  - Inventory: 16 tests (7 sorting + 9 cart actions)
  - Cart: 11 tests
  - Checkout: 25 tests (10 success + 15 negative)
- **Expected Execution Time**: 3-5 minutes

## Defect Management

### Defect Severity

- **Critical**: Application crash, data loss, security breach
- **High**: Major feature broken, workaround difficult
- **Medium**: Feature partially works, workaround available
- **Low**: Minor issues, cosmetic problems

### Defect Reporting

Defects include:

1. Test case ID
2. Steps to reproduce
3. Expected vs actual result
4. Screenshots/videos
5. Environment details
6. Severity and priority

## Risks and Mitigation

### Risk 1: Application Changes Breaking Tests

**Mitigation**:

- Use Page Object Model for maintainability
- Use data-test attributes instead of fragile selectors
- Regular test maintenance

### Risk 2: Flaky Tests

**Mitigation**:

- Implement automatic retries
- Use explicit waits instead of fixed waits
- Ensure test independence

### Risk 3: Test Environment Unavailability

**Mitigation**:

- Multiple environment URLs
- Fallback to local environment
- Alert on environment issues

## Maintenance Plan

### Regular Activities

- **Weekly**: Review failed tests, update documentation
- **Monthly**: Dependency updates, refactor duplicate code
- **Quarterly**: Comprehensive test review, coverage analysis

### Code Reviews

- All test changes require peer review
- Verify POM pattern compliance
- Check for test independence
- Ensure proper documentation

## Appendices

### Appendix A: Test Data

User credentials and product data detailed in `cypress/fixtures/`

### Appendix B: Test Naming Conventions

- Test files: `feature-scenario.spec.cy.ts`
- Test names: `should [expected behavior] when [condition]`
- Page Objects: `PageNamePage.ts`

### Appendix C: Tools and Resources

- Cypress Documentation: <https://docs.cypress.io>
- Project Repository: [Link to repo]
- CI/CD Dashboard: [Link to Actions]
- Test Reports: [Link to reports]
