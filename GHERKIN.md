# Gherkin BDD Tests

## Overview

Behavior-Driven Development (BDD) tests using Gherkin syntax (Given-When-Then) with Cucumber.js.

## What is Gherkin?

Gherkin is a business-readable, domain-specific language that lets you describe software behavior without detailing how that behavior is implemented.

### Example:
```gherkin
Feature: Shopping Cart
  Scenario: Add item to cart
    Given I am on the desserts page
    When I click the "Add to cart" button for "Vanilla Cupcakes"
    Then the cart should show 1 item
    And the total should be "$14.06"
```

## Running BDD Tests

```bash
# Run all BDD tests
npm run test:bdd

# Run specific feature
npm run test:bdd -- features/shopping-cart.feature

# Run tests by tag
npm run test:bdd:tags @regression
npm run test:bdd:tags @critical
```

## Test Structure

```
features/
├── shopping-cart.feature       # Cart functionality scenarios
├── checkout.feature            # Checkout and form scenarios
├── regression.feature          # Critical regression tests
├── step_definitions/
│   ├── common_steps.js        # Shared step definitions
│   └── checkout_steps.js      # Checkout-specific steps
└── support/
    └── world.js               # Test context and browser setup
```

## Feature Files

### shopping-cart.feature
- ✅ Add single item to cart
- ✅ Add multiple items to cart
- ✅ Add same item multiple times
- ✅ View cart items
- ✅ Toggle cart visibility
- ✅ Clear cart with confirmation
- ✅ Clear empty cart shows alert
- ✅ Cart persists during navigation

### checkout.feature
- ✅ Show checkout form with items
- ✅ Prevent checkout with empty cart
- ✅ Cancel checkout form
- ✅ Form validation requires all fields
- ✅ Complete purchase successfully
- ✅ Complete purchase flow end-to-end

### regression.feature
- ✅ Multiple products display correct prices (@regression @critical)
- ✅ Tax calculation accuracy (@regression @critical)
- ✅ Cart state persistence (@regression @critical)
- ✅ Form submission clears cart (@regression)

## Gherkin Keywords

- **Feature**: High-level description of a software feature
- **Scenario**: Concrete example of business rule
- **Background**: Steps run before each scenario
- **Given**: Setup/precondition
- **When**: Action/event
- **Then**: Expected outcome
- **And/But**: Additional steps

## Tags

Use tags to organize and filter tests:

```gherkin
@regression @critical
Scenario: Critical user flow
  Given ...
```

Run tagged tests:
```bash
npm run test:bdd:tags "@regression"
npm run test:bdd:tags "@critical"
npm run test:bdd:tags "@regression and @critical"
```

## Step Definitions

Step definitions map Gherkin steps to executable code:

```javascript
Given('I am on the desserts page', async function () {
  await this.navigateToApp();
});

When('I click the {string} button', async function (buttonText) {
  const button = await this.findElement(By.id(buttonId));
  await this.click(button);
});

Then('the cart should show {int} items', async function (count) {
  const totalItems = await this.getText(By.id('total-items'));
  assert.strictEqual(totalItems, count.toString());
});
```

## Data Tables

Gherkin supports data tables for multiple inputs:

```gherkin
When I add the following items to cart:
  | Product              | Quantity |
  | Vanilla Cupcakes     | 1        |
  | French Macaron       | 1        |
```

Access in step definitions:
```javascript
When('I add the following items to cart:', async function (dataTable) {
  const items = dataTable.hashes();
  // items = [{ Product: "Vanilla Cupcakes", Quantity: "1" }, ...]
});
```

## Product Mapping

Products are referenced by name, mapped to IDs:

```javascript
const productIds = {
  'Vanilla Cupcakes': '1',
  'French Macaron': '2',
  'Chocolate Cupcake': '4',
  'Strawberry Ice Cream': '6',
  // ...
};
```

## World Context

The `CustomWorld` class provides shared context:

