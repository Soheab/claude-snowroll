"use strict";
// Passes settings and button presses from the extension to hook.js, which can't use extension APIs.
(() => {
  let found = false;
  document.addEventListener("snowroll:from-page", (event) => {
    found = JSON.parse(event.detail).found === true;
  });
  // Events are delivered synchronously, so `found` is up to date when this returns.
  const send = (message) =>
    document.dispatchEvent(new CustomEvent("snowroll:to-page", { detail: JSON.stringify(message) }));

  SnowSettings.load().then((tuning) => send({ type: "tuning", tuning }));
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.tuning) {
      send({ type: "tuning", tuning: SnowSettings.clean(changes.tuning.newValue) });
    }
  });
  chrome.runtime.onMessage.addListener((message, _sender, reply) => {
    send({ type: message.type });
    reply({ found, snow: Boolean(document.querySelector("main canvas[aria-hidden]")) });
  });
})();
