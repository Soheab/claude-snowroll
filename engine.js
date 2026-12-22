"use strict";
// Snow simulation + drawing. Knows nothing about claude.ai or the extension APIs:
// it gets a canvas, a box for snow to sit on, and pointer positions.
var SnowEngine = (() => {
  const COL = 2; // px per pile column
  const GRAVITY = 1500; // px/s²
  const DUST = 0.6; // px of snow too thin to draw
  const IDLE_MELT = 8; // seconds before an untouched ball sinks back into the pile

  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const radiusOf = (area) => Math.sqrt(area / Math.PI);

  // Smooth 1D value noise in 0..1
  function noise(x) {
    const hash = (n) => {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    const i = Math.floor(x);
    const f = x - i;
    const u = f * f * (3 - 2 * f);
    return hash(i) * (1 - u) + hash(i + 1) * u;
  }

  function mix(hex, target, amount) {
    const n = parseInt(hex.slice(1), 16);
    const rgb = [n >> 16, (n >> 8) & 255, n & 255];
    return `rgb(${rgb.map((c, i) => Math.round(c + (target[i] - c) * amount)).join(",")})`;
  }

  return class SnowEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.settings = { ...SnowSettings.defaults };
      this.pile = new Float32Array(0);
      this.box = null;
      this.ball = null;
      this.falling = []; // balls that rolled off the edge
      this.flakes = [];
      this.last = null; // last pointer position
      this.drag = 0; // horizontal travel through the snow before a ball forms
      this.still = false; // reduced motion
      this.lightPage = false;
    }

    resize(width, height, dpr) {
      this.width = width;
      this.height = height;
      this.dpr = dpr;
      this.canvas.width = Math.round(width * dpr);
      this.canvas.height = Math.round(height * dpr);
    }

    // ---- pile ----

    setBox(box) {
      if (box) {
        const count = Math.max(2, Math.round(box.w / COL));
        if (count !== this.pile.length) this.resample(count);
        // Keep the ball in place relative to the box when the layout moves.
        if (this.box && this.ball) this.ball.x += box.x - this.box.x;
      } else {
        this.ball = null;
        this.last = null;
      }
      this.box = box;
    }

    resample(count) {
      const old = this.pile;
      const next = new Float32Array(count);
      if (old.length) {
        for (let i = 0; i < count; i++) {
          next[i] = old[Math.round((i / (count - 1)) * (old.length - 1))];
        }
      }
      this.pile = next;
    }

    // Highest the snow may get in a column: lumpy, tapering at the ends.
    limit(i) {
      const x = i * COL;
      const edge = Math.min(x, (this.pile.length - 1) * COL - x);
      const taper = Math.sqrt(clamp(edge / 22, 0, 1));
      const lumps = 0.62 + 0.26 * noise(x / 70) + 0.12 * noise(x / 19 + 50);
      return this.settings.maxHeight * lumps * taper;
    }

    // Top edge of the box, following its rounded corners.
    ground(x) {
      const { x: left, y, w, r } = this.box;
      const edge = Math.min(x - left, left + w - x);
      if (edge >= r) return y;
      const d = r - Math.max(0, edge);
      return y + r - Math.sqrt(Math.max(0, r * r - d * d));
    }

    column(x) {
      return clamp(Math.round((x - this.box.x) / COL), 0, this.pile.length - 1);
    }

    surface(x) {
      return this.ground(x) - this.pile[this.column(x)];
    }

    fill() {
      for (let i = 0; i < this.pile.length; i++) this.pile[i] = this.limit(i);
    }

    clear() {
      this.pile.fill(0);
      this.ball = null;
      this.falling = [];
    }

    grow(dt) {
      const { pile } = this;
      const rate = dt / this.settings.buildTime;
      for (let i = 0; i < pile.length; i++) {
        const limit = this.limit(i);
        if (pile[i] < limit) {
          const uneven = 0.75 + 0.5 * noise(i / 14 + 200);
          pile[i] = Math.min(limit, pile[i] + limit * rate * uneven);
        } else if (pile[i] > limit) {
          // Lowered the height, or a ball melted here: settle instead of snapping.
          pile[i] = Math.max(limit, pile[i] - Math.max(6, pile[i] - limit) * dt * 1.5);
        }
      }
      // Soften steep walls left behind by the ball. The ball itself holds back the wall it's touching.
      const held = this.ball ? this.column(this.ball.x) : -1;
      const hold = this.ball ? this.ball.r / COL + 2 : 0;
      const k = Math.min(0.25, dt * 3);
      for (let i = 1; i < pile.length; i++) {
        if (held >= 0 && Math.abs(i - held) < hold) continue;
        const diff = pile[i] - pile[i - 1];
        const extra = Math.abs(diff) - COL * 1.1;
        if (extra > 0) {
          const move = Math.sign(diff) * extra * k;
          pile[i] -= move;
          pile[i - 1] += move;
        }
      }
    }

    // ---- ball ----

    pointer(x, y, time) {
      const prev = this.last;
      this.last = { x, y, time };
      if (!this.box || !prev || this.settings.collect <= 0) return;

      const { box } = this;
      const reach = this.ball ? this.ball.r * 2 : 0;
      const top = box.y - Math.max(this.settings.maxHeight, reach) - 10;
      const inBand = (p) => p.y > top && p.y < box.y + 12;
      if (!inBand(prev) || !inBand(this.last)) {
        this.drag = 0;
        return;
      }

      const dx = x - prev.x;
      if (!dx) return;
      const dir = Math.sign(dx);

      if (!this.ball) {
        if (x < box.x || x > box.x + box.w) return;
        // Crossing the bar to click in it shouldn't make a ball; dragging along it should.
        this.drag += Math.abs(dx);
        if (this.drag < 6 || this.pile[this.column(x)] < 1.5) return;
        this.drag = 0;
        const start = clamp(prev.x, box.x, box.x + box.w);
        this.ball = { x: start, area: 20, r: radiusOf(20), vx: 0, spin: 0, idle: 0 };
      }

      const { ball } = this;
      const gap = ball.r * 0.7;
      const behind = (ball.x - prev.x) * dir > -ball.r;
      const contact = (x + dir * gap - ball.x) * dir;
      if (behind && contact > 0) {
        const seconds = clamp((time - prev.time) / 1000, 0.008, 0.1);
        this.roll(contact * dir);
        if (this.ball) this.ball.vx = clamp(dx / seconds, -900, 900);
      }
    }

    // Move the ball, taking `collect` percent of the snow in every column it crosses.
    roll(dx) {
      const { ball, box, pile } = this;
      const share = this.settings.collect / 100;
      const maxArea = Math.PI * (this.settings.maxBall / 2) ** 2;
      const dir = Math.sign(dx);
      const from = Math.round((ball.x - box.x) / COL);
      const to = Math.round((ball.x + dx - box.x) / COL);
      for (let i = from; i !== to; i += dir) {
        const c = i + dir;
        if (c < 0 || c >= pile.length) continue;
        const room = Math.max(0, maxArea - ball.area);
        const taken = Math.min(pile[c] * share, room / COL);
        pile[c] -= taken;
        ball.area += taken * COL;
      }
      ball.r = radiusOf(ball.area);
      ball.x += dx;
      ball.spin += dx / ball.r;
      ball.idle = 0;
      if (ball.x < box.x - 1 || ball.x > box.x + box.w + 1) {
        const y = box.y - ball.r;
        this.falling.push({ ...ball, y, vx: ball.vx || dir * 60, vy: 0 });
        this.ball = null;
        this.drag = -40; // don't start another ball in the same sweep
      }
    }

    stepBall(dt) {
      const { ball } = this;
      if (ball) {
        if (Math.abs(ball.vx) > 4) {
          ball.vx *= Math.exp(-dt * 5);
          this.roll(ball.vx * dt);
        } else {
          ball.vx = 0;
          ball.idle += dt;
          if (ball.idle > IDLE_MELT) this.melt(dt);
        }
      }
      for (const b of this.falling) {
        b.vy += GRAVITY * dt;
        b.x += clamp(b.vx, -220, 220) * dt;
        b.y += b.vy * dt;
        b.spin += (b.vx * dt) / b.r;
      }
      this.falling = this.falling.filter((b) => b.y - b.r < this.height);
    }

    // Return an abandoned ball's snow to the pile underneath it.
    melt(dt) {
      const { ball, pile } = this;
      const amount = Math.min(ball.area, Math.max(30, ball.area) * dt * 1.2);
      const spread = Math.max(4, Math.round((ball.r * 1.6) / COL));
      const mid = this.column(ball.x);
      let total = 0;
      for (let o = -spread; o <= spread; o++) total += 1 - Math.abs(o) / (spread + 1);
      for (let o = -spread; o <= spread; o++) {
        const i = mid + o;
        if (i < 0 || i >= pile.length) continue;
        pile[i] += (amount / COL) * ((1 - Math.abs(o) / (spread + 1)) / total);
      }
      ball.area -= amount;
      ball.r = radiusOf(Math.max(0, ball.area));
      if (ball.r < 2) this.ball = null;
    }

    // ---- falling snow ----

    newFlake(area, anywhere) {
      const depth = Math.random();
      return {
        x: area.x + Math.random() * area.w,
        y: anywhere ? area.y + Math.random() * area.h : area.y - 4,
        r: 0.6 + depth * 1.3,
        v: 22 + depth * 40,
        phase: Math.random() * 7,
        alpha: 0.35 + depth * 0.5,
      };
    }

    stepFlakes(dt, area) {
      const { flakes, settings, box } = this;
      const want = this.still ? 0 : Math.round(settings.flakes);
      while (flakes.length < want) flakes.push(this.newFlake(area, true));
      flakes.length = want;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += dt;
        f.y += f.v * settings.speed * dt;
        f.x += (settings.wind * 26 + Math.sin(f.phase) * 7) * settings.speed * dt;
        if (f.x < area.x) f.x += area.w;
        else if (f.x > area.x + area.w) f.x -= area.w;
        const onBox =
          box && f.x > box.x && f.x < box.x + box.w && f.y < box.y + box.h && f.y > this.surface(f.x);
        if (onBox || f.y > area.y + area.h) flakes[i] = this.newFlake(area, false);
      }
    }

    // ---- frame ----

    step(dt, area) {
      this.stepFlakes(dt, area);
      if (!this.box) return;
      this.grow(dt);
      this.stepBall(dt);
    }

    draw() {
      const { ctx, settings } = this;
      ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      ctx.clearRect(0, 0, this.width, this.height);
      const shade = mix(settings.color, [122, 142, 170], 0.26);
      const edge = mix(settings.color, [96, 116, 146], 0.6);

      ctx.fillStyle = this.lightPage ? edge : settings.color;
      for (const f of this.flakes) {
        ctx.globalAlpha = (f.alpha * settings.opacity) / 100;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = settings.opacity / 100;
      if (this.box) this.drawPile(shade, edge);
      if (this.ball) {
        const { x, r } = this.ball;
        const cx = clamp(x, this.box.x, this.box.x + this.box.w);
        this.drawBall(x, this.surface(cx) - r + Math.min(3, r * 0.2), this.ball, shade, edge);
      }
      for (const b of this.falling) this.drawBall(b.x, b.y, b, shade, edge);
      ctx.globalAlpha = 1;
    }

    drawPile(shade, edge) {
      const { ctx, pile, box, settings } = this;
      let peak = 0;
      for (const h of pile) peak = Math.max(peak, h);
      if (peak < 0.3) return;

      const step = box.w / (pile.length - 1);
      const top = new Path2D();
      const body = new Path2D();
      for (let i = 0; i < pile.length; i++) {
        const x = box.x + i * step;
        const y = this.ground(x) - Math.max(0, pile[i] - DUST);
        if (i) {
          top.lineTo(x, y);
          body.lineTo(x, y);
        } else {
          top.moveTo(x, y);
          body.moveTo(x, y);
        }
      }
      for (let i = pile.length - 1; i >= 0; i--) {
        const x = box.x + i * step;
        // Overlap the bar by a hair so no gap shows, but only where there is snow.
        body.lineTo(x, this.ground(x) + clamp(pile[i] - DUST, 0, 1.5));
      }
      body.closePath();
      const fill = ctx.createLinearGradient(0, box.y - peak, 0, box.y + 2);
      fill.addColorStop(0, settings.color);
      fill.addColorStop(0.55, settings.color);
      fill.addColorStop(1, shade);
      ctx.fillStyle = fill;
      ctx.fill(body);
      if (this.lightPage) {
        ctx.strokeStyle = edge;
        ctx.lineWidth = 1;
        ctx.stroke(top);
      }
    }

    drawBall(x, y, ball, shade, edge) {
      const { ctx, settings } = this;
      const { r, spin } = ball;
      const fill = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r * 1.05);
      fill.addColorStop(0, settings.color);
      fill.addColorStop(0.6, settings.color);
      fill.addColorStop(1, shade);
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = this.lightPage ? edge : shade;
      ctx.lineWidth = this.lightPage ? 1 : 0.75;
      ctx.stroke();
      if (r < 5) return;
      // Packed-snow creases that turn with the ball, so it reads as rolling.
      ctx.lineCap = "round";
      ctx.lineWidth = Math.max(1, r * 0.06);
      ctx.strokeStyle = shade;
      for (const [angle, dist, length] of [[0, 0.68, 0.9], [2.3, 0.42, 1.1], [3.9, 0.72, 0.7], [5.2, 0.3, 0.8]]) {
        ctx.beginPath();
        ctx.arc(x, y, r * dist, spin + angle, spin + angle + length);
        ctx.stroke();
      }
    }
  };
})();
