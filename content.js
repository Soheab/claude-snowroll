"use strict";
(async () => {
  const EDITOR = [
    '[contenteditable="true"][aria-label*="prompt" i]',
    'form [contenteditable="true"]',
    '[contenteditable="true"][role="textbox"]',
    'textarea[aria-label*="prompt" i]',
  ];

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.id = "snowroll-overlay";
  canvas.style.cssText =
    "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:5;display:none";

  const engine = new SnowEngine(canvas);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  engine.settings = await SnowSettings.load();
  document.body.append(canvas);

  let bar = null; // the rounded box around the editor
  let editor = null;
  let radius = 0;
  let lastScan = -Infinity;
  let lastFrame = 0;

  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 200 && r.height > 10 && el.checkVisibility();
  };

  function parseColor(css) {
    const [r = 0, g = 0, b = 0, a = 1] = (css.match(/[\d.]+/g) ?? []).map(Number);
    return { light: 0.299 * r + 0.587 * g + 0.114 * b, a };
  }

  // Claude's class names change often, so find the bar by what it looks like:
  // the nearest wide ancestor of the editor with rounded corners and a surface.
  function findBar() {
    editor = null;
    for (const selector of EDITOR) {
      editor = [...document.querySelectorAll(selector)].find(visible) ?? null;
      if (editor) break;
    }
    if (!editor) return null;
    const width = editor.getBoundingClientRect().width;
    let el = editor;
    for (let depth = 0; el && el !== document.body && depth < 12; depth++, el = el.parentElement) {
      const style = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const surface =
        parseColor(style.backgroundColor).a > 0 && style.backgroundColor !== "transparent"
          ? true
          : style.boxShadow !== "none" || parseFloat(style.borderTopWidth) > 0;
      if (parseFloat(style.borderTopLeftRadius) >= 8 && surface && rect.width >= width) return el;
    }
    return null;
  }

  function scan() {
    bar = findBar();
    if (!bar) return;
    radius = parseFloat(getComputedStyle(bar).borderTopLeftRadius) || 0;
    // Text colour is the reliable theme signal: dark text means a light page.
    engine.lightPage = parseColor(getComputedStyle(editor).color).light < 128;
  }

  const wanted = () =>
    engine.settings.enabled && (engine.settings.inChats || /^\/(new)?\/?$/.test(location.pathname));

  // Claude's own snow button, when the page has one.
  function claudeSnow() {
    return [...document.querySelectorAll("button[aria-label]")].find((b) =>
      /^turn snow (on|off)$/i.test(b.getAttribute("aria-label").trim()),
    );
  }
  const claudeSnowOn = () => /off$/i.test(claudeSnow()?.getAttribute("aria-label").trim() ?? "");

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    if (!wanted()) {
      if (canvas.style.display !== "none") {
        canvas.style.display = "none";
        engine.setBox(null);
      }
      return;
    }
    canvas.style.display = "block";
    if (!canvas.isConnected) document.body.append(canvas);
    if (now - lastScan > 1000 || (bar && !bar.isConnected)) {
      lastScan = now;
      scan();
    }

    const dpr = Math.min(2, devicePixelRatio || 1);
    if (engine.width !== innerWidth || engine.height !== innerHeight || engine.dpr !== dpr) {
      engine.resize(innerWidth, innerHeight, dpr);
    }

    const rect = bar?.getBoundingClientRect();
    engine.setBox(
      rect?.width
        ? { x: rect.left, y: rect.top, w: rect.width, h: rect.height, r: Math.min(radius, rect.height / 2) }
        : null,
    );
    // Keep flakes out of the sidebar.
    const main = document.querySelector("main")?.getBoundingClientRect();
    const left = main?.width ? main.left : 0;
    const right = main?.width ? main.right : innerWidth;
    engine.still = motion.matches;
    engine.step(dt, { x: left, y: 0, w: right - left, h: innerHeight });
    engine.draw();
  }

  addEventListener(
    "pointermove",
    (e) => {
      if (wanted()) engine.pointer(e.clientX, e.clientY, e.timeStamp);
    },
    { passive: true, capture: true },
  );

  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === "local" && changes.snow) engine.settings = SnowSettings.clean(changes.snow.newValue);
  });

  chrome.runtime.onMessage.addListener((message, _sender, reply) => {
    if (message.type === "fill") engine.fill();
    if (message.type === "clear") engine.clear();
    if (message.type === "claude-snow-off" && claudeSnowOn()) claudeSnow().click();
    // Let the page re-render its button before reporting back.
    setTimeout(() => reply({ claudeSnowOn: claudeSnowOn(), shown: wanted(), foundBar: Boolean(bar) }), 150);
    return true;
  });

  requestAnimationFrame(frame);
})();
