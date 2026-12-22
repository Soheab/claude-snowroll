"use strict";
// Runs in the page, before Claude's own code. It contains none of that code: it waits for the
// snow objects to be created, then wraps a few of their methods.
(() => {
  const NATIVE_MAX = 5300; // ball mass at which Claude's snow collapses a ball
  const NATIVE_MAX_WIDTH = 65; // the same limit as a width in px
  const massOf = (width) => 1.6 * Math.PI * (width / 2) ** 2;

  let tuning = null; // null: leave everything as Claude ships it
  let sim = null; // newest pile + balls on the text bar
  let mounds = null; // newest slow-growing mounds
  const patched = new WeakSet();
  const bases = new WeakMap(); // original values of things we scale

  // ---- finding the snow ----
  // Class names are minified but field names aren't. A setter on Object.prototype sees the first
  // assignment of a distinctive field, which hands us the object being constructed.
  function watch(field, methods, found) {
    Object.defineProperty(Object.prototype, field, {
      configurable: true,
      enumerable: false,
      get: () => undefined,
      set(value) {
        if (this === null || typeof this !== "object") return;
        Object.defineProperty(this, field, { value, writable: true, enumerable: true, configurable: true });
        const proto = Object.getPrototypeOf(this);
        if (proto && methods.every((m) => typeof proto[m] === "function")) found(this, proto);
      },
    });
  }

  // If Claude's snow changes shape, our part is skipped and theirs carries on.
  function safely(task) {
    try {
      return task();
    } catch {
      return undefined;
    }
  }

  function wrap(proto, method, make) {
    const original = proto[method];
    proto[method] = make(original);
  }
  function once(proto, patch) {
    if (patched.has(proto)) return;
    patched.add(proto);
    patch(proto);
  }

  // ---- snowballs ----
  const maxMass = () => (tuning && tuning.maxBall !== NATIVE_MAX_WIDTH ? massOf(tuning.maxBall) : null);

  watch("ploppedInHand", ["move", "make", "stepPlops", "plop", "carries"], (_balls, proto) =>
    once(proto, () => {
      // `move` is where a ball gains mass, both from rolling and from being dragged through snow.
      wrap(proto, "move", (original) => function (ball, ...rest) {
        const before = ball.mass;
        original.call(this, ball, ...rest);
        if (!tuning || !(ball.mass > before)) return;
        const grown = before + ((ball.mass - before) * tuning.collect) / 100;
        const max = maxMass();
        ball.mass = max === null ? grown : Math.min(grown, Math.max(before, max));
      });

      wrap(proto, "make", (original) => function (at, mass, ...rest) {
        // Masses under 1 are the empty hand of a grab, not a real ball yet.
        if (tuning && mass > 1) {
          mass *= (tuning.startSize / 100) ** 2;
          const max = maxMass();
          if (max !== null) mass = Math.min(mass, max * 0.9);
        }
        return original.call(this, at, mass, ...rest);
      });

      // Claude's limit is a constant, so hide oversized balls from it and apply ours instead.
      wrap(proto, "stepPlops", (original) => function (...args) {
        const max = maxMass();
        if (max === null) return original.apply(this, args);
        const hidden = new Map();
        for (const ball of [...this.all]) {
          const full = ball.mass >= max * 0.999;
          if (full && tuning.fallApart && ball.grounded && !this.carries(ball)) this.plop([ball]);
          else if (ball.mass >= NATIVE_MAX) {
            hidden.set(ball, ball.mass);
            ball.mass = NATIVE_MAX - 1;
          }
        }
        const result = original.apply(this, args);
        for (const [ball, mass] of hidden) if (ball.mass === NATIVE_MAX - 1) ball.mass = mass;
        return result;
      });
    }),
  );

  // ---- how high and how fast ----
  const DRIFT_PX = 10; // the thin layer on the text bar at 100%
  const MOUND_PX = 82; // the peak of the mounds at 100%
  const DRIFT_MAX = 3; // past ~38 px the mouse stops pushing the thin layer
  const heightScale = () => (tuning ? tuning.height / 100 : 1);
  const driftScale = () => Math.min(heightScale(), DRIFT_MAX);
  // Whatever height the thin layer can't take goes into the mounds instead.
  const moundScale = () => heightScale() + ((heightScale() - driftScale()) * DRIFT_PX) / MOUND_PX;
  // Exactly 1 at the defaults, and 0 when no snow falls and the link is on.
  const buildRate = () => (tuning ? tuning.buildSpeed * (tuning.linkFlakes ? tuning.flakes / 100 : 1) : 1);

  // ---- the pile on the text bar ----
  function fitDrift(drift) {
    const scale = driftScale();
    const known = bases.get(drift);
    if (known?.scale === scale || (!known && scale === 1)) return;
    const full = known?.full ?? drift.fullDepth.slice();
    if (!known) {
      // Brand new pile (page load or resize): keep how full it was.
      for (let i = 0; i < drift.width; i++) {
        drift.depth[i] *= scale;
        drift.mass[i] *= scale;
      }
    }
    drift.fullDepth = full.map((depth) => depth * scale);
    bases.set(drift, { full, scale });
    for (let i = 0; i < drift.width; i++) drift.cut(i, drift.fullDepth[i]);
  }

  watch("unthrownMass", ["buildUp", "cut", "add", "spray"], (_drift, proto) =>
    once(proto, () => {
      wrap(proto, "buildUp", (original) => function (seconds) {
        safely(() => fitDrift(this));
        return original.call(this, tuning ? seconds * buildRate() : seconds);
      });
    }),
  );

  // ---- the bigger mounds that grow over minutes ----
  function fitMounds(pile) {
    const scale = moundScale();
    const known = bases.get(pile) ?? { scale: 1 };
    if (known.scale === scale) return;
    const ratio = scale / known.scale;
    pile.fullDepth = pile.fullDepth.map((depth) => depth * ratio);
    pile.depthByStage = pile.depthByStage.map((stages) => stages.map((depth) => depth * ratio));
    bases.set(pile, { scale });
  }

  // Claude keeps the mounds 20 px under `aboveBox`. On claude.ai that is the top of its snow canvas,
  // which runs behind the page header: normal mounds never get near it, but tall ones would. Above
  // 100% we hold them under the lowest button or header above the bar instead (or the top of the
  // window), less a gap. Claude's own limit still applies if it is the tighter one.
  const TOP_GAP = 8;
  const SIDE_GAP = 24;
  const BLOCKERS =
    'button, a[href], input, select, textarea, summary, header, [role="banner"], [role="button"], ' +
    '[role="link"], [role="menuitem"], [role="tab"], [tabindex]:not([tabindex="-1"])';
  let room = { at: -Infinity, value: null };

  function measureRoom() {
    const bar = document.querySelector("[data-cds-part=composer-card]");
    const box = bar?.getBoundingClientRect();
    if (!box || !(box.width > 0) || !(box.top > 0)) return null;
    let ceiling = TOP_GAP;
    for (const el of document.querySelectorAll(BLOCKERS)) {
      if (bar.contains(el) || el.contains(bar)) continue;
      const r = el.getBoundingClientRect();
      if (!(r.width > 0 && r.height > 0) || r.bottom > box.top) continue;
      if (r.right < box.left - SIDE_GAP || r.left > box.right + SIDE_GAP) continue;
      if (el.checkVisibility?.({ visibilityProperty: true, opacityProperty: true }) === false) continue;
      ceiling = Math.max(ceiling, r.bottom + TOP_GAP);
    }
    return box.top - ceiling;
  }

  function withinRoom(limits) {
    if (heightScale() <= 1 || !limits || typeof limits !== "object" || !Number.isFinite(limits.aboveBox)) return limits;
    const now = performance.now();
    if (now - room.at > 500) room = { at: now, value: measureRoom() }; // measuring forces a layout
    if (room.value === null) return limits;
    // The thin layer sits under the mounds, so whatever it adds over its usual depth comes off too.
    const free = Math.max(0, room.value - (driftScale() - 1) * DRIFT_PX);
    if (!(free < limits.aboveBox)) return limits;
    const copy = Object.assign(Object.create(Object.getPrototypeOf(limits)), limits);
    Object.defineProperty(copy, "aboveBox", { value: free, writable: true, enumerable: true, configurable: true });
    return copy;
  }

  watch("groundDepth", ["fitBox", "keepWithin", "grow", "dig"], (owner, proto) => {
    mounds = owner;
    once(proto, () => {
      // Runs just before Claude checks how much room there is, so taller mounds still respect it.
      wrap(proto, "keepWithin", (original) => function (limits, ...rest) {
        mounds = this;
        safely(() => fitMounds(this.onBox));
        const kept = safely(() => withinRoom(limits)) ?? limits;
        return original.call(this, kept, ...rest);
      });
      wrap(proto, "grow", (original) => function (seconds, ...rest) {
        return original.call(this, tuning ? seconds * buildRate() : seconds, ...rest);
      });
    });
  });

  // ---- falling flakes ----
  function fitLook(look) {
    let base = bases.get(look);
    if (!base) {
      base = { scale: look.flakeScale, far: look.farAlpha, near: look.nearAlpha };
      bases.set(look, base);
    }
    if (!tuning) {
      look.flakeScale = base.scale;
    } else {
      const { size = 1, speed = 1, amount = 1 } = base.scale ?? {};
      look.flakeScale = {
        size: (size * tuning.flakeSize) / 100,
        speed: (speed * tuning.flakeSpeed) / 100,
        amount: Math.max(0.001, (amount * tuning.flakes) / 100), // an exact 0 would divide by zero
      };
    }
    const none = tuning?.flakes === 0;
    look.farAlpha = none ? 0 : base.far;
    look.nearAlpha = none ? 0 : base.near;
  }

  watch("painted", ["draw", "isStale", "repaint"], (_painter, proto) =>
    once(proto, () => {
      // The pile painter is handed the theme that the flakes also read.
      wrap(proto, "draw", (original) => function (context, brush, ...rest) {
        if (brush?.look) safely(() => fitLook(brush.look));
        return original.call(this, context, brush, ...rest);
      });
    }),
  );

  // ---- undo and redo ----
  const past = [];
  const future = [];
  let stroke = null; // the touch in progress: { before, last }
  let lastStep = -Infinity; // when the snow last ran; it stops on pages without it
  let lastTyped = -Infinity;
  let lastUndo = -Infinity;

  const piles = () => (mounds ? [mounds.onBox, mounds.ground] : []);

  function snapshot() {
    const { drift, balls } = sim;
    return {
      scale: driftScale(), // the thin layer's scale, so a later height change can stretch it back
      drift: { depth: drift.depth.slice(), mass: drift.mass.slice() },
      piles: piles().map((pile) => ({ stage: pile.stage.slice(), depth: pile.depth.slice() })),
      balls: structuredClone(balls.all), // keeps links between stacked balls
    };
  }

  // Copy saved columns back, stretching them if the text bar has changed width since.
  function put(target, saved, scale = 1) {
    const step = (saved.length - 1) / Math.max(1, target.length - 1);
    for (let i = 0; i < target.length; i++) target[i] = (saved[Math.round(i * step)] ?? 0) * scale;
  }

  function restore(saved) {
    const { drift, balls, bank } = sim;
    const scale = driftScale() / saved.scale;
    put(drift.depth, saved.drift.depth, scale);
    put(drift.mass, saved.drift.mass, scale);
    drift.loose.fill(0);
    drift.crumbs = [];
    piles().forEach((pile, i) => {
      if (!saved.piles[i]) return;
      put(pile.stage, saved.piles[i].stage);
      pile.cutTo.fill(Infinity);
      pile.fallSpeed.fill(0);
      pile.grow(0);
    });
    if (mounds) mounds.grains = [];
    bank.clear();
    balls.held = balls.pushed = balls.tug = undefined;
    balls.plops = [];
    balls.all = structuredClone(saved.balls);
    seen.clear(); // these are copies, not balls that fell
    const stretch = drift.depth.length / saved.drift.depth.length;
    for (const ball of balls.all) ball.x *= stretch;
  }

  function remember(before, at) {
    past.push({ state: before, at });
    if (past.length > 50) past.shift();
    future.length = 0;
  }

  // How much a touch really changed, so brushing past the bar doesn't fill up the history.
  function changed(before) {
    const removed = (was, now) =>
      was.length === now.length ? was.reduce((sum, depth, i) => sum + Math.max(0, depth - now[i]), 0) : Infinity;
    const { drift, balls } = sim;
    let total = removed(before.drift.depth, drift.depth);
    piles().forEach((pile, i) => {
      if (before.piles[i]) total += removed(before.piles[i].depth, pile.depth);
    });
    if (before.balls.length !== balls.all.length) return Infinity;
    balls.all.forEach((ball, i) => {
      total += Math.hypot(ball.x - before.balls[i].x, ball.z - before.balls[i].z);
    });
    return total;
  }

  function endStroke() {
    if (stroke && changed(stroke.before) > 30) remember(stroke.before, stroke.last);
    stroke = null;
  }

  function travel(from, to, now) {
    const entry = from.pop();
    to.push({ state: snapshot(), at: now });
    restore(entry.state);
    lastUndo = now;
  }

  const running = () => sim !== null && performance.now() - lastStep < 2000;

  // ---- snowballs dropping off the bar, for floor.js ----
  // A ball that disappears while well above or below the bar has gone over the edge (one that breaks
  // up does so on the bar). floor.js puts it on the floor: `along` is where across the bar, 0..1.
  const widthOf = (mass) => 2 * Math.sqrt(mass / (1.6 * Math.PI));
  let seen = new Map(); // ball -> where it was on the last step
  function watchFalls({ balls, drift }) {
    const now = new Map();
    for (const ball of balls.all) now.set(ball, { x: ball.x, z: ball.z, mass: ball.mass });
    for (const [ball, was] of seen) {
      if (now.has(ball) || !(Math.abs(was.z) > 30) || !(was.mass > 1)) continue;
      const detail = JSON.stringify({ along: was.x / drift.width, width: widthOf(was.mass), z: was.z });
      document.dispatchEvent(new CustomEvent("snowroll:ball-fell", { detail }));
    }
    seen = now;
  }

  watch("gathered", ["point", "canGrab", "grab", "step"], (owner, proto) => {
    sim = owner;
    once(proto, () => {
      wrap(proto, "step", (original) => function (...args) {
        sim = this;
        const now = (lastStep = performance.now());
        const { balls, bank, pointer } = this;
        const moving = pointer !== this.lastPointer || Boolean(balls.held);
        if (!tuning?.undo || (!moving && !stroke)) return original.apply(this, args);

        const before = !stroke && pointer.z > -400 && pointer.z < 400 ? safely(snapshot) : null;
        const strain = bank.strain;
        const result = original.apply(this, args);
        const touching = safely(
          () =>
            bank.mass > 0 ||
            bank.strain !== strain ||
            Boolean(balls.pushed ?? balls.held) ||
            piles().some((pile) => pile.cutTo.some(Number.isFinite)),
        );
        if (moving && touching) {
          if (!stroke && before) stroke = { before, last: now };
          if (stroke) stroke.last = now;
        } else if (stroke && now - stroke.last > 400) {
          safely(endStroke);
        }
        return result;
      });
      wrap(proto, "step", (original) => function (...args) {
        const result = original.apply(this, args);
        if (tuning?.ground > 0) safely(() => watchFalls(this));
        else seen.clear();
        return result;
      });
    });
  });

  addEventListener("input", () => (lastTyped = performance.now()), true);
  addEventListener(
    "keydown",
    (event) => {
      if (event.key.toLowerCase() !== "z" || !(event.ctrlKey || event.metaKey) || event.altKey) return;
      if (!tuning?.undo || !running()) return;
      // Leave search boxes, dialogs and other fields alone.
      const field = event.target.closest?.("input, textarea, [contenteditable=true]");
      if (field && !field.closest("[data-cds-part=composer-card]")) return;

      endStroke();
      const now = performance.now();
      if (event.shiftKey) {
        if (!future.length || lastUndo < lastTyped) return;
        travel(future, past, now);
      } else {
        // Whatever you did last is what gets undone: typing goes to the text box.
        if (!past.length || past.at(-1).at < lastTyped) return;
        travel(past, future, now);
      }
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    true,
  );

  // ---- buttons ----
  function fill() {
    const { drift } = sim;
    fitDrift(drift);
    for (let i = 0; i < drift.width; i++) drift.add(i, Math.max(0, drift.fullDepth[i] - drift.depth[i]), 1);
    mounds?.onBox.stage.fill(32);
    mounds?.onBox.grow(0);
  }
  function clear() {
    const { drift, balls, bank } = sim;
    drift.depth.fill(0);
    drift.mass.fill(0);
    bank.clear();
    balls.held = balls.pushed = balls.tug = undefined;
    balls.all = [];
    seen.clear();
    mounds?.onBox.stage.fill(0);
    mounds?.onBox.grow(0);
  }

  // ---- messages from bridge.js (JSON strings, so nothing is shared between the two worlds) ----
  document.addEventListener("snowroll:to-page", (event) => {
    let message;
    try {
      message = JSON.parse(event.detail);
    } catch {
      return;
    }
    if (message.type === "tuning") tuning = message.tuning?.enabled ? message.tuning : null;
    if (sim && (message.type === "fill" || message.type === "clear")) {
      safely(() => {
        endStroke();
        remember(snapshot(), performance.now());
        if (message.type === "fill") fill();
        else clear();
      });
    }
    // For troubleshooting: where Claude's snowballs are right now, in its own units.
    const inspect =
      message.type === "inspect" && sim
        ? safely(() => ({
            width: sim.drift.width,
            tuning,
            balls: sim.balls.all.map((b) => ({ x: b.x, z: b.z, mass: b.mass, keys: Object.keys(b) })),
          }))
        : undefined;
    document.dispatchEvent(new CustomEvent("snowroll:from-page", { detail: JSON.stringify({ found: Boolean(sim), inspect }) }));
  });
})();
