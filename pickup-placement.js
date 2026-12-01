const profiles = {
  private: { externalAllowed: false, localReady: true, budget: 5, estimate: 2 },
  routine: { externalAllowed: true, localReady: false, budget: 5, estimate: 2 },
  overBudget: { externalAllowed: true, localReady: false, budget: 1, estimate: 2 },
};
// Профили хранят учебные условия. Бюджет и оценка в одних условных единицах.

const profile = process.argv[2] ?? "private";
if (!Object.hasOwn(profiles, profile)) throw new Error("Неизвестный профиль");
const { externalAllowed, localReady, budget, estimate } = profiles[profile];
// Берем ограничения одной задачи и проверяем их до передачи данных.

let route = "hold";
if (localReady) route = "local";
else if (externalAllowed && estimate <= budget) route = "cloud";
// Приоритет у локального запуска. Внешний маршрут требует разрешения и запаса бюджета.

console.log(JSON.stringify({ profile, route, budget, estimate }));
// Это решение маршрутизатора. Сетевого вызова здесь нет.