```javascript
class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.driver = null;        // Selenium WebDriver
    this.appUrl = '...';       // Application URL
    this.lastAlert = null;     // Last alert text
  }

  async openBrowser() { }
  async findElement(locator) { }
  async click(element) { }
  async handleAlert(action) { }
  // ...
}
```

## Hooks

Hooks run before/after scenarios:

```javascript
Before(async function () {
  await this.openBrowser();
});

After(async function () {
  await this.closeBrowser();
});
```

## Reports

After running tests, view reports:

- **HTML Report**: `reports/cucumber-report.html`
- **JSON Report**: `reports/cucumber-report.json`

## Benefits of BDD/Gherkin

1. **Readable**: Non-technical stakeholders can understand
2. **Documentation**: Tests serve as living documentation
3. **Collaboration**: Bridge between business and technical teams
4. **Reusable**: Step definitions can be reused across scenarios
5. **Clear**: Given-When-Then structure enforces clarity

## Writing New Scenarios

### Best Practices

1. **Use business language**, not technical implementation:
   - ✅ "When I add a cupcake to my cart"
   - ❌ "When I click element with ID 'add-btn-1'"

2. **Keep scenarios independent**:
   - Each scenario should run alone
   - Use Background for common setup

3. **One scenario, one behavior**:
   - Test one thing per scenario
   - Use multiple scenarios for multiple behaviors

4. **Declarative over imperative**:
   - ✅ "When I complete the checkout form"
   - ❌ "When I fill name field and email field and..."

5. **Avoid technical details**:
   - Focus on WHAT, not HOW
   - Implementation belongs in step definitions

## Example: Adding a New Scenario

**1. Write the scenario in .feature file:**
```gherkin
Scenario: Apply discount code
  Given I have added items worth "$50.00" to my cart
  When I apply the discount code "SAVE10"
  Then the discount should be "$5.00"
  And the total should be "$45.00"
```

**2. Implement step definitions:**
```javascript
When('I apply the discount code {string}', async function (code) {
  const input = await this.findElement(By.id('discount-code'));
  await input.sendKeys(code);
  const applyBtn = await this.findElement(By.id('apply-discount-btn'));
  await this.click(applyBtn);
});

Then('the discount should be {string}', async function (amount) {
  const discount = await this.getText(By.id('discount-amount'));
  assert.strictEqual(discount, amount);
});
```

## Troubleshooting

### Scenario fails to find element
- Check product name mapping in `productIds`
- Verify element IDs match the application
- Add waits: `await this.sleep(200)`

### Alert handling issues
- Use `await this.handleAlert('accept')` or `'dismiss'`
- Check timing: some alerts appear after delays

### Browser doesn't close
- Ensure `After` hook is running
- Check for uncaught exceptions

## Integration with CI/CD

```yaml
# GitHub Actions example
- name: Run BDD Tests
  run: |
    npm install
    npm run test:bdd
    
- name: Upload Test Reports
  uses: actions/upload-artifact@v3
  with:
    name: cucumber-reports
    path: reports/
```

## Comparison: Unit vs E2E vs BDD

| Feature | Unit Tests | E2E (Selenium) | BDD (Gherkin) |
|---------|-----------|----------------|---------------|
| **Speed** | Very Fast (~150ms) | Slow (~26s) | Slow (~30s) |
| **Readability** | Code | Code | Plain English |
| **Purpose** | Test logic | Test UI flows | Document behavior |
| **Audience** | Developers | Developers | Everyone |
| **Maintenance** | Low | Medium | Medium |

## Summary

✅ **25+ BDD scenarios** covering all user journeys  
✅ **Plain English** - readable by non-technical stakeholders  
✅ **Living documentation** - tests describe the system  
✅ **Tag-based filtering** - run critical tests selectively  
✅ **Comprehensive reports** - HTML and JSON output  

Run BDD tests to validate user stories and acceptance criteria!
