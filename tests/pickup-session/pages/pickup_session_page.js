import { sessionAddress } from "../helpers/session.js";

export class PickupSessionPage {
  constructor(page) {
    this.page = page;
    this.heading = page.locator("xpath=//h1");
    this.logoutButton = page.locator("xpath=//button[normalize-space()='Выйти']");
  }

  async open() {
    await this.page.goto(sessionAddress);
  }

  async logout() {
    await this.logoutButton.click();
  }

  async reload() {
    await this.page.reload();
  }
}
