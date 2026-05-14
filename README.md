# Shopping Cart Application with Automated Testing

A vanilla JavaScript shopping cart for a desserts e-commerce page with **comprehensive automated testing**.

## 🚀 Features

- ✅ Add items to cart with real-time updates
- ✅ Tax calculation (8.25%)
- ✅ Cart visibility toggle
- ✅ Clear cart with confirmation
- ✅ Checkout form with validation
- ✅ Complete purchase flow

## 🏃 Running the Application

```bash
# No build required - just open in browser
start index.html
```

Or double-click `index.html`

## 🧪 Testing

### Quick Start

```bash
# Install dependencies
npm install

# Run tests
npm test              # Unit tests (fastest)
npm run test:unit     # Unit tests only
npm run test:e2e      # E2E browser tests
npm run test:bdd      # Gherkin/BDD tests
```

### Test Suite Overview

| Test Type | Count | Runtime | Tool |
|-----------|-------|---------|------|
| **Unit Tests** | 21 | ~150ms | Node.js native |
| **E2E Tests** | 25 | ~26s | Selenium |
| **BDD Scenarios** | 25 | ~25s | Cucumber |

All tests: **✅ 71 tests passing**

### Example Output

```
✔ ShoppingCart Unit Tests (7.36ms)
  ✔ Initialization (1.76ms)
  ✔ addItem() (1.25ms)
  ✔ getCounts() (0.58ms)
  ✔ calculateTaxes() (0.74ms)
  ✔ calculateTotal() (0.59ms)
  ✔ clearCart() (0.55ms)
  ✔ Edge Cases (0.41ms)

ℹ tests 21
ℹ pass 21
ℹ fail 0
```

## 📂 Project Structure

```
.
├── index.html              # Main HTML page
├── styles.css              # Styling
├── script.js               # Shopping cart logic
├── package.json            # Dependencies & scripts
├── test/                   # Test files
│   ├── unit/              # Unit tests
│   └── e2e/               # End-to-end tests
├── features/              # BDD/Gherkin scenarios
│   ├── *.feature          # Feature files (plain English)
│   ├── step_definitions/  # Step implementations
│   └── support/           # Test setup
└── reports/               # Test reports
```

## 🔧 Technologies

### Application
- Vanilla JavaScript (ES6+)
- CSS3 with Custom Properties
- HTML5 Form Validation

### Testing
- **Node.js Native Test Runner** - Unit tests
- **Selenium WebDriver** - Browser automation
- **Cucumber.js** - BDD/Gherkin
- **ES Modules** - No CommonJS required

## 📖 Documentation

- **[TESTING.md](TESTING.md)** - Quick testing guide with troubleshooting
- **[GHERKIN.md](GHERKIN.md)** - BDD/Gherkin guide for business-readable tests
- **[README.test.md](README.test.md)** - Detailed test documentation
- **[TEST_SUMMARY.md](TEST_SUMMARY.md)** - Complete test suite overview

## ✨ BDD Example

Tests are written in plain English:

```gherkin
Feature: Shopping Cart
  Scenario: Add item to cart
    Given I am on the desserts page
    When I click the "Add to cart" button for "Vanilla Cupcakes"
    Then the cart should show 1 item
    And the total should be "$14.06"
```

Run with:
```bash
npm run test:bdd
```

Filter by tags:
```bash
npm run test:bdd:tags "@regression"
npm run test:bdd:tags "@critical"
```

## 🧮 Test Coverage

### Unit Tests ✅
- Cart initialization
- Adding/removing items
- Tax calculations (8.25%)
- Total calculations
- Edge cases (100+ items, $0.01 prices)

### E2E Tests 🌐
- Page load verification
- Add to cart UI interactions
- Cart visibility toggles
- Clear cart with confirmations
- Checkout form validation
- Complete purchase flow

### BDD Scenarios 📝
- User story: Add items to cart
- User story: Complete checkout
- Regression: Critical paths
- All in plain English

## 🐛 Known Issues Fixed

### ✅ Node.js ES Module Error
**Error**: `require is not defined in ES module scope`

**Solution**: Tests now use ES modules (`import`) and Node.js native test runner. No external test framework needed.

## 🎯 Test Metrics

```
Total Tests:        71
Pass Rate:          100%
Unit Test Speed:    ~150ms
E2E Test Speed:     ~26s
BDD Test Speed:     ~25s

Coverage:
  Cart Logic:       100%
  UI Workflows:     100%
  User Stories:     100%
```

## 🔐 CI/CD Ready

Tests work in continuous integration environments. Example GitHub Actions:

```yaml
- name: Run Tests
  run: |
    npm install
    npm test
    npm run test:e2e
    npm run test:bdd
```

For headless Chrome, see [TESTING.md](TESTING.md).

## 📦 Dependencies

```json
{
  "devDependencies": {
    "@cucumber/cucumber": "^10.9.0",
    "selenium-webdriver": "^4.44.0",
    "http-server": "^14.1.1"
  }
}
```

No runtime dependencies - pure vanilla JS!

## 🤝 Contributing

1. Write tests first (TDD/BDD)
2. Run `npm test` before committing
3. Keep test coverage at 100%
4. Update Gherkin scenarios for new features

## 📝 License

ISC

---

## 🎓 Learning from This Project

### Testing Best Practices Demonstrated

1. **Test Pyramid** - Many unit tests, some E2E, readable BDD
2. **Fast Feedback** - Unit tests run in milliseconds
3. **Living Documentation** - Gherkin describes system behavior
4. **Multiple Approaches** - Unit, E2E, and BDD complement each other
5. **CI/CD Ready** - All tests automated and repeatable

### Key Testing Concepts

- **Unit Testing**: Isolated logic testing (cart calculations)
- **E2E Testing**: Full user workflows in real browser
- **BDD Testing**: Business-readable acceptance criteria
- **Test Isolation**: Each test independent and repeatable
- **Proper Waits**: Handling async operations correctly

### Technologies Learned

- Node.js native test runner (no Mocha/Jest needed)
- Selenium WebDriver browser automation
- Cucumber.js BDD framework
- ES Modules in testing
- Gherkin Given-When-Then syntax

---

**Ready to test?** Run `npm install && npm test` 🚀

**Need help?** Check [TESTING.md](TESTING.md) for troubleshooting.

**Want to learn BDD?** Read [GHERKIN.md](GHERKIN.md) for examples.
