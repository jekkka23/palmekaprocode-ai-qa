export class PickupOrderPage {
  constructor(page) {
    this.page = page;

    this.heading = page.locator("xpath=//h1[normalize-space()='Пункт выдачи']");
    this.loadButton = page.locator("xpath=//button[@id='load-order']");
    this.status = page.locator("xpath=//p[@id='order-status']");
  }

  async open(baseURL) {
    await this.page.goto(baseURL);

    await this.heading.waitFor({ state: "visible" });
  }

  async loadOrder() {
    await this.loadButton.click();
  }
}
