export class PickupPage {
  constructor(page) {
    this.page = page;
    this.lookupButton = page.locator("xpath=//button[@id='lookup']");
    this.status = page.locator("xpath=//output[@id='status']");
  }

  async open(baseURL) {
    await this.page.goto(baseURL);
  }

  async loadOrder(orderURL) {
    const [response] = await Promise.all([
      this.page.waitForResponse(response => response.url() === orderURL && response.request().method() === "GET"),
      this.lookupButton.click(),
    ]);
    return response;
  }
}
