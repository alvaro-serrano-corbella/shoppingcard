# Test Documentation

## Overview

This project includes comprehensive automated testing using:
- **Unit Tests**: Testing the ShoppingCart class logic in isolation
- **E2E Tests**: Browser automation using Selenium WebDriver for end-to-end user flows
- **Regression Tests**: Critical user journeys to prevent feature breakage

## Setup

### Prerequisites
- Node.js (v18 or higher, tested with v26.1.0)
- Chrome browser (for Selenium E2E tests)

### Installation

```bash
npm install
```

This installs:
- `selenium-webdriver` - Browser automation for E2E tests
- `http-server` - Optional local server for testing

**Note**: Tests use Node.js native test runner (no external test framework needed)

### Chrome WebDriver

Selenium requires ChromeDriver. It will be automatically downloaded when you first run the tests. If you encounter issues:

```bash
npm install -g chromedriver
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Unit Tests Only
```bash
npm run test:unit
```

### Run E2E Tests Only
```bash
npm run test:e2e
```

### Run with Local Server (Optional)
If you prefer to test against a local server instead of file:// URLs:

```bash
# Terminal 1
npm run serve

# Terminal 2 - update appUrl in test file to http://localhost:8080
npm run test:e2e
```

## Test Structure

```
test/
├── unit/
│   └── shoppingCart.test.js     # Unit tests for cart logic
└── e2e/
    └── shoppingCart.e2e.test.js # End-to-end Selenium tests
```

## Unit Tests

**File**: `test/unit/shoppingCart.test.js`

Tests the core ShoppingCart class methods:
- ✓ Initialization (empty cart, zero total, tax rate)
- ✓ Adding items (single, multiple, duplicates)
- ✓ Getting counts
- ✓ Tax calculation (8.25% rate, rounding)
- ✓ Total calculation (subtotal + tax)
- ✓ Clearing cart
- ✓ Edge cases (large quantities, small prices, precision)

**Total**: 25 unit tests

## E2E Tests

**File**: `test/e2e/shoppingCart.e2e.test.js`

Tests user interactions in a real browser:

### Page Load Tests (4 tests)
- ✓ Page loads successfully
- ✓ Header displays correctly
- ✓ All 24 product cards render
- ✓ Cart button is visible

### Add to Cart Tests (7 tests)
- ✓ Single item addition
- ✓ Multiple items addition
- ✓ Subtotal calculation
- ✓ Tax calculation
- ✓ Total calculation
- ✓ Product appears in cart view
- ✓ Same item added multiple times

### Cart Visibility Tests (3 tests)
- ✓ Show cart on button click
- ✓ Hide cart on button click
- ✓ Button text toggles "Show"/"Hide"

### Clear Cart Tests (3 tests)
- ✓ Clears all items with confirmation
- ✓ Resets totals to zero
- ✓ Shows alert for empty cart

### Checkout Form Tests (5 tests)
- ✓ Form displays with items in cart
- ✓ Alert shows for empty cart checkout
- ✓ Cancel button hides form
- ✓ Form validation requires all fields
- ✓ Successful submission clears cart

### Regression Tests (3 tests)
- ✓ Complete purchase flow (add items → checkout → submit)
- ✓ Cart persists during UI navigation
- ✓ Multiple products show correct prices

**Total**: 25 E2E tests

## Test Coverage

### Functional Coverage
- ✅ Product display and rendering
- ✅ Add to cart functionality
- ✅ Cart calculations (subtotal, tax, total)
- ✅ Cart visibility toggle
- ✅ Clear cart with confirmation
- ✅ Checkout button validation
- ✅ Form display and validation
- ✅ Form submission and cart clearing
- ✅ Complete user purchase flow

### Edge Cases Tested
- Empty cart scenarios
- Multiple quantities of same item
- Form validation
- Alert dialogs
- State persistence
- Calculation precision

## Continuous Integration

To integrate with CI/CD pipelines:

```yaml
# Example for GitHub Actions
- name: Run Tests
  run: |
    npm install
    npm test
```

For headless Chrome in CI:
```javascript
// Modify driver initialization in e2e tests
const chrome = require('selenium-webdriver/chrome');
const options = new chrome.Options();
options.addArguments('--headless', '--no-sandbox', '--disable-dev-shm-usage');
driver = await new Builder()
  .forBrowser('chrome')
  .setChromeOptions(options)
  .build();
```

## Troubleshooting

### ChromeDriver version mismatch
```bash
npm install selenium-webdriver@latest
```

### Tests timeout
Increase timeout in `.mocharc.json` or use `this.timeout(20000)` in specific tests.

### File path issues
Ensure `index.html` is in the project root. The E2E tests use `file:///` URLs by default.

## Adding New Tests

### Unit Test Template
```javascript
describe('Feature Name', function() {
  it('should do something specific', function() {
    // Arrange
    const cart = new ShoppingCart();
    
    // Act
    cart.someMethod();
    
    // Assert
    expect(cart.someProperty).to.equal(expectedValue);
  });
});
```

### E2E Test Template
```javascript
it('should interact with UI element', async function() {
  // Find element
  const element = await driver.findElement(By.id('element-id'));
  
  // Interact
  await element.click();
  
  // Assert
  const result = await driver.findElement(By.id('result')).getText();
  expect(result).to.equal('expected');
});
```

## Best Practices

1. **Keep tests independent**: Each test should be able to run in isolation
2. **Use descriptive names**: Test names should clearly state what is being tested
3. **Test one thing**: Each test should verify a single behavior
4. **Clean up**: Use `beforeEach` and `afterEach` hooks to reset state
5. **Handle async**: Always await Selenium operations
6. **Add waits**: Use `driver.sleep()` or `until` conditions for dynamic content

## Maintenance

- Update tests when features change
- Add regression tests for bug fixes
- Keep ChromeDriver updated
- Review test execution time regularly
- Maintain test coverage above 80%
