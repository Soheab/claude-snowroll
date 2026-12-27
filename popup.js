"use strict";
(async () => {
  const $ = (selector) => document.querySelector(selector);
  const msg = (key) => chrome.i18n.getMessage(key);
  document.documentElement.lang = chrome.i18n.getUILanguage();
  for (const element of document.querySelectorAll("[data-i18n]")) {
    element.textContent = msg(element.dataset.i18n);
  }
  $("#ground").dataset.zero = msg("off");
  const inputs = [...document.querySelectorAll("[data-key]")];
  const { defaults } = SnowSettings;
  let settings = await SnowSettings.load();

  // Each slider gets a reset button that is shown only while its value differs from the default.
  // It always takes up its space, so showing it doesn't move anything.
  const text = (input, value) => (value === 0 && input.dataset.zero) || `${value}${input.dataset.unit}`;
  const RESET_ICON =
    '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M3 8a5 5 0 1 0 1.6-3.7"/><path d="M4.5 1.8v2.7h2.7"/></svg>';
  const DICE_ICON =
    '<svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.3">' +
    '<rect x="2.5" y="2.5" width="11" height="11" rx="2.5"/>' +
    '<g fill="currentColor" stroke="none"><circle cx="5.6" cy="5.6" r="1"/><circle cx="10.4" cy="10.4" r="1"/><circle cx="8" cy="8" r="1"/></g></svg>';

  // A random value the slider could land on itself, so it lines up with its steps.
  function randomFor(input) {
    const [min, max] = SnowSettings.ranges[input.dataset.key];
    const step = Number(input.step) || 1;
    const value = min + step * Math.floor(Math.random() * (Math.floor((max - min) / step) + 1));
    return Math.round(value * 1000) / 1000;
  }

  const iconButton = (className, icon, label, title) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `icon ${className}`;
    button.innerHTML = icon;
    button.setAttribute("aria-label", label);
    button.title = title;
    return button;
  };

  const resets = new Map();
  for (const input of inputs) {
    if (input.type !== "range") continue;
    const key = input.dataset.key;
    const name = document.querySelector(`label[for="${input.id}"]`).textContent;
    const output = input.parentElement.querySelector("output");

    const dice = iconButton("dice", DICE_ICON, `${msg("random")}: ${name}`, msg("random"));
    dice.addEventListener("click", () => change({ ...settings, [key]: randomFor(input) }));

    const reset = iconButton("reset", RESET_ICON, `${msg("reset")}: ${name}`, `${msg("reset")}: ${text(input, defaults[key])}`);
    reset.addEventListener("click", () => {
      change({ ...settings, [key]: defaults[key] });
      input.focus(); // the button hides itself, so don't leave focus on it
    });

    output.before(dice, reset);
    resets.set(input, reset);
  }

  // Every slider and the two snow switches. "Use my settings" and undo are left as they are.
  $("#randomise").addEventListener("click", () => {
    const next = { ...settings, fallApart: Math.random() < 0.5, linkFlakes: Math.random() < 0.5 };
    for (const input of resets.keys()) next[input.dataset.key] = randomFor(input);
    change(next);
  });

  // Every slider and the two snow switches back to Claude's defaults; "Use my settings" and undo stay.
  const RESETTABLE = () => [...[...resets.keys()].map((input) => input.dataset.key), "fallApart", "linkFlakes"];
  const atDefaults = () => RESETTABLE().every((key) => settings[key] === defaults[key]);
  $("#resetAll").addEventListener("click", () => {
    if (atDefaults()) return;
    const next = { ...settings };
    for (const key of RESETTABLE()) next[key] = defaults[key];
    change(next);
  });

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
    const resetAll = $("#resetAll");
    resetAll.setAttribute("aria-disabled", String(atDefaults()));
    resetAll.title = atDefaults() ? msg("defaults") : msg("resetAll");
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
    let note = "";
    if (!status) note = msg("open");
    else if (!status.found && status.snow) note = msg("changed");
    else if (!status.found) note = msg("missing");
    $("#notice").textContent = note;
    $("#notice").hidden = !note;
  }
  for (const button of document.querySelectorAll("[data-action]")) {
    button.addEventListener("click", () => refresh(button.dataset.action));
  }

  show();
  refresh();
})();
