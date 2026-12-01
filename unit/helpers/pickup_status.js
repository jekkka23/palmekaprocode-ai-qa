export function pickupStatus(ageHours) {
  const limit = process.env.PICKUP_LIMIT === undefined ? 72 : Number(process.env.PICKUP_LIMIT);
  // Через переменную окружения имитируем изменение правила для проверки самого барьера.

  return ageHours >= limit ? "expired" : "ready";
}
