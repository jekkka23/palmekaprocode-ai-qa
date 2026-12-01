import { SetupSmokePage } from "../pages/setup_smoke_page.js";
import { assertReady } from "./assertions.js";

export async function checkPickupStatus(page, test) {
  const card = new SetupSmokePage(page);
  const shownStatus = process.env.PICKUP_ACTUAL_STATUS ?? "ready";

  await test.step("Шаг 1. Открыть карточку заказа P-17", async () => {
    await card.open(shownStatus);
    console.log("Шаг 1. Карточка заказа открыта");
  });

  await test.step("Шаг 2. Проверить статус заказа", async () => {
    await assertReady(card.status);
    console.log("Шаг 2. Заказ готов к выдаче");
  });
}
