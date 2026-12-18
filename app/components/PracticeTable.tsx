"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/* =====================================================================================
   Table model. Units are table units: the playing bed is 1000 by 500 (a 2:1 snooker bed).
   ===================================================================================== */

const L = 1000;
const W = 500;
const R = 12; // ball radius
const RAIL = 50; // wood + cushion margin drawn around the bed
const CUSHION = 18; // green cushion band inside the rail
const BAULK_X = L * 0.2;
const D_RADIUS = W * 0.16;

// Physics (units per second)
const DT = 1 / 240; // fixed step: fast balls move < 1 radius per step
const MAX_SPEED = 2600;
const DECEL = 520; // rolling resistance
const DRAG = 0.35; // speed-proportional loss
const STOP = 4;
const E_BALL = 0.95; // ball-to-ball restitution
const E_CUSHION = 0.74; // cushion restitution
const FOLLOW = 0.62; // how strongly top/back spin acts at first contact
const SIDE = 0.42; // how strongly side spin acts off a cushion
const CUE_LEN = 430;

type Pocket = { x: number; y: number; r: number };
const POCKETS: Pocket[] = [
  { x: -6, y: -6, r: 31 },
  { x: L / 2, y: -12, r: 27 },
  { x: L + 6, y: -6, r: 31 },
  { x: -6, y: W + 6, r: 31 },
  { x: L / 2, y: W + 12, r: 27 },
  { x: L + 6, y: W + 6, r: 31 },
];

type Ball = {
  id: string;
  kind: "cue" | "red" | "colour";
  colour: string;
  value: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  spotX: number;
  spotY: number;
  potted: boolean;
  top: number; // cue ball only: +1 full topspin, -1 full backspin
  side: number; // cue ball only: +1 full right side, -1 full left side
  roll: number; // visual rotation
};

const COLOURS = [
  { id: "yellow", colour: "#F2C94C", value: 2, x: BAULK_X, y: W / 2 + D_RADIUS },
  { id: "green", colour: "#1E8B4D", value: 3, x: BAULK_X, y: W / 2 - D_RADIUS },
  { id: "brown", colour: "#7A4A2A", value: 4, x: BAULK_X, y: W / 2 },
  { id: "blue", colour: "#2F6FD6", value: 5, x: L / 2, y: W / 2 },
  { id: "pink", colour: "#F28AB2", value: 6, x: L * 0.75 - R * 2.5, y: W / 2 },
  { id: "black", colour: "#161616", value: 7, x: L * 0.91, y: W / 2 },
];

function makeBall(id: string, kind: Ball["kind"], colour: string, value: number, x: number, y: number): Ball {
  return { id, kind, colour, value, x, y, vx: 0, vy: 0, spotX: x, spotY: y, potted: false, top: 0, side: 0, roll: 0 };
}

function rack(): Ball[] {
  const balls: Ball[] = [makeBall("cue", "cue", "#F4F0E6", 0, BAULK_X - D_RADIUS * 0.55, W / 2 + D_RADIUS * 0.4)];
  for (const c of COLOURS) balls.push(makeBall(c.id, "colour", c.colour, c.value, c.x, c.y));
  const apexX = L * 0.75;
  const gap = R * 2 + 0.5;
  let n = 0;
  for (let row = 0; row < 5; row++) {
    for (let i = 0; i <= row; i++) {
      balls.push(makeBall(`red${n++}`, "red", "#C42A22", 1, apexX + row * gap * 0.866, W / 2 + (i - row / 2) * gap));
    }
  }
  return balls;
}

const nearPocket = (x: number, y: number) => POCKETS.some((p) => Math.hypot(x - p.x, y - p.y) < p.r + R * 1.5);

type ShotEvents = { potted: Ball[]; firstHit: Ball | null };

