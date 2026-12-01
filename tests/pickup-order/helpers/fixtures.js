import { test as base } from "@playwright/test";
import { PickupOrderPage } from "../pages/pickup_order_page.js";

export const test = base.extend({
  pickupURL: [process.env.PICKUP_BASE_URL ?? "http://127.0.0.1:43863", { option: true }],

  pickupPage: async ({ page }, use) => {
    await use(new PickupOrderPage(page));
  },
});
