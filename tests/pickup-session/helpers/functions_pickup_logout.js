import { PickupSessionPage } from "../pages/pickup_session_page.js";
import { assertCabinetOpen, assertLoginScreen } from "./assertions.js";

export async function checkLogout(page, test) {
  const sessionPage = new PickupSessionPage(page);

  await test.step("Шаг 1. Открыть кабинет с сессией", async () => {
    await sessionPage.open();
    await assertCabinetOpen(sessionPage);
    console.log("Шаг 1. Кабинет открыт");
  });

  await test.step("Шаг 2. Выйти из кабинета", async () => {
    await sessionPage.logout();
    await assertLoginScreen(sessionPage);
    console.log("Шаг 2. Открылась форма входа");
  });

  await test.step("Шаг 3. Перезагрузить страницу и проверить выход", async () => {
    await sessionPage.reload();
    await assertLoginScreen(sessionPage);
    console.log("Шаг 3. После перезагрузки виден вход");
  });
}