/** One fixed physics step. */
function step(balls: Ball[], ev: ShotEvents) {
  for (const b of balls) {
    if (b.potted) continue;
    const sp = Math.hypot(b.vx, b.vy);
    if (sp > 0) {
      const ns = sp - (DECEL + DRAG * sp) * DT;
      if (ns < STOP) {
        b.vx = b.vy = 0;
      } else {
        b.vx *= ns / sp;
        b.vy *= ns / sp;
      }
      b.x += b.vx * DT;
      b.y += b.vy * DT;
      b.roll += (sp * DT) / R;
      if (b.kind === "cue") {
        // Spin wears off as the ball slides into a natural roll.
        b.top *= Math.exp((-sp * DT) / 900);
        b.side *= Math.exp((-sp * DT) / 1800);
      }
    }
    for (const p of POCKETS) {
      if (Math.hypot(b.x - p.x, b.y - p.y) < p.r) {
        b.potted = true;
        b.vx = b.vy = 0;
        ev.potted.push(b);
        break;
      }
    }
    if (b.potted) continue;
    if (!nearPocket(b.x, b.y)) {
      if (b.x < R) cushion(b, 1, 0, R - b.x);
      else if (b.x > L - R) cushion(b, -1, 0, b.x - (L - R));
      if (b.y < R) cushion(b, 0, 1, R - b.y);
      else if (b.y > W - R) cushion(b, 0, -1, b.y - (W - R));
    } else if (b.x < -R * 3 || b.x > L + R * 3 || b.y < -R * 3 || b.y > W + R * 3) {
      b.potted = true;
      b.vx = b.vy = 0;
      ev.potted.push(b);
    }
  }

  for (let i = 0; i < balls.length; i++) {
    const a = balls[i];
    if (a.potted) continue;
    for (let j = i + 1; j < balls.length; j++) {
      const b = balls[j];
      if (b.potted) continue;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const d2 = dx * dx + dy * dy;
      if (d2 >= 4 * R * R || d2 === 0) continue;
      const d = Math.sqrt(d2);
      const nx = dx / d;
      const ny = dy / d;
      const push = (2 * R - d) / 2;
      a.x -= nx * push;
      a.y -= ny * push;
      b.x += nx * push;
      b.y += ny * push;
      const rel = (a.vx - b.vx) * nx + (a.vy - b.vy) * ny;
      if (rel <= 0) continue;
      const cue = a.kind === "cue" ? a : b.kind === "cue" ? b : null;
      const pre = cue ? { vx: cue.vx, vy: cue.vy } : null;
      const imp = ((1 + E_BALL) / 2) * rel;
      a.vx -= imp * nx;
      a.vy -= imp * ny;
      b.vx += imp * nx;
      b.vy += imp * ny;
      if (cue && pre) {
        const other = cue === a ? b : a;
        if (!ev.firstHit) ev.firstHit = other;
        // Follow or draw: topspin keeps the cue ball going, backspin pulls it back.
        if (Math.abs(cue.top) > 0.02) {
          cue.vx += pre.vx * cue.top * FOLLOW;
          cue.vy += pre.vy * cue.top * FOLLOW;
          cue.top *= 0.15;
        }
      }
    }
  }
}

function cushion(b: Ball, nx: number, ny: number, depth: number) {
  b.x += nx * depth;
  b.y += ny * depth;
  const vn = b.vx * nx + b.vy * ny;
  if (vn >= 0) return;
  const sp = Math.hypot(b.vx, b.vy);
  const rx = sp ? -b.vy / sp : 0; // right-hand side of the incoming direction
  const ry = sp ? b.vx / sp : 0;
  b.vx -= (1 + E_CUSHION) * vn * nx;
  b.vy -= (1 + E_CUSHION) * vn * ny;
  if (b.kind === "cue" && Math.abs(b.side) > 0.02) {
    const s = Math.abs(vn) * SIDE * b.side;
    b.vx += rx * s;
    b.vy += ry * s;
    b.side *= 0.5;
  }
}

function freeSpot(balls: Ball[], x: number, y: number) {
  const clear = (px: number, py: number) => balls.every((o) => o.potted || Math.hypot(o.x - px, o.y - py) >= R * 2 + 1);
  if (clear(x, y)) return { x, y };
  for (let k = 1; k < 60; k++) {
    if (x - k * R > R && clear(x - k * R, y)) return { x: x - k * R, y };
    if (x + k * R < L - R && clear(x + k * R, y)) return { x: x + k * R, y };
  }
  return { x, y };
}

/* =====================================================================================
   Aim prediction: the ghost ball, the object ball's line and the cue ball's line after.
   ===================================================================================== */

type Prediction =
  | { type: "ball"; gx: number; gy: number; target: Ball; ox: number; oy: number; olen: number; cx: number; cy: number; clen: number }
  | { type: "cushion"; hx: number; hy: number; rx: number; ry: number };

function predict(balls: Ball[], ang: number, top: number): Prediction {
  const cue = balls[0];
  const dx = Math.cos(ang);
  const dy = Math.sin(ang);
  let best = Infinity;
  let target: Ball | null = null;
  for (const b of balls) {
    if (b === cue || b.potted) continue;
    const mx = b.x - cue.x;
    const my = b.y - cue.y;
    const proj = mx * dx + my * dy;
    if (proj <= 0) continue;
    const perp2 = mx * mx + my * my - proj * proj;
    if (perp2 >= 4 * R * R) continue;
    const t = proj - Math.sqrt(4 * R * R - perp2);
    if (t > 0 && t < best) {
      best = t;
      target = b;
    }
  }
  const tx = dx > 0 ? (L - R - cue.x) / dx : dx < 0 ? (R - cue.x) / dx : Infinity;
  const ty = dy > 0 ? (W - R - cue.y) / dy : dy < 0 ? (R - cue.y) / dy : Infinity;
  const tc = Math.min(tx, ty);
  if (target && best < tc) {
    const gx = cue.x + dx * best;
    const gy = cue.y + dy * best;
    let ox = target.x - gx;
    let oy = target.y - gy;
    const on = Math.hypot(ox, oy) || 1;
    ox /= on;
    oy /= on;
    const cosCut = Math.max(0, dx * ox + dy * oy);
    // Cue ball leaves along the tangent; spin bends that towards follow (top) or draw (back).
    let cx = dx - cosCut * ox;
    let cy = dy - cosCut * oy;
    cx += dx * top * FOLLOW * cosCut;
    cy += dy * top * FOLLOW * cosCut;
    const cn = Math.hypot(cx, cy);
    if (cn > 0.001) {
      cx /= cn;
      cy /= cn;
    }
    return { type: "ball", gx, gy, target, ox, oy, olen: 40 + 170 * cosCut, cx, cy, clen: cn > 0.001 ? 30 + 120 * Math.min(1, cn) : 0 };
  }
  const hx = cue.x + dx * tc;
  const hy = cue.y + dy * tc;
  const rx = tx < ty ? -dx : dx;
  const ry = tx < ty ? dy : -dy;
  return { type: "cushion", hx, hy, rx, ry };
}

