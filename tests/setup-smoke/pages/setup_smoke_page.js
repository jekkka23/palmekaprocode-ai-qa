export class SetupSmokePage {
  constructor(page) {
    this.page = page;
    this.status = page.locator("xpath=//output[@aria-label='Статус заказа']");
  }

  async open(shownStatus) {
    await this.page.setContent("<main><h1>Заказ № 17</h1><output aria-label='Статус заказа'>" + shownStatus + "</output></main>");
  }
}
