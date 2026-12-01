export const sessionAddress = "https://pickup-session.test/";
export const preparedSession = { cookies: [], origins: [{
  origin: new URL(sessionAddress).origin,
  localStorage: [{ name: "pickup-role", value: "clerk" }],
}] };

export async function stubPickupSession(page) {
  await page.route(sessionAddress, (route) => route.fulfill({
    contentType: "text/html; charset=utf-8",
    body: '<h1>Вход</h1><button hidden>Выйти</button><script>' +
      'const heading = document.querySelector("h1");' +
      'const button = document.querySelector("button");' +
      'function render() { const signedIn = localStorage.getItem("pickup-role") === "clerk";' +
      'heading.textContent = signedIn ? "Кабинет" : "Вход"; button.hidden = !signedIn; }' +
      'button.onclick = () => { localStorage.removeItem("pickup-role"); render(); }; render();' +
      '</script>',
  }));
}
