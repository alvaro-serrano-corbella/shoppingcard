import { setWorldConstructor, World, Before, After, AfterStep } from '@cucumber/cucumber';
import { Builder, By, until } from 'selenium-webdriver';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Create a unique execution directory for this test run
const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, -5);
const executionDir = path.join(__dirname, '../../reports/screenshots', timestamp);

// Create the execution directory
if (!fs.existsSync(executionDir)) {
  fs.mkdirSync(executionDir, { recursive: true });
}

class CustomWorld extends World {
  constructor(options) {
    super(options);
    this.driver = null;
    this.appUrl = `file:///${path.resolve(__dirname, '../../index.html').replace(/\\/g, '/')}`;
    this.lastAlert = null;
    this.executionDir = executionDir;
    this.screenshotCounter = 0;
    this.currentFeatureDir = null;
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

  async takeScreenshot(stepName, featureName) {
    try {
      // Check if there's an alert present
      let alertPresent = false;
      try {
        await this.driver.switchTo().alert();
        alertPresent = true;
        // Switch back to default content
      } catch (e) {
        // No alert present
      }

      // If alert is present, we can't take screenshot, so skip it
      if (alertPresent) {
        console.log(`Skipping screenshot for "${stepName}" - alert is present`);
        return null;
      }

      this.screenshotCounter++;
      const screenshot = await this.driver.takeScreenshot();
      const filename = `${String(this.screenshotCounter).padStart(3, '0')}_${stepName.replace(/[^a-z0-9]/gi, '_').substring(0, 50)}.png`;

      // Create feature directory if needed
      if (!this.currentFeatureDir) {
        const featureSlug = featureName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        this.currentFeatureDir = path.join(this.executionDir, featureSlug);
        if (!fs.existsSync(this.currentFeatureDir)) {
          fs.mkdirSync(this.currentFeatureDir, { recursive: true });
        }
      }

      const filepath = path.join(this.currentFeatureDir, filename);
      fs.writeFileSync(filepath, screenshot, 'base64');
      return filepath;
    } catch (error) {
      console.error(`Failed to take screenshot: ${error.message}`);
      return null;
    }
  }
}

setWorldConstructor(CustomWorld);

Before(async function (testCase) {
  await this.openBrowser();
  // Reset feature-specific state
  this.currentFeatureDir = null;
  this.screenshotCounter = 0;
  // Store feature name from pickle
  this.currentFeatureName = testCase.pickle.uri.split(/[\\\/]/).pop().replace('.feature', '');
});

AfterStep(async function (testStep) {
  // Take a screenshot after each step
  if (this.driver) {
    const stepText = testStep.pickleStep.text.substring(0, 50);
    await this.takeScreenshot(stepText, this.currentFeatureName);
  }
});

After(async function (testCase) {
  // Take a final screenshot before closing
  if (this.driver) {
    const status = testCase.result.status.toLowerCase();
    await this.takeScreenshot(`final_${status}`, this.currentFeatureName);

    // Create execution report summary in the feature directory
    if (this.currentFeatureDir) {
      const reportData = {
        feature: this.currentFeatureName,
        scenario: testCase.pickle.name,
        status: status,
        duration: testCase.result.duration?.milliseconds || 0,
        timestamp: new Date().toISOString(),
        steps: testCase.pickle.steps.map(step => step.text)
      };

      const reportPath = path.join(this.currentFeatureDir, 'test-report.json');
      fs.writeFileSync(reportPath, JSON.stringify(reportData, null, 2));
    }
  }
  await this.closeBrowser();
});
