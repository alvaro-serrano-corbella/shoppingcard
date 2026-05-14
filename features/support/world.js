import { setWorldConstructor, World, Before, After } from '@cucumber/cucumber';
import { Builder, By, until } from 'selenium-webdriver';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.driver = null;
    this.appUrl = `file:///${path.resolve(__dirname, '../../index.html').replace(/\\/g, '/')}`;
    this.lastAlert = null;
  }

  async openBrowser() {
    this.driver = await new Builder().forBrowser('chrome').build();
  }

  async closeBrowser() {
    if (this.driver) {
      await this.driver.quit();
    }
  }

  async navigateToApp() {
    await this.driver.get(this.appUrl);
  }

  async waitForPageLoad() {
    await this.driver.wait(until.elementLocated(By.css('.dessert-card')), 5000);
    await this.driver.sleep(500);
  }

  async findElement(locator) {
    return await this.driver.findElement(locator);
  }

  async findElements(locator) {
    return await this.driver.findElements(locator);
  }

  async click(element) {
    await element.click();
    await this.driver.sleep(200);
  }

  async handleAlert(action = 'accept') {
    try {
      await this.driver.wait(until.alertIsPresent(), 5000);
      const alert = await this.driver.switchTo().alert();
      this.lastAlert = await alert.getText();
      if (action === 'accept') {
        await alert.accept();
      } else {
        await alert.dismiss();
      }
      await this.driver.sleep(300);
    } catch (e) {
      // No alert present
    }
  }

  async getText(element) {
    return await element.getText();
  }

  async sleep(ms) {
    await this.driver.sleep(ms);
  }
}

setWorldConstructor(CustomWorld);

Before(async function () {
  await this.openBrowser();
});

After(async function () {
  await this.closeBrowser();
});
