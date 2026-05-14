import { describe, it, before, after, beforeEach } from 'node:test';
import assert from 'node:assert';
import { Builder, By, until } from 'selenium-webdriver';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe('Shopping Cart E2E Tests', () => {
  let driver;
  const appUrl = `file:///${path.resolve(__dirname, '../../index.html').replace(/\\/g, '/')}`;

  before(async () => {
    driver = await new Builder().forBrowser('chrome').build();
  });

  after(async () => {
    await driver.quit();
  });

  beforeEach(async () => {
    await driver.get(appUrl);
    // Wait for the page to fully load and JavaScript to execute
    await driver.wait(until.elementLocated(By.css('.dessert-card')), 5000);
    await driver.sleep(500);
  });

  describe('Page Load', () => {
    it('should load the page successfully', async () => {
      const title = await driver.getTitle();
      assert.strictEqual(title, 'freeCodeCamp Shopping Cart');
    });

    it('should display the header', async () => {
      const header = await driver.findElement(By.css('.title')).getText();
      assert.strictEqual(header, 'Desserts Page');
    });

    it('should render all product cards', async () => {
      const cards = await driver.findElements(By.css('.dessert-card'));
      assert.strictEqual(cards.length, 24);
    });

    it('should show the cart button', async () => {
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      const isDisplayed = await cartBtn.isDisplayed();
      assert.strictEqual(isDisplayed, true);
    });
  });

  describe('Add to Cart Functionality', () => {
    it('should add item to cart when "Add to cart" button is clicked', async () => {
      const addBtn = await driver.findElement(By.css('.add-to-cart-btn'));
      await addBtn.click();
      await driver.sleep(200); // Wait for cart update

      const totalItems = await driver.findElement(By.id('total-items')).getText();
      assert.strictEqual(totalItems, '1');
    });

    it('should update cart count when multiple items added', async () => {
      const addBtns = await driver.findElements(By.css('.add-to-cart-btn'));

      await addBtns[0].click();
      await driver.sleep(100);
      await addBtns[1].click();
      await driver.sleep(100);
      await addBtns[2].click();
      await driver.sleep(200);

      const totalItems = await driver.findElement(By.id('total-items')).getText();
      assert.strictEqual(totalItems, '3');
    });

    it('should calculate subtotal correctly', async () => {
      const addBtn = await driver.findElement(By.id('1')); // Vanilla Cupcakes - $12.99
      await addBtn.click();
      await driver.sleep(200);

      const subtotal = await driver.findElement(By.id('subtotal')).getText();
      assert.strictEqual(subtotal, '$12.99');
    });

    it('should calculate taxes correctly', async () => {
      const addBtn = await driver.findElement(By.id('1')); // $12.99
      await addBtn.click();
      await driver.sleep(200);

      const taxes = await driver.findElement(By.id('taxes')).getText();
      // 8.25% of $12.99 = $1.07
      assert.strictEqual(taxes, '$1.07');
    });

    it('should calculate total correctly (subtotal + tax)', async () => {
      const addBtn = await driver.findElement(By.id('1')); // $12.99
      await addBtn.click();
      await driver.sleep(200);

      const total = await driver.findElement(By.id('total')).getText();
      // $12.99 + $1.07 = $14.06
      assert.strictEqual(total, '$14.06');
    });

    it('should show product in cart when added', async () => {
      // Show cart first
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      // Add item
      const addBtn = await driver.findElement(By.id('1'));
      await addBtn.click();

      const productsContainer = await driver.findElement(By.id('products-container')).getText();
      assert.ok(productsContainer.includes('Vanilla Cupcakes'));
    });

    it('should handle adding same item multiple times', async () => {
      const addBtn = await driver.findElement(By.id('1'));
      await addBtn.click();
      await driver.sleep(100);
      await addBtn.click();
      await driver.sleep(100);
      await addBtn.click();
      await driver.sleep(200);

      const totalItems = await driver.findElement(By.id('total-items')).getText();
      assert.strictEqual(totalItems, '3');
    });
  });

  describe('Cart Visibility Toggle', () => {
    it('should show cart when "Show Cart" button is clicked', async () => {
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      const cartContainer = await driver.findElement(By.id('cart-container'));
      const display = await cartContainer.getCssValue('display');
      assert.strictEqual(display, 'block');
    });

    it('should hide cart when "Hide Cart" button is clicked', async () => {
      const cartBtn = await driver.findElement(By.id('cart-btn'));

      // Show cart
      await cartBtn.click();
      await driver.sleep(100);

      // Hide cart
      await cartBtn.click();
      await driver.sleep(100);

      const cartContainer = await driver.findElement(By.id('cart-container'));
      const display = await cartContainer.getCssValue('display');
      assert.strictEqual(display, 'none');
    });

    it('should update button text from "Show" to "Hide"', async () => {
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      const showHideText = await driver.findElement(By.id('show-hide-cart')).getText();
      assert.strictEqual(showHideText, 'Hide');
    });
  });

  describe('Clear Cart Functionality', () => {
    it('should clear all items from cart', async () => {
      // Add items
      const addBtns = await driver.findElements(By.css('.add-to-cart-btn'));
      await addBtns[0].click();
      await driver.sleep(100);
      await addBtns[1].click();
      await driver.sleep(200);

      // Clear cart
      const clearBtn = await driver.findElement(By.id('clear-cart-btn'));
      await clearBtn.click();

      // Accept confirmation dialog
      await driver.wait(until.alertIsPresent(), 5000);
      const alert = await driver.switchTo().alert();
      await alert.accept();
      await driver.sleep(200);

      const totalItems = await driver.findElement(By.id('total-items')).getText();
      assert.strictEqual(totalItems, '0');
    });

    it('should reset totals when cart is cleared', async () => {
      // Add item
      const addBtn = await driver.findElement(By.id('1'));
      await addBtn.click();
      await driver.sleep(200);

      // Clear cart
      const clearBtn = await driver.findElement(By.id('clear-cart-btn'));
      await clearBtn.click();

      await driver.wait(until.alertIsPresent(), 5000);
      const alert = await driver.switchTo().alert();
      await alert.accept();
      await driver.sleep(200);

      const total = await driver.findElement(By.id('total')).getText();
      assert.strictEqual(total, '$0.00');
    });

    it('should show alert when clearing empty cart', async () => {
      const clearBtn = await driver.findElement(By.id('clear-cart-btn'));
      await clearBtn.click();

      await driver.wait(until.alertIsPresent(), 5000);
      const alert = await driver.switchTo().alert();
      const alertText = await alert.getText();
      await alert.accept();

      assert.ok(alertText.includes('already empty'));
    });
  });

  describe('Checkout Form', () => {
    it('should show checkout form when checkout button clicked with items in cart', async () => {
      // Add item
      const addBtn = await driver.findElement(By.id('1'));
      await addBtn.click();

      // Show cart
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      // Click checkout
      const checkoutBtn = await driver.findElement(By.id('checkout-btn'));
      await checkoutBtn.click();

      const formContainer = await driver.findElement(By.id('client-form-container'));
      const display = await formContainer.getCssValue('display');
      assert.strictEqual(display, 'block');
    });

    it('should show alert when checkout clicked with empty cart', async () => {
      // Show cart
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      // Click checkout
      const checkoutBtn = await driver.findElement(By.id('checkout-btn'));
      await checkoutBtn.click();

      await driver.wait(until.alertIsPresent(), 5000);
      const alert = await driver.switchTo().alert();
      const alertText = await alert.getText();
      await alert.accept();

      assert.ok(alertText.includes('cart is empty'));
    });

    it('should hide form when cancel button clicked', async () => {
      // Add item and open form
      const addBtn = await driver.findElement(By.id('1'));
      await addBtn.click();

      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      const checkoutBtn = await driver.findElement(By.id('checkout-btn'));
      await checkoutBtn.click();
      await driver.sleep(300);

      // Cancel form
      const cancelBtn = await driver.findElement(By.id('cancel-form-btn'));
      await cancelBtn.click();

      const formContainer = await driver.findElement(By.id('client-form-container'));
      const display = await formContainer.getCssValue('display');
      assert.strictEqual(display, 'none');
    });

    it('should require all form fields', async () => {
      // Add item and open form
      const addBtn = await driver.findElement(By.id('1'));
      await addBtn.click();

      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      const checkoutBtn = await driver.findElement(By.id('checkout-btn'));
      await checkoutBtn.click();
      await driver.sleep(300);

      // Try to submit without filling fields
      const submitBtn = await driver.findElement(By.id('submit-order-btn'));
      await submitBtn.click();

      // Check if form is still displayed (validation prevents submission)
      const formContainer = await driver.findElement(By.id('client-form-container'));
      const display = await formContainer.getCssValue('display');
      assert.strictEqual(display, 'block');
    });

    it('should submit form with all fields filled and clear cart', async () => {
      // Add item and open form
      const addBtn = await driver.findElement(By.id('1'));
      await addBtn.click();

      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      const checkoutBtn = await driver.findElement(By.id('checkout-btn'));
      await checkoutBtn.click();
      await driver.sleep(300);

      // Fill form
      await driver.findElement(By.id('client-name')).sendKeys('John Doe');
      await driver.findElement(By.id('client-email')).sendKeys('john@example.com');
      await driver.findElement(By.id('client-phone')).sendKeys('555-1234');
      await driver.findElement(By.id('client-address')).sendKeys('123 Main St');
      await driver.findElement(By.id('client-city')).sendKeys('Springfield');
      await driver.findElement(By.id('client-zip')).sendKeys('12345');

      // Submit
      const submitBtn = await driver.findElement(By.id('submit-order-btn'));
      await submitBtn.click();

      // Handle first alert (clear cart confirmation)
      try {
        await driver.wait(until.alertIsPresent(), 2000);
        let alert = await driver.switchTo().alert();
        await alert.accept();
        await driver.sleep(200);
      } catch (e) {
        // No clear cart alert, continue
      }

      // Handle success alert
      await driver.wait(until.alertIsPresent(), 5000);
      const alert = await driver.switchTo().alert();
      const alertText = await alert.getText();
      await alert.accept();
      await driver.sleep(300);

      assert.ok(alertText.includes('Thank you'));

      // Verify cart was cleared
      const totalItems = await driver.findElement(By.id('total-items')).getText();
      assert.strictEqual(totalItems, '0');
    });
  });

  describe('Regression Tests - Critical User Flows', () => {
    it('REGRESSION: Complete purchase flow', async () => {
      // 1. Add multiple items to cart
      const addBtns = await driver.findElements(By.css('.add-to-cart-btn'));
      await addBtns[0].click(); // Vanilla Cupcakes - $12.99
      await driver.sleep(100);
      await addBtns[5].click(); // Strawberry Ice Cream - $2.99
      await driver.sleep(200);

      // 2. Verify cart count
      const totalItems = await driver.findElement(By.id('total-items')).getText();
      assert.strictEqual(totalItems, '2');

      // 3. Verify total calculation
      const total = await driver.findElement(By.id('total')).getText();
      // ($12.99 + $2.99) * 1.0825 = $17.28
      assert.strictEqual(total, '$17.28');

      // 4. Open cart
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();
      await driver.sleep(300);

      // 5. Proceed to checkout
      const checkoutBtn = await driver.findElement(By.id('checkout-btn'));
      await checkoutBtn.click();
      await driver.sleep(300);

      // 6. Fill and submit form
      await driver.findElement(By.id('client-name')).sendKeys('Jane Smith');
      await driver.findElement(By.id('client-email')).sendKeys('jane@test.com');
      await driver.findElement(By.id('client-phone')).sendKeys('555-9876');
      await driver.findElement(By.id('client-address')).sendKeys('456 Oak Ave');
      await driver.findElement(By.id('client-city')).sendKeys('Portland');
      await driver.findElement(By.id('client-zip')).sendKeys('97201');

      const submitBtn = await driver.findElement(By.id('submit-order-btn'));
      await submitBtn.click();

      // 7. Handle potential clear cart confirmation alert first
      try {
        await driver.wait(until.alertIsPresent(), 2000);
        let alert = await driver.switchTo().alert();
        await alert.accept();
        await driver.sleep(200);
      } catch (e) {
        // No clear cart alert
      }

      // 8. Verify success alert
      await driver.wait(until.alertIsPresent(), 5000);
      const alert = await driver.switchTo().alert();
      await alert.accept();
      await driver.sleep(300);

      // 9. Verify cart is empty after purchase
      const finalTotal = await driver.findElement(By.id('total-items')).getText();
      assert.strictEqual(finalTotal, '0');
    });

    it('REGRESSION: Cart persists during navigation', async () => {
      // Add items
      const addBtn = await driver.findElement(By.id('1'));
      await addBtn.click();
      await driver.sleep(100);
      await addBtn.click();
      await driver.sleep(200);

      // Toggle cart visibility
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();
      await driver.sleep(200);
      await cartBtn.click();
      await driver.sleep(200);

      // Verify items still in cart
      const totalItems = await driver.findElement(By.id('total-items')).getText();
      assert.strictEqual(totalItems, '2');
    });

    it('REGRESSION: Multiple products display correct individual prices', async () => {
      const cartBtn = await driver.findElement(By.id('cart-btn'));
      await cartBtn.click();

      // Add first product (Vanilla Cupcakes - $12.99)
      const addBtn1 = await driver.findElement(By.id('1'));
      await addBtn1.click();

      let productsText = await driver.findElement(By.id('products-container')).getText();
      assert.ok(productsText.includes('12.99'));

      // Add second product (French Macaron - $3.99)
      const addBtn2 = await driver.findElement(By.id('2'));
      await addBtn2.click();

      productsText = await driver.findElement(By.id('products-container')).getText();
      assert.ok(productsText.includes('3.99'));
    });
  });
});