/* =====================================================================================
   Drawing. The table and each ball are rendered once into sprites; frames only blit.
   ===================================================================================== */

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function paintTable(ctx: CanvasRenderingContext2D) {
  // Wooden frame
  const wood = ctx.createLinearGradient(0, -RAIL, 0, W + RAIL);
  wood.addColorStop(0, "#4a2c18");
  wood.addColorStop(0.5, "#33200f");
  wood.addColorStop(1, "#24160b");
  ctx.fillStyle = wood;
  roundRect(ctx, -RAIL, -RAIL, L + RAIL * 2, W + RAIL * 2, 30);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,220,170,0.12)";
  ctx.lineWidth = 2;
  roundRect(ctx, -RAIL + 4, -RAIL + 4, L + RAIL * 2 - 8, W + RAIL * 2 - 8, 26);
  ctx.stroke();
  // Wood grain
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.strokeStyle = "#000";
  ctx.lineWidth = 1;
  for (let i = 0; i < 26; i++) {
    const y = -RAIL + 4 + i * ((W + RAIL * 2) / 26);
    ctx.beginPath();
    ctx.moveTo(-RAIL + 10, y);
    ctx.bezierCurveTo(L * 0.3, y + 6, L * 0.6, y - 6, L + RAIL - 10, y + 2);
    ctx.stroke();
  }
  ctx.restore();
  // Rail sights (brass dots)
  ctx.fillStyle = "#d8b56a";
  for (let i = 1; i < 8; i++) {
    if (i === 4) continue;
    const x = (L / 8) * i;
    for (const y of [-RAIL / 2 - 4, W + RAIL / 2 + 4]) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  for (let i = 1; i < 4; i++) {
    const y = (W / 4) * i;
    for (const x of [-RAIL / 2 - 4, L + RAIL / 2 + 4]) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Cushions
  ctx.fillStyle = "#0e3a1f";
  roundRect(ctx, -CUSHION, -CUSHION, L + CUSHION * 2, W + CUSHION * 2, 8);
  ctx.fill();
  // Bed
  const bed = ctx.createRadialGradient(L / 2, W / 2, 30, L / 2, W / 2, L * 0.62);
  bed.addColorStop(0, "#1c6236");
  bed.addColorStop(1, "#124324");
  ctx.fillStyle = bed;
  ctx.fillRect(0, 0, L, W);
  // Felt texture
  ctx.save();
  ctx.globalAlpha = 0.05;
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = i % 2 ? "#000" : "#fff";
    ctx.fillRect((i * 9301 + 49297) % 233280 / 233.28, (i * 49297 + 9301) % 233280 / 466.56, 1.2, 1.2);
  }
  ctx.restore();
  // Cushion nose shadow
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 3;
  ctx.strokeRect(1.5, 1.5, L - 3, W - 3);
  // Baulk line, D and spots
  ctx.strokeStyle = "rgba(220,240,225,0.32)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(BAULK_X, 0);
  ctx.lineTo(BAULK_X, W);
  ctx.moveTo(BAULK_X, W / 2 - D_RADIUS);
  ctx.arc(BAULK_X, W / 2, D_RADIUS, -Math.PI / 2, Math.PI / 2, true);
  ctx.stroke();
  ctx.fillStyle = "rgba(220,240,225,0.4)";
  for (const c of COLOURS) {
    ctx.beginPath();
    ctx.arc(c.x, c.y, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  // Pockets with leather drops
  for (const p of POCKETS) {
    const g = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, p.r + 4);
    g.addColorStop(0, "#000");
    g.addColorStop(0.8, "#050505");
    g.addColorStop(1, "#2a1a0e");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r * 0.98, 0, Math.PI * 2);
    ctx.fill();
  }
}

function makeBallSprite(colour: string, px: number) {
  const c = document.createElement("canvas");
  const size = Math.ceil(px * 2 + 4);
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  const m = size / 2;
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(m, m, px, 0, Math.PI * 2);
  ctx.fill();
  const shade = ctx.createRadialGradient(m - px * 0.3, m - px * 0.35, px * 0.05, m, m, px);
  shade.addColorStop(0, "rgba(255,255,255,0.55)");
  shade.addColorStop(0.25, "rgba(255,255,255,0.08)");
  shade.addColorStop(0.75, "rgba(0,0,0,0.18)");
  shade.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = shade;
  ctx.fill();
  const spec = ctx.createRadialGradient(m - px * 0.38, m - px * 0.42, 0, m - px * 0.38, m - px * 0.42, px * 0.32);
  spec.addColorStop(0, "rgba(255,255,255,0.95)");
  spec.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = spec;
  ctx.fill();
  return c;
}

