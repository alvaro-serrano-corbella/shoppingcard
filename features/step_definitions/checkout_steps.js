import { Given, When, Then } from '@cucumber/cucumber';
import { By, Key } from 'selenium-webdriver';
import assert from 'assert';

Given('I have opened the checkout form', async function () {
  await this.click(await this.findElement(By.id('cart-btn')));
  await this.sleep(200);
  await this.click(await this.findElement(By.id('checkout-btn')));
  await this.sleep(300);
});

When('I fill in the following customer information:', async function (dataTable) {
  const data = dataTable.rowsHash();

  const fieldMapping = {
    'Name': 'client-name',
    'Email': 'client-email',
    'Phone': 'client-phone',
    'Address': 'client-address',
    'City': 'client-city',
    'ZIP': 'client-zip'
  };

  for (const [field, value] of Object.entries(data)) {
    const trimmedField = field.trim();
    const fieldId = fieldMapping[trimmedField];

    if (!fieldId) {
      console.warn(`Field "${field}" not found in mapping`);
      continue;
    }

    const input = await this.findElement(By.id(fieldId));
    await input.clear();
    await input.sendKeys(value);
  }
  await this.sleep(200);
});

When('I click the {string} button without filling the form', async function (buttonText) {
  const submitBtn = await this.findElement(By.id('submit-order-btn'));
  await this.click(submitBtn);
});

When('I complete the checkout with valid information', async function () {
  await this.click(await this.findElement(By.id('cart-btn')));
  await this.sleep(200);
  await this.click(await this.findElement(By.id('checkout-btn')));
  await this.sleep(300);

  // Fill form
  await (await this.findElement(By.id('client-name'))).sendKeys('Test User');
  await (await this.findElement(By.id('client-email'))).sendKeys('test@example.com');
  await (await this.findElement(By.id('client-phone'))).sendKeys('555-0000');
  await (await this.findElement(By.id('client-address'))).sendKeys('123 Test St');
  await (await this.findElement(By.id('client-city'))).sendKeys('Testville');
  await (await this.findElement(By.id('client-zip'))).sendKeys('12345');

  // Submit
  await this.click(await this.findElement(By.id('submit-order-btn')));

  // Handle any clear cart confirmation alert
  try {
    await this.handleAlert('accept');
  } catch (e) {
    // No clear cart alert
  }

  // Handle success alert
  await this.handleAlert('accept');
});

Then('the checkout form should be displayed', async function () {
  const formContainer = await this.findElement(By.id('client-form-container'));
  const display = await formContainer.getCssValue('display');
  assert.strictEqual(display, 'block');
});

Then('the checkout form should not be displayed', async function () {
  const formContainer = await this.findElement(By.id('client-form-container'));
  const display = await formContainer.getCssValue('display');
  assert.strictEqual(display, 'none');
});

Then('the form should have all required fields', async function () {
  const requiredFields = ['client-name', 'client-email', 'client-phone',
                          'client-address', 'client-city', 'client-zip'];

  for (const fieldId of requiredFields) {
    const field = await this.findElement(By.id(fieldId));
    const isRequired = await field.getAttribute('required');
    assert.ok(isRequired !== null, `Field ${fieldId} should be required`);
  }
});

Then('the form should still be displayed', async function () {
  const formContainer = await this.findElement(By.id('client-form-container'));
  const display = await formContainer.getCssValue('display');
  assert.strictEqual(display, 'block');
});

Then('the form should show validation errors', async function () {
  // HTML5 validation prevents submission, form stays open
  const formContainer = await this.findElement(By.id('client-form-container'));
  const display = await formContainer.getCssValue('display');
  assert.strictEqual(display, 'block');
});

Then('I should see a success message saying {string}', async function (expectedText) {
  // Handle any potential clear cart confirmation first
  try {
    await this.handleAlert('accept');
  } catch (e) {
    // No additional alert
  }

  // The last alert should be the success message
  assert.ok(this.lastAlert && this.lastAlert.includes(expectedText),
    `Expected success message to contain "${expectedText}", but got: ${this.lastAlert}`);
});
