"use strict";
(async () => {
  const $ = (selector) => document.querySelector(selector);
  const inputs = [...document.querySelectorAll("[data-key]")];
  const { defaults } = SnowSettings;
  let settings = await SnowSettings.load();

  // Each slider gets a reset button that is shown only while its value differs from the default.
  // It always takes up its space, so showing it doesn't move anything.
  const text = (input, value) => (value === 0 && input.dataset.zero) || `${value}${input.dataset.unit}`;
  const RESET_ICON =
    '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3 8a5 5 0 1 0 1.6-3.7"/><path d="M4.5 1.8v2.7h2.7"/></svg>';
  const resets = new Map();
  for (const input of inputs) {
    if (input.type !== "range") continue;
    const key = input.dataset.key;
    const name = document.querySelector(`label[for="${input.id}"]`).textContent;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reset";
    button.innerHTML = RESET_ICON;
    button.setAttribute("aria-label", `Reset ${name.toLowerCase()}`);
    button.title = `Reset to ${text(input, defaults[key])}`;
    button.addEventListener("click", () => {
      change({ ...settings, [key]: defaults[key] });
      input.focus(); // the button hides itself, so don't leave focus on it
    });
    input.parentElement.querySelector("output").before(button);
    resets.set(input, button);
  }

  function show() {
    for (const input of inputs) {
      const value = settings[input.dataset.key];
      if (input.type === "checkbox") {
        input.checked = value;
        continue;
      }
      const [min, max] = SnowSettings.ranges[input.dataset.key];
      [input.min, input.max] = [min, max];
      input.value = value;
      // Where the thumb's centre sits, so the accent fill ends under it (the thumb is 20 px).
      input.style.setProperty("--fill", `calc(10px + (100% - 20px) * ${(value - min) / (max - min)})`);
      input.parentElement.querySelector("output").value = text(input, value);
      resets.get(input).classList.toggle("shown", value !== defaults[input.dataset.key]);
    }
  }
  function change(next) {
    settings = SnowSettings.clean(next);
    show();
    SnowSettings.save(settings);
  }
  for (const input of inputs) {
    input.addEventListener("input", () => {
      change({ ...settings, [input.dataset.key]: input.type === "checkbox" ? input.checked : input.valueAsNumber });
    });
  }

  async function send(type) {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    try {
      return await chrome.tabs.sendMessage(tab.id, { type });
    } catch {
      return null; // not a Claude tab, or it was open before the extension was installed
    }
  }
  async function refresh(type = "status") {
    const status = await send(type);
    let text = "";
    if (!status) text = "Open a new chat on claude.ai to use this. If it’s already open, refresh the tab.";
    else if (!status.found && status.snow) text = "Claude’s snow has changed and Snowroll can’t hook into it any more.";
    else if (!status.found) text = "No snow on this page. Open a new chat and check the snowflake button at the top is on.";
    $("#notice").textContent = text;
    $("#notice").hidden = !text;
  }
  for (const button of document.querySelectorAll("[data-action]")) {
    button.addEventListener("click", () => refresh(button.dataset.action));
  }

  show();
  refresh();
})();