/** A tapered two-piece cue: chalked tip, ferrule, maple shaft, brass joint, ebony butt with wrap. */
function drawCue(ctx: CanvasRenderingContext2D, x: number, y: number, ang: number, gap: number, chalk: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(ang + Math.PI);
  const s0 = R + 3 + gap;
  const width = (f: number) => 2.6 + f * 4.4; // half-width along the cue
  const seg = (f0: number, f1: number, fill: string | CanvasGradient) => {
    const a = s0 + f0 * CUE_LEN;
    const b = s0 + f1 * CUE_LEN;
    ctx.beginPath();
    ctx.moveTo(a, -width(f0));
    ctx.lineTo(b, -width(f1));
    ctx.lineTo(b, width(f1));
    ctx.lineTo(a, width(f0));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const across = (c0: string, c1: string, c2: string) => {
    const g = ctx.createLinearGradient(0, -7, 0, 7);
    g.addColorStop(0, c0);
    g.addColorStop(0.45, c1);
    g.addColorStop(1, c2);
    return g;
  };
  // Shadow on the cloth
  ctx.save();
  ctx.translate(7, 9);
  ctx.globalAlpha = 0.28;
  seg(0, 1, "#000");
  ctx.restore();
  const tipColour = chalk > 0.25 ? `rgba(70,120,220,${0.5 + chalk * 0.5})` : "#8a6a48";
  seg(0, 0.012, tipColour);
  seg(0.012, 0.042, across("#d9d4c8", "#ffffff", "#bdb7aa"));
  seg(0.042, 0.6, across("#c8a372", "#f1dcb3", "#a98352"));
  seg(0.6, 0.618, across("#9a7a33", "#f4d98c", "#7d5f22"));
  seg(0.618, 0.74, across("#1b0f08", "#5a3720", "#140a05"));
  seg(0.74, 0.92, across("#0d0d0d", "#333333", "#080808"));
  seg(0.92, 1, across("#1b0f08", "#5a3720", "#140a05"));
  // Wrap texture
  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 1;
  for (let f = 0.745; f < 0.92; f += 0.008) {
    const sx = s0 + f * CUE_LEN;
    ctx.beginPath();
    ctx.moveTo(sx, -width(f));
    ctx.lineTo(sx + 2, width(f));
    ctx.stroke();
  }
  ctx.restore();
}

/* =====================================================================================
   Component
   ===================================================================================== */

type Stats = { points: number; brk: number; best: number; shots: number; message: string };
const HELLO = "Tap or drag on the table to aim. Pull the power stick down and let go to shoot.";

function ExpandIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
    </svg>
  );
}
function CollapseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
    </svg>
  );
}

