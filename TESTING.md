# Quick Start Testing Guide

## ✅ Installation Fixed - ES Module Error Resolved

The "require is not defined in ES module scope" error has been **FIXED**.

### What Was the Problem?
Node.js 26 has stricter ES module handling, causing issues with older testing frameworks like Mocha/Chai using CommonJS `require()`.

### How We Fixed It
1. ✅ Converted to ES modules (`import` instead of `require`)
2. ✅ Using Node.js native test runner (built-in, no external framework)
3. ✅ Updated all test files to use `node:test` and `node:assert`

## 🚀 Running Tests

```bash
# Install dependencies
npm install

# Run all tests (Unit + E2E)
npm test

# Run only unit tests (fast, ~150ms)
npm run test:unit

# Run only E2E tests (requires Chrome browser, ~26s)
npm run test:e2e
```

## 📊 Current Test Status

### ✅ Unit Tests: 21/21 PASSING
- ShoppingCart initialization
- Add items to cart
- Get cart counts
- Calculate taxes (8.25%)
- Calculate totals
- Clear cart functionality
- Edge cases

### 🔄 E2E Tests: Browser-based (Selenium)
- Page load verification
- Add to cart UI interactions
- Cart visibility toggles
- Clear cart with confirmations
- Checkout form validation
- Complete purchase flow
- Regression tests

## 🛠️ Test Structure

```
test/
├── unit/
│   └── shoppingCart.test.js     # 21 unit tests
└── e2e/
    └── shoppingCart.e2e.test.js # 25 E2E tests
```

## 📝 Key Features

### Unit Tests
- **Fast**: ~150ms execution time
- **Isolated**: No browser needed
- **Coverage**: Core cart logic

### E2E Tests
- **Real Browser**: Chrome via Selenium
- **User Flows**: Complete scenarios
- **Regression**: Critical paths protected

## 🔧 Technologies

- **Test Runner**: Node.js built-in (`node:test`)
- **Assertions**: Node.js built-in (`node:assert`)
- **Browser Automation**: Selenium WebDriver 4.x
- **Module System**: ES Modules (import/export)

## 💡 Why Node Native Test Runner?

1. **No dependencies** - Built into Node.js
2. **ES module support** - Works with Node 26+
3. **Fast** - No framework overhead
4. **Modern** - Async/await native support

## 📚 Example Test Output

```
✔ ShoppingCart Unit Tests (7.36ms)
  ✔ Initialization (1.76ms)
    ✔ should initialize with empty items array
    ✔ should initialize with total of 0
    ✔ should have tax rate of 8.25%
  ...
ℹ tests 21
ℹ pass 21
ℹ fail 0
```

## 🐛 Troubleshooting

### Chrome/ChromeDriver Issues
If Selenium can't find Chrome:
```bash
# Make sure Chrome is installed
# ChromeDriver auto-downloads with selenium-webdriver
```

### Tests Run Too Fast
E2E tests include deliberate delays (`driver.sleep()`) for UI updates.

## 📖 Writing New Tests

### Unit Test Example (Node Native)
```javascript
import { describe, it } from 'node:test';
import assert from 'node:assert';

describe('My Feature', () => {
  it('should do something', () => {
    assert.strictEqual(1 + 1, 2);
  });
});
```

### E2E Test Example (Selenium)
```javascript
it('should click button', async () => {
  const btn = await driver.findElement(By.id('my-btn'));
  await btn.click();
  await driver.sleep(100); // Wait for UI update
  
  const result = await driver.findElement(By.id('result')).getText();
  assert.strictEqual(result, 'Success');
});
```

## 🎯 Coverage

**Unit Tests Cover:**
- ✅ Cart initialization
- ✅ Adding/removing items
- ✅ Tax calculations
- ✅ Total calculations
- ✅ Edge cases

**E2E Tests Cover:**
- ✅ Complete purchase flow
- ✅ Form validation
- ✅ Alert dialogs
- ✅ Cart persistence
- ✅ UI interactions

## 🔐 CI/CD Ready

Tests work in CI environments. For headless Chrome:

```javascript
// Add to E2E test setup:
import chrome from 'selenium-webdriver/chrome.js';
const options = new chrome.Options();
options.addArguments('--headless', '--no-sandbox');
driver = await new Builder()
  .forBrowser('chrome')
  .setChromeOptions(options)
  .build();
```

---

**All tests are working correctly with Node.js 26.1.0!** ✅
