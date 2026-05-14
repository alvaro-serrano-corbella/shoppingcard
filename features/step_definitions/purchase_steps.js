import { Given, When, Then } from '@cucumber/cucumber';
import { By } from 'selenium-webdriver';
import assert from 'assert';

// Helper function to generate random data
function generateRandomClientData() {
  const firstNames = ['John', 'Jane', 'Michael', 'Sarah', 'David', 'Emma', 'Robert', 'Lisa'];
  const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis'];
  const cities = ['Springfield', 'New York', 'Los Angeles', 'Chicago', 'Houston', 'Phoenix'];
  const streets = ['Main St', 'Oak Ave', 'Maple Dr', 'Park Blvd', 'Cedar Ln'];

  const randomName = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
  const randomEmail = `${randomName.toLowerCase().replace(' ', '.')}@example.com`;
  const randomPhone = `555-${Math.floor(1000 + Math.random() * 9000)}`;
  const randomAddress = `${Math.floor(100 + Math.random() * 900)} ${streets[Math.floor(Math.random() * streets.length)]}`;
  const randomCity = cities[Math.floor(Math.random() * cities.length)];
  const randomZip = `${Math.floor(10000 + Math.random() * 90000)}`;

  return {
    name: randomName,
    email: randomEmail,
    phone: randomPhone,
    address: randomAddress,
    city: randomCity,
    zip: randomZip
  };
}

When('I fill in the client form with random data', async function () {
  const clientData = generateRandomClientData();

  // Store the data in the world context for potential verification later
  this.lastClientData = clientData;

  await this.sleep(300);

  // Fill in each field
  const nameInput = await this.findElement(By.id('client-name'));
  await nameInput.clear();
  await nameInput.sendKeys(clientData.name);

  const emailInput = await this.findElement(By.id('client-email'));
  await emailInput.clear();
  await emailInput.sendKeys(clientData.email);

  const phoneInput = await this.findElement(By.id('client-phone'));
  await phoneInput.clear();
  await phoneInput.sendKeys(clientData.phone);

  const addressInput = await this.findElement(By.id('client-address'));
  await addressInput.clear();
  await addressInput.sendKeys(clientData.address);

  const cityInput = await this.findElement(By.id('client-city'));
  await cityInput.clear();
  await cityInput.sendKeys(clientData.city);

  const zipInput = await this.findElement(By.id('client-zip'));
  await zipInput.clear();
  await zipInput.sendKeys(clientData.zip);

  await this.sleep(300);
});

Then('I should see a success message', async function () {
  // Wait for and handle the success alert
  await this.handleAlert('accept');

  // Verify that the last alert contained success indicators
  assert.ok(
    this.lastAlert && (
      this.lastAlert.includes('Thank you') ||
      this.lastAlert.includes('order') ||
      this.lastAlert.toLowerCase().includes('success')
    ),
    `Expected success message, but got: ${this.lastAlert}`
  );
});