export default function PracticeTable() {
  const root = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const tableLayer = useRef<HTMLCanvasElement | null>(null);
  const sprites = useRef<Map<string, HTMLCanvasElement>>(new Map());
  const view = useRef({ s: 1, portrait: false, dpr: 1 });
  const balls = useRef<Ball[]>(rack());
  const aim = useRef(Math.PI * 0.02);
  const pull = useRef(0); // 0..1 cue pull-back while setting power
  const strike = useRef<{ t0: number; from: number } | null>(null);
  const moving = useRef(false);
  const raf = useRef(0);
  const dirty = useRef(false);
  const ev = useRef<ShotEvents>({ potted: [], firstHit: null });
  const spinRef = useRef({ top: 0, side: 0 });
  const chalkRef = useRef(1);
  const chalking = useRef(0); // timestamp of chalk animation start
  const dragAim = useRef(false);

  const [power, setPower] = useState(0);
  const [spin, setSpin] = useState({ top: 0, side: 0 });
  const [chalk, setChalk] = useState(1);
  const [busy, setBusy] = useState(false);
  const [stats, setStats] = useState<Stats>({ points: 0, brk: 0, best: 0, shots: 0, message: HELLO });
  // Full screen: the table fills the screen (and turns sideways on phones that allow it).
  const [immersive, setImmersive] = useState(false);
  const immersiveRef = useRef(false);
  const usedFullscreen = useRef(false);
  spinRef.current = spin;
  chalkRef.current = chalk;

  /* ---------- coordinates ---------- */
  const setTransform = (ctx: CanvasRenderingContext2D) => {
    const { s, portrait, dpr } = view.current;
    const k = s * dpr;
    if (portrait) ctx.setTransform(0, k, -k, 0, (W + RAIL) * k, RAIL * k);
    else ctx.setTransform(k, 0, 0, k, RAIL * k, RAIL * k);
  };
  const toTable = (clientX: number, clientY: number) => {
    const rect = canvas.current!.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;
    const { s, portrait } = view.current;
    return portrait ? { x: sy / s - RAIL, y: W + RAIL - sx / s } : { x: sx / s - RAIL, y: sy / s - RAIL };
  };

  /* ---------- rendering ---------- */
  const render = useCallback(() => {
    const c = canvas.current;
    const layer = tableLayer.current;
    if (!c || !layer || !layer.width || !layer.height || !c.width) return;
    const ctx = c.getContext("2d")!;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(layer, 0, 0);
    setTransform(ctx);
    const list = balls.current;
    const cue = list[0];
    const { s, dpr } = view.current;
    const k = s * dpr;

    // Aim guide
    if (!moving.current && !strike.current && !cue.potted) {
      const p = predict(list, aim.current, spinRef.current.top);
      ctx.save();
      ctx.lineCap = "round";
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 1.6;
      if (p.type === "ball") {
        ctx.beginPath();
        ctx.moveTo(cue.x, cue.y);
        ctx.lineTo(p.gx, p.gy);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(p.gx, p.gy, R, 0, Math.PI * 2);
        ctx.stroke();
        // object ball line
        ctx.strokeStyle = "rgba(255,255,255,0.9)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(p.target.x + p.ox * R, p.target.y + p.oy * R);
        ctx.lineTo(p.target.x + p.ox * (R + p.olen), p.target.y + p.oy * (R + p.olen));
        ctx.stroke();
        // cue ball line after contact
        if (p.clen > 0) {
          ctx.setLineDash([5, 6]);
          ctx.strokeStyle = "rgba(255,255,255,0.5)";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(p.gx, p.gy);
          ctx.lineTo(p.gx + p.cx * p.clen, p.gy + p.cy * p.clen);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        // target ring
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(p.target.x, p.target.y, R + 3, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(cue.x, cue.y);
        ctx.lineTo(p.hx, p.hy);
        ctx.stroke();
        ctx.setLineDash([5, 6]);
        ctx.strokeStyle = "rgba(255,255,255,0.45)";
        ctx.beginPath();
        ctx.moveTo(p.hx, p.hy);
        ctx.lineTo(p.hx + p.rx * 110, p.hy + p.ry * 110);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath();
        ctx.arc(p.hx, p.hy, R, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Balls (shadow, then sprite)
    for (const b of list) {
      if (b.potted) continue;
      ctx.fillStyle = "rgba(0,0,0,0.32)";
      ctx.beginPath();
      ctx.ellipse(b.x + 3, b.y + 4, R * 1.02, R * 0.92, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const b of list) {
      if (b.potted) continue;
      const sp = sprites.current.get(b.colour);
      if (!sp) continue;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.scale(1 / k, 1 / k);
      ctx.drawImage(sp, -sp.width / 2, -sp.height / 2);
      ctx.restore();
      if (b.kind === "cue") {
        // A small red dot shows the cue ball rolling.
        const a = b.roll;
        ctx.fillStyle = "rgba(196,42,34,0.75)";
        ctx.beginPath();
        ctx.arc(b.x + Math.cos(a) * R * 0.45, b.y + Math.sin(a) * R * 0.2, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Cue stick
    if (!cue.potted && !moving.current) {
      let gap = 6 + pull.current * 110;
      if (strike.current) {
        const t = Math.min(1, (performance.now() - strike.current.t0) / 90);
        gap = strike.current.from * (1 - t * t);
      }
      drawCue(ctx, cue.x, cue.y, aim.current, gap, chalkRef.current);
      // Chalk cube rubbing the tip
      const since = performance.now() - chalking.current;
      if (since < 700) {
        const ang = aim.current + Math.PI;
        const tipX = cue.x + Math.cos(ang) * (R + 3 + gap);
        const tipY = cue.y + Math.sin(ang) * (R + 3 + gap);
        const wob = Math.sin(since / 40) * 3;
        ctx.save();
        ctx.translate(tipX + Math.cos(ang) * -4, tipY + Math.sin(ang) * -4 + wob);
        ctx.rotate(ang);
        ctx.fillStyle = "#2f63c9";
        ctx.fillRect(-12, -9, 14, 18);
        ctx.fillStyle = "#1d3f86";
        ctx.fillRect(-12, -9, 4, 18);
        ctx.restore();
      }
    }
  }, []);

  const requestRender = useCallback(() => {
    if (dirty.current) return;
    dirty.current = true;
    requestAnimationFrame(() => {
      dirty.current = false;
      if (!moving.current) render();
    });
  }, [render]);

  /* ---------- sizing (rebuild table layer + sprites) ---------- */
  const resize = useCallback(() => {
    const el = wrap.current;
    const c = canvas.current;
    if (!el || !c) return;
    const width = el.clientWidth;
    if (width < 40) return; // not laid out yet
    const imm = immersiveRef.current;
    // In the page, orientation follows the whole play area, so the side panel never flips it.
    // Full screen, the table takes whichever way round fits the space it has.
    const portrait = imm ? el.clientHeight > width * 1.05 : (el.parentElement?.clientWidth ?? width) < 640;
    const tw = (portrait ? W : L) + RAIL * 2;
    const th = (portrait ? L : W) + RAIL * 2;
    let s = width / tw;
    const maxH = imm ? Math.max(120, el.clientHeight) : window.innerHeight * (portrait ? 0.7 : 0.8);
    s = Math.min(s, maxH / th);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    view.current = { s, portrait, dpr };
    const pw = Math.round(tw * s * dpr);
    const ph = Math.round(th * s * dpr);
    c.style.width = `${(tw * s).toFixed(1)}px`;
    c.style.height = `${(th * s).toFixed(1)}px`;
    c.width = pw;
    c.height = ph;
    const layer = tableLayer.current ?? document.createElement("canvas");
    layer.width = pw;
    layer.height = ph;
    const lctx = layer.getContext("2d")!;
    setTransform(lctx);
    paintTable(lctx);
    tableLayer.current = layer;
    const px = R * s * dpr;
    sprites.current.clear();
    for (const b of balls.current) if (!sprites.current.has(b.colour)) sprites.current.set(b.colour, makeBallSprite(b.colour, px));
    render();
  }, [render]);

  useEffect(() => {
    resize();
    const ro = new ResizeObserver(() => resize());
    if (wrap.current) ro.observe(wrap.current);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf.current);
    };
  }, [resize]);

  useEffect(() => requestRender(), [spin, chalk, requestRender]);

  /* ---------- full screen ---------- */
  const enterFull = useCallback(async () => {
    immersiveRef.current = true;
    setImmersive(true);
    const el = root.current;
    try {
      if (el?.requestFullscreen && !document.fullscreenElement) {
        await el.requestFullscreen({ navigationUI: "hide" });
        usedFullscreen.current = true;
      }
    } catch {
      /* not allowed here: the fixed overlay still fills the window */
    }
    try {
      // Phones: turn the table sideways, where the browser lets a page do that.
      const o = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
      if (usedFullscreen.current && window.matchMedia("(pointer: coarse)").matches) await o.lock?.("landscape");
    } catch {
      /* orientation lock not supported: the layout adapts either way */
    }
    if (window.matchMedia("(orientation: portrait) and (pointer: coarse)").matches) {
      setStats((s) => (s.shots === 0 ? { ...s, message: "Turn your phone sideways for a bigger table." } : s));
    }
    canvas.current?.focus({ preventScroll: true });
  }, []);

  const exitFull = useCallback(async () => {
    immersiveRef.current = false;
    setImmersive(false);
    try {
      screen.orientation?.unlock?.();
    } catch {
      /* nothing to unlock */
    }
    if (document.fullscreenElement) await document.exitFullscreen().catch(() => {});
    usedFullscreen.current = false;
  }, []);

  useEffect(() => {
    if (!immersive) return;
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) exitFull();
    };
    // Leaving browser full screen (Esc, back gesture) also leaves the table's full screen.
    const onFs = () => {
      if (!document.fullscreenElement && usedFullscreen.current) exitFull();
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      html.style.overflow = before;
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  }, [immersive, exitFull]);

  // After leaving full screen, bring the table back into view. Wait a moment: leaving browser
  // full screen (and turning the phone back upright) restores the old scroll position first.
  const wasImmersive = useRef(false);
  useEffect(() => {
    const left = wasImmersive.current && !immersive;
    wasImmersive.current = immersive;
    if (!left) return;
    const t = window.setTimeout(() => root.current?.scrollIntoView({ block: "start" }), 300);
    return () => window.clearTimeout(t);
  }, [immersive]);

  /* ---------- shot lifecycle ---------- */
  const finishShot = useCallback(() => {
    const list = balls.current;
    const cue = list[0];
    const { potted, firstHit } = ev.current;
    const foul = potted.some((b) => b.kind === "cue");
    const scored = potted.filter((b) => b.kind !== "cue");
    const redsLeft = list.some((b) => b.kind === "red" && !b.potted);
    // Colours come back to their spots while reds remain.
    for (const b of scored) {
      if (b.kind === "colour" && (redsLeft || foul)) {
        const sp = freeSpot(list, b.spotX, b.spotY);
        Object.assign(b, { potted: false, x: sp.x, y: sp.y, vx: 0, vy: 0 });
      }
    }
    if (foul) {
      const sp = freeSpot(list, cue.spotX, cue.spotY);
      Object.assign(cue, { potted: false, x: sp.x, y: sp.y, vx: 0, vy: 0, top: 0, side: 0 });
    }
    const pts = foul ? 0 : scored.reduce((n, b) => n + b.value, 0);
    const cleared = list.every((b) => b.kind === "cue" || b.potted);
    setStats((s) => {
      const brk = foul || pts === 0 ? 0 : s.brk + pts;
      let message: string;
      if (foul) message = "Foul: the white went in. It is back in the D and your break resets.";
      else if (!firstHit) message = "Missed everything. Line up the ghost ball on a red.";
      else if (pts > 0 && cleared) message = `Table cleared! Break of ${brk}. Re-rack to go again.`;
      else if (pts > 0) message = `Pot! +${pts}. Break: ${brk}.`;
      else message = "No pot. Your break starts again.";
      return { ...s, points: s.points + pts, brk, best: Math.max(s.best, brk), message };
    });
    moving.current = false;
    setBusy(false);
    render();
  }, [render]);

  const runPhysics = useCallback(() => {
    let last = performance.now();
    let acc = 0;
    const frame = (now: number) => {
      acc += Math.min(0.05, (now - last) / 1000);
      last = now;
      while (acc >= DT) {
        step(balls.current, ev.current);
        acc -= DT;
      }
      render();
      if (balls.current.every((b) => b.potted || (b.vx === 0 && b.vy === 0))) {
        finishShot();
        return;
      }
      raf.current = requestAnimationFrame(frame);
    };
    raf.current = requestAnimationFrame(frame);
  }, [render, finishShot]);

  const shoot = useCallback(
    (p: number) => {
      if (moving.current || strike.current || p < 0.02) {
        pull.current = 0;
        setPower(0);
        requestRender();
        return;
      }
      const cue = balls.current[0];
      let ang = aim.current;
      let { top, side } = spinRef.current;
      let speed = MAX_SPEED * (0.03 + 0.97 * Math.pow(p, 1.25));
      const offset = Math.hypot(top, side);
      const c = chalkRef.current;
      // Miscue: hitting far off centre with a dry tip.
      const miscue = offset > 0.45 && c < 0.35 && Math.random() < (0.35 - c) * 2.4;
      if (miscue) {
        speed *= 0.3;
        ang += (Math.random() - 0.5) * 0.12;
        top = side = 0;
      }
      setChalk((v) => Math.max(0, v - 0.1 - 0.12 * offset));
      ev.current = { potted: [], firstHit: null };
      strike.current = { t0: performance.now(), from: 6 + p * 110 };
      pull.current = 0;
      setPower(0);
      setBusy(true);
      setStats((s) => ({ ...s, shots: s.shots + 1, message: miscue ? "Miscue! The tip slipped. Chalk your cue." : "Rolling…" }));
      // Animate the cue forward, then hand over to physics.
      const anim = () => {
        render();
        if (performance.now() - strike.current!.t0 < 90) {
          raf.current = requestAnimationFrame(anim);
          return;
        }
        strike.current = null;
        cue.vx = Math.cos(ang) * speed;
        cue.vy = Math.sin(ang) * speed;
        cue.top = top;
        cue.side = side;
        moving.current = true;
        runPhysics();
      };
      raf.current = requestAnimationFrame(anim);
    },
    [render, requestRender, runPhysics]
  );

  const doChalk = () => {
    chalking.current = performance.now();
    setChalk(1);
    const tick = () => {
      render();
      if (performance.now() - chalking.current < 720) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const reset = () => {
    cancelAnimationFrame(raf.current);
    balls.current = rack();
    moving.current = false;
    strike.current = null;
    pull.current = 0;
    aim.current = Math.PI * 0.02;
    setPower(0);
    setBusy(false);
    setSpin({ top: 0, side: 0 });
    setStats((s) => ({ points: 0, brk: 0, best: Math.max(s.best, s.brk), shots: 0, message: HELLO }));
    requestAnimationFrame(render);
  };

  const nudge = (deg: number) => {
    if (moving.current) return;
    aim.current += (deg * Math.PI) / 180;
    requestRender();
  };

  /* ---------- table pointer: aim at the touch point ---------- */
  const aimAt = (clientX: number, clientY: number) => {
    const cue = balls.current[0];
    const p = toTable(clientX, clientY);
    if (Math.hypot(p.x - cue.x, p.y - cue.y) < R) return;
    aim.current = Math.atan2(p.y - cue.y, p.x - cue.x);
    requestRender();
  };

  /* ---------- power bar: drag to pull back, release to shoot ---------- */
  const bar = useRef<HTMLDivElement>(null);
  const powerFrom = (clientY: number) => {
    const r = bar.current!.getBoundingClientRect();
    const v = Math.min(1, Math.max(0, (clientY - r.top) / r.height));
    pull.current = v;
    setPower(v);
    requestRender();
    return v;
  };
  const powerDrag = useRef(false);

  /* ---------- spin picker ---------- */
  const spinPad = useRef<HTMLDivElement>(null);
  const spinFrom = (clientX: number, clientY: number) => {
    const r = spinPad.current!.getBoundingClientRect();
    let side = ((clientX - r.left) / r.width) * 2 - 1;
    let top = -(((clientY - r.top) / r.height) * 2 - 1);
    const m = Math.hypot(side, top);
    if (m > 0.8) {
      side = (side / m) * 0.8;
      top = (top / m) * 0.8;
    }
    setSpin({ top: Math.round(top * 100) / 100, side: Math.round(side * 100) / 100 });
  };
  const spinDrag = useRef(false);
  const spinText =
    Math.hypot(spin.top, spin.side) < 0.08
      ? "Centre ball"
      : `${spin.top > 0.08 ? "Top" : spin.top < -0.08 ? "Back" : ""}${Math.abs(spin.top) > 0.08 && Math.abs(spin.side) > 0.08 ? ", " : ""}${spin.side > 0.08 ? "right side" : spin.side < -0.08 ? "left side" : ""}`.replace(/^,\s/, "");

  const chalkBars = Math.ceil(chalk * 5 - 0.6);

  const setPull = (v: number) => {
    pull.current = v;
    setPower(v);
    requestRender();
  };

  return (
    <div
      ref={root}
      className={`pt${immersive ? " is-immersive" : ""}`}
      role={immersive ? "dialog" : undefined}
      aria-modal={immersive ? true : undefined}
      aria-label={immersive ? "Practice table, full screen" : undefined}
    >
      <div className="pt-hud">
        <div className="pt-stat"><span>Points</span><strong>{stats.points}</strong></div>
        <div className="pt-stat"><span>Break</span><strong>{stats.brk}</strong></div>
        <div className="pt-stat pt-stat-extra"><span>Best break</span><strong>{Math.max(stats.best, stats.brk)}</strong></div>
        <div className="pt-stat pt-stat-extra"><span>Shots</span><strong>{stats.shots}</strong></div>
        <p className="pt-msg" aria-live="polite">{stats.message}</p>
        <button type="button" className="pt-full" onClick={immersive ? exitFull : enterFull}>
          {immersive ? <CollapseIcon /> : <ExpandIcon />}
          {immersive ? (
            <span>
              Exit<span className="visually-hidden"> full screen</span>
            </span>
          ) : (
            <span>Play full screen</span>
          )}
        </button>
      </div>

      <div className="pt-play">
        <div className="pt-side">
          <div className="pt-spin">
            <div
              ref={spinPad}
              className="pt-spin-pad"
              role="slider"
              tabIndex={0}
              aria-label="Cue ball spin. Arrow keys move the contact point, 0 centres it."
              aria-valuetext={spinText}
              aria-valuenow={Math.round(spin.top * 100)}
              onPointerDown={(e) => {
                spinDrag.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                spinFrom(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => spinDrag.current && spinFrom(e.clientX, e.clientY)}
              onPointerUp={() => (spinDrag.current = false)}
              onDoubleClick={() => setSpin({ top: 0, side: 0 })}
              onKeyDown={(e) => {
                const d = 0.1;
                const clamp = (v: number) => Math.max(-0.8, Math.min(0.8, Math.round(v * 10) / 10));
                if (e.key === "ArrowUp") setSpin((s) => ({ ...s, top: clamp(s.top + d) }));
                else if (e.key === "ArrowDown") setSpin((s) => ({ ...s, top: clamp(s.top - d) }));
                else if (e.key === "ArrowLeft") setSpin((s) => ({ ...s, side: clamp(s.side - d) }));
                else if (e.key === "ArrowRight") setSpin((s) => ({ ...s, side: clamp(s.side + d) }));
                else if (e.key === "0" || e.key === "Escape") setSpin({ top: 0, side: 0 });
                else return;
                e.preventDefault();
              }}
            >
              <span className="pt-spin-dot" style={{ left: `${50 + spin.side * 50}%`, top: `${50 - spin.top * 50}%` }} />
            </div>
            <div className="pt-side-text">
              <span>Spin</span>
              <strong>{spinText}</strong>
              <button type="button" className="pt-link" onClick={() => setSpin({ top: 0, side: 0 })}>
                Centre
              </button>
            </div>
          </div>

          <div className="pt-power">
            <div className="pt-power-head">
              <span>Power</span>
              <strong>{Math.round(power * 100)}%</strong>
            </div>
            <div
              ref={bar}
              className={`pt-power-bar${busy ? " is-busy" : ""}`}
              role="slider"
              tabIndex={0}
              aria-orientation="vertical"
              aria-label="Shot power. Pull down and let go to shoot, or use the arrow keys and press Enter."
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(power * 100)}
              onPointerDown={(e) => {
                if (busy) return;
                powerDrag.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                powerFrom(e.clientY);
              }}
              onPointerMove={(e) => powerDrag.current && powerFrom(e.clientY)}
              onPointerUp={(e) => {
                if (!powerDrag.current) return;
                powerDrag.current = false;
                shoot(powerFrom(e.clientY));
              }}
              onPointerCancel={() => {
                powerDrag.current = false;
                setPull(0);
              }}
              onKeyDown={(e) => {
                if (busy) return;
                if (e.key === "ArrowDown" || e.key === "ArrowRight") setPull(Math.min(1, pull.current + 0.05));
                else if (e.key === "ArrowUp" || e.key === "ArrowLeft") setPull(Math.max(0, pull.current - 0.05));
                else if (e.key === "Enter" || e.key === " ") shoot(pull.current);
                else return;
                e.preventDefault();
              }}
            >
              <div className="pt-power-fill" style={{ transform: `scaleY(${power})` }} />
              <div className="pt-power-cue" style={{ transform: `translateY(${power * 70}%)` }} />
            </div>
            <p className="pt-power-hint">{busy ? "Wait for the balls to stop" : "Pull down, let go to shoot"}</p>
          </div>

          <div className="pt-aim" role="group" aria-label="Fine aim">
            <button type="button" className="pt-icon-btn" aria-label="Aim left a little" disabled={busy} onClick={() => nudge(-0.25)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <span>Aim</span>
            <button type="button" className="pt-icon-btn" aria-label="Aim right a little" disabled={busy} onClick={() => nudge(0.25)}>
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>

          <div className="pt-chalk">
            <button type="button" className="pt-btn" onClick={doChalk} disabled={busy} aria-label="Chalk the cue tip">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 9l7-4 7 4v7l-7 4-7-4V9z" />
                <path d="M12 13v7M5 9l7 4 7-4" />
              </svg>
              <span className="pt-btn-label">Chalk</span>
            </button>
            <span className="pt-chalk-meter" role="meter" aria-label="Chalk on the tip" aria-valuemin={0} aria-valuemax={5} aria-valuenow={chalkBars}>
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} className={i < chalkBars ? "is-on" : undefined} />
              ))}
            </span>
          </div>

          <button type="button" className="pt-btn pt-rerack" onClick={reset} aria-label="Re-rack the balls">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4" />
            </svg>
            <span className="pt-btn-label">Re-rack</span>
          </button>
        </div>

        <div className="pt-table" ref={wrap}>
          <canvas
            ref={canvas}
            tabIndex={0}
            role="application"
            aria-label="Practice snooker table. Tap or drag to aim. Left and right arrows fine-tune the aim, up and down set power, space shoots."
            onPointerDown={(e) => {
              if (moving.current) return;
              dragAim.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              aimAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => dragAim.current && aimAt(e.clientX, e.clientY)}
            onPointerUp={() => (dragAim.current = false)}
            onPointerCancel={() => (dragAim.current = false)}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") nudge(e.shiftKey ? -0.1 : -1);
              else if (e.key === "ArrowRight") nudge(e.shiftKey ? 0.1 : 1);
              else if (e.key === "ArrowDown") setPull(Math.min(1, pull.current + 0.05));
              else if (e.key === "ArrowUp") setPull(Math.max(0, pull.current - 0.05));
              else if (e.key === " " || e.key === "Enter") shoot(pull.current || 0.5);
              else return;
              e.preventDefault();
            }}
          />
        </div>
      </div>
    </div>
  );
}
