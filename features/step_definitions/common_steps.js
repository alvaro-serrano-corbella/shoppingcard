import { Given, When, Then } from '@cucumber/cucumber';
import { By } from 'selenium-webdriver';
import assert from 'assert';

// Background steps
Given('I am on the desserts page', async function () {
  await this.navigateToApp();
});

Given('the page has loaded completely', async function () {
  await this.waitForPageLoad();
});

// Product mapping for easier reference
const productIds = {
  'Vanilla Cupcakes': '1',
  'French Macaron': '2',
  'Pumpkin Cupcake': '3',
  'Chocolate Cupcake': '4',
  'Chocolate Pretzels': '5',
  'Strawberry Ice Cream': '6',
  'Chocolate Macarons': '7',
  'Strawberry Pretzel': '8',
  'Butter Pecan Ice Cream': '9',
  'Rocky Road Ice Cream': '10',
  'Vanilla Macarons': '11',
  'Lemon Cupcakes': '12',
  'Tiramisu Slice': '13',
  'Chocolate Brownie': '14',
  'Red Velvet Cake Slice': '15',
  'Caramel Cheesecake': '16'
};

// All available products with their IDs
const allProducts = Object.keys(productIds);

// Helper function to get random products
function getRandomProducts(count) {
  const shuffled = [...allProducts].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// Cart interaction steps
When('I click the {string} button for {string}', async function (buttonText, productName) {
  if (buttonText === 'Add to cart') {
    const productId = productIds[productName];
    const addBtn = await this.findElement(By.id(productId));
    await this.click(addBtn);
  }
});

When('I add {int} random desserts to the cart', async function (count) {
  const randomProducts = getRandomProducts(count);

  // Store the selected products in the world context for verification
  this.selectedProducts = randomProducts;

  for (const productName of randomProducts) {
    const productId = productIds[productName];
    const addBtn = await this.findElement(By.id(productId));
    await this.click(addBtn);
    await this.sleep(150);
  }

  console.log(`Added ${count} random desserts: ${randomProducts.join(', ')}`);
});

When('I add the following items to cart:', async function (dataTable) {
  const items = dataTable.hashes();
  for (const item of items) {
    const productId = productIds[item.Product];
    const quantity = parseInt(item.Quantity);
    for (let i = 0; i < quantity; i++) {
      const addBtn = await this.findElement(By.id(productId));
      await this.click(addBtn);
      await this.sleep(100);
    }
  }
  await this.sleep(200);
});

When('I open the shopping cart', async function () {
  const cartBtn = await this.findElement(By.id('cart-btn'));
  await this.click(cartBtn);
  await this.sleep(200);
});

When('I close the shopping cart', async function () {
  const cartBtn = await this.findElement(By.id('cart-btn'));
  await this.click(cartBtn);
  await this.sleep(200);
});

When('I click the {string} button', async function (buttonText) {
  let buttonId;
  switch (buttonText) {
    case 'Clear Cart':
      buttonId = 'clear-cart-btn';
      // Need to open cart first if not already open
      const cartContainer = await this.findElement(By.id('cart-container'));
      const display = await cartContainer.getCssValue('display');
      if (display === 'none') {
        const cartBtn = await this.findElement(By.id('cart-btn'));
        await this.click(cartBtn);
      }
      break;
    case 'Checkout':
      buttonId = 'checkout-btn';
      break;
    case 'Cancel':
      buttonId = 'cancel-form-btn';
      break;
    case 'Submit Order':
      buttonId = 'submit-order-btn';
      break;
  }
  const button = await this.findElement(By.id(buttonId));
  await this.click(button);
});

When('I confirm the clear cart dialog', async function () {
  await this.handleAlert('accept');
});

// Assertions
Then('the cart should show {int} item(s)', async function (count) {
  await this.sleep(300); // Wait for cart update

  // Make sure cart is visible
  const cartContainer = await this.findElement(By.id('cart-container'));
  const isVisible = await cartContainer.isDisplayed();

  if (!isVisible) {
    // Open cart if it's not visible
    await this.click(await this.findElement(By.id('cart-btn')));
    await this.sleep(300);
  }

  const totalItems = await this.findElement(By.id('total-items'));
  const text = await this.getText(totalItems);
  assert.strictEqual(text.trim(), count.toString());
});

Then('the subtotal should be {string}', async function (amount) {
  await this.sleep(300);

  // Make sure cart is visible
  const cartContainer = await this.findElement(By.id('cart-container'));
  const isVisible = await cartContainer.isDisplayed();

  if (!isVisible) {
    await this.click(await this.findElement(By.id('cart-btn')));
    await this.sleep(300);
  }

  const subtotal = await this.findElement(By.id('subtotal'));
  const text = await this.getText(subtotal);
  assert.strictEqual(text, amount);
});

Then('the tax should be {string}', async function (amount) {
  await this.sleep(300);

  // Make sure cart is visible
  const cartContainer = await this.findElement(By.id('cart-container'));
  const isVisible = await cartContainer.isDisplayed();

  if (!isVisible) {
    await this.click(await this.findElement(By.id('cart-btn')));
    await this.sleep(300);
  }

  const tax = await this.findElement(By.id('taxes'));
  const text = await this.getText(tax);
  assert.strictEqual(text, amount);
});

Then('the total should be {string}', async function (amount) {
  await this.sleep(300);

  // Make sure cart is visible
  const cartContainer = await this.findElement(By.id('cart-container'));
  const isVisible = await cartContainer.isDisplayed();

  if (!isVisible) {
    await this.click(await this.findElement(By.id('cart-btn')));
    await this.sleep(300);
  }

  const total = await this.findElement(By.id('total'));
  const text = await this.getText(total);
  assert.strictEqual(text, amount);
});

Then('I should see {string} in the cart', async function (productName) {
  const productsContainer = await this.findElement(By.id('products-container'));
  const text = await this.getText(productsContainer);
  assert.ok(text.includes(productName), `Expected to see "${productName}" in cart, but got: ${text}`);
});

Then('I should see the price {string}', async function (price) {
  const productsContainer = await this.findElement(By.id('products-container'));
  const text = await this.getText(productsContainer);
  assert.ok(text.includes(price), `Expected to see price "${price}" in cart`);
});

Then('I should see the price {string} in the cart', async function (price) {
  const productsContainer = await this.findElement(By.id('products-container'));
  const text = await this.getText(productsContainer);
  assert.ok(text.includes(price), `Expected to see price "${price}" in cart`);
});

Then('I should still see the price {string} in the cart', async function (price) {
  const productsContainer = await this.findElement(By.id('products-container'));
  const text = await this.getText(productsContainer);
  assert.ok(text.includes(price), `Expected to still see price "${price}" in cart`);
});

Then('the cart should be visible', async function () {
  const cartContainer = await this.findElement(By.id('cart-container'));
  const display = await cartContainer.getCssValue('display');
  assert.strictEqual(display, 'block');
});

Then('the cart should not be visible', async function () {
  const cartContainer = await this.findElement(By.id('cart-container'));
  const display = await cartContainer.getCssValue('display');
  assert.strictEqual(display, 'none');
});

Then('the cart button should say {string}', async function (text) {
  const showHideSpan = await this.findElement(By.id('show-hide-cart'));
  const spanText = await this.getText(showHideSpan);
  assert.ok(spanText.includes(text.replace(' Cart', '')));
});

Then('I should see an alert saying {string}', async function (expectedText) {
  await this.handleAlert('accept');
  assert.ok(this.lastAlert.includes(expectedText),
    `Expected alert to contain "${expectedText}", but got: ${this.lastAlert}`);
});

Then('the product count should show {string}', async function (countText) {
  await this.sleep(200);
  const productsContainer = await this.findElement(By.id('products-container'));
  const text = await this.getText(productsContainer);
  assert.ok(text.includes(countText), `Expected to see count "${countText}" in cart`);
});

// Setup steps
Given('I have added {int} item(s) to the cart', async function (count) {
  for (let i = 0; i < count; i++) {
    const addBtn = await this.findElement(By.id('1')); // Vanilla Cupcakes
    await this.click(addBtn);
    await this.sleep(100);
  }
  await this.sleep(200);
});

// Tax calculation step
Then('the tax should be calculated at {float} percent', async function (percent) {
  const subtotalElement = await this.findElement(By.id('subtotal'));
  const subtotalText = await this.getText(subtotalElement);
  const subtotal = parseFloat(subtotalText.replace('$', ''));

  const taxElement = await this.findElement(By.id('taxes'));
  const taxText = await this.getText(taxElement);
  const tax = parseFloat(taxText.replace('$', ''));

  const expectedTax = parseFloat((subtotal * (percent / 100)).toFixed(2));
  assert.strictEqual(tax, expectedTax);
});
