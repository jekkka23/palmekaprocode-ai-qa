import { PickupSessionPage } from "../pages/pickup_session_page.js";
import { assertLoginScreen } from "./assertions.js";

export async function checkGuest(page, test) {
  const sessionPage = new PickupSessionPage(page);

  await test.step("Шаг 1. Открыть сайт без сессии", async () => {
    await sessionPage.open();
    await assertLoginScreen(sessionPage);
    console.log("Шаг 1. Гость видит вход");
  });
}
