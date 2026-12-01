import { expect } from "@playwright/test";

export async function assertLoginScreen(sessionPage) {
  await expect(sessionPage.heading).toHaveText("Вход");
}

export async function assertCabinetOpen(sessionPage) {
  await expect(sessionPage.heading).toHaveText("Кабинет");
}
