import * as THREE from "three";
import { BRAND } from "./screen-texture";

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/* Illustrative journey values — mirror the existing on-site Journey mockup, not live data. */
const AHEAD = [6, 6, 6, 4, 2, 0, 0];
const WAIT = ["", "", "~18 min", "~12 min", "~6 min", "Now", "Done"];

/** Deterministic pseudo-QR module pattern (looks like a QR, encodes nothing). */
function drawQr(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, color: string) {
  const n = 11;
  const cell = size / n;
  ctx.fillStyle = color;
  // finder squares at 3 corners
  const finder = (fx: number, fy: number) => {
    ctx.fillRect(x + fx * cell, y + fy * cell, cell * 3, cell * 3);
    ctx.clearRect(x + (fx + 0.6) * cell, y + (fy + 0.6) * cell, cell * 1.8, cell * 1.8);
    ctx.fillRect(x + (fx + 1) * cell, y + (fy + 1) * cell, cell, cell);
  };
  // modules (fixed pattern)
  const bits =
    "01101001011010010110100101101001011010010110100101101001011010010110100101101001011010010110100101101001011010010110100";
  let i = 0;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const corner = (r < 3 && c < 3) || (r < 3 && c > 7) || (r > 7 && c < 3);
      if (corner) continue;
      if (bits[i % bits.length] === "1") ctx.fillRect(x + c * cell, y + r * cell, cell, cell);
      i++;
    }
  }
  finder(0, 0);
  finder(n - 3, 0);
  finder(0, n - 3);
}

function base(ctx: CanvasRenderingContext2D, w: number) {
  const pad = 34;
  ctx.fillStyle = BRAND.lightBg;
  ctx.fillRect(0, 0, w, 1170);
  ctx.fillStyle = BRAND.ink;
  ctx.font = "600 30px Manrope, system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText("9:41", pad, 74);
  ctx.fillStyle = BRAND.primary;
  ctx.beginPath();
  ctx.arc(w - pad - 10, 74, 9, 0, Math.PI * 2);
  ctx.fill();
}

function tokenCard(ctx: CanvasRenderingContext2D, w: number, step: number) {
  const pad = 34;
  const cardY = 150;
  const cardH = 300;
  const grad = ctx.createLinearGradient(pad, cardY, w - pad, cardY + cardH);
  grad.addColorStop(0, BRAND.primary);
  grad.addColorStop(1, BRAND.cyan);
  ctx.fillStyle = grad;
  rr(ctx, pad, cardY, w - pad * 2, cardH, 34);
  ctx.fill();
  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.font = "600 23px Manrope, sans-serif";
  ctx.fillText("Y O U R   T O K E N", w / 2, cardY + 54);
  ctx.fillStyle = "#fff";
  ctx.font = "800 116px Manrope, sans-serif";
  ctx.fillText("A-042", w / 2, cardY + 150);

  // stats
  const col1 = pad + (w - pad * 2) * 0.28;
  const col2 = pad + (w - pad * 2) * 0.72;
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.font = "500 22px 'Source Sans 3', sans-serif";
  ctx.fillText("People ahead", col1, cardY + 222);
  ctx.fillText("Est. wait", col2, cardY + 222);
  ctx.fillStyle = "#fff";
  ctx.font = "700 40px Manrope, sans-serif";
  ctx.fillText(String(AHEAD[step] ?? 0), col1, cardY + 264);
  ctx.fillText(WAIT[step] || "—", col2, cardY + 264);

  // progress
  const pbY = cardY + cardH + 44;
  ctx.fillStyle = "rgba(16,36,58,0.1)";
  rr(ctx, pad, pbY, w - pad * 2, 14, 7);
  ctx.fill();
  const frac = (6 - (AHEAD[step] ?? 6)) / 6;
  const pg = ctx.createLinearGradient(pad, 0, w - pad, 0);
  pg.addColorStop(0, BRAND.primary);
  pg.addColorStop(1, BRAND.cyan);
  ctx.fillStyle = pg;
  rr(ctx, pad, pbY, Math.max(10, (w - pad * 2) * frac), 14, 7);
  ctx.fill();
  return pbY;
}

function drawScreen(ctx: CanvasRenderingContext2D, w: number, step: number) {
  const pad = 34;
  base(ctx, w);

  // Steps 0–1: QR / scan
  if (step <= 1) {
    ctx.textAlign = "center";
    ctx.fillStyle = BRAND.ink;
    ctx.font = "700 40px Manrope, sans-serif";
    ctx.fillText(step === 0 ? "Scan to join" : "Scanning…", w / 2, 230);
    const qs = 300;
    drawQr(ctx, (w - qs) / 2, 300, qs, BRAND.navy);
    if (step === 1) {
      ctx.strokeStyle = BRAND.cyan;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo((w - qs) / 2, 470);
      ctx.lineTo((w + qs) / 2, 470);
      ctx.stroke();
    }
    ctx.fillStyle = BRAND.muted;
    ctx.font = "500 26px 'Source Sans 3', sans-serif";
    ctx.fillText(step === 0 ? "City Clinic · Branch 1" : "Reading branch code…", w / 2, 690);
    if (step === 1) {
      const chips = ["Consultation", "Lab tests", "Pharmacy"];
      let cx = pad;
      ctx.textAlign = "left";
      ctx.font = "600 24px Manrope, sans-serif";
      chips.forEach((c, i) => {
        const cw = ctx.measureText(c).width + 48;
        ctx.fillStyle = i === 0 ? BRAND.primary : "rgba(16,36,58,0.06)";
        rr(ctx, cx, 760, cw, 62, 31);
        ctx.fill();
        ctx.fillStyle = i === 0 ? "#fff" : BRAND.ink;
        ctx.fillText(c, cx + 24, 792);
        cx += cw + 16;
      });
    }
    return;
  }

  // Step 6: served
  if (step === 6) {
    ctx.fillStyle = "#1FB573";
    ctx.beginPath();
    ctx.arc(w / 2, 300, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(w / 2 - 32, 300);
    ctx.lineTo(w / 2 - 6, 328);
    ctx.lineTo(w / 2 + 38, 272);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = BRAND.ink;
    ctx.font = "800 72px Manrope, sans-serif";
    ctx.fillText("Counter 2", w / 2, 440);
    ctx.fillStyle = BRAND.muted;
    ctx.font = "500 27px 'Source Sans 3', sans-serif";
    ctx.fillText("Please proceed — thank you", w / 2, 500);
    ctx.fillText("for waiting!", w / 2, 540);
    ctx.fillStyle = "#F5A623";
    ctx.font = "600 44px Manrope, sans-serif";
    ctx.fillText("★ ★ ★ ★ ★", w / 2, 640);
    return;
  }

  // Steps 2–5: token
  ctx.textAlign = "left";
  ctx.fillStyle = BRAND.muted;
  ctx.font = "500 25px 'Source Sans 3', sans-serif";
  ctx.fillText("Consultation · City Clinic", pad, 120);
  const pbY = tokenCard(ctx, w, step);

  if (step === 5) {
    // "It's your turn" banner
    ctx.fillStyle = BRAND.navy;
    rr(ctx, pad, pbY + 40, w - pad * 2, 130, 24);
    ctx.fill();
    ctx.fillStyle = BRAND.cyan;
    ctx.beginPath();
    ctx.arc(pad + 56, pbY + 105, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.textAlign = "left";
    ctx.font = "700 32px Manrope, sans-serif";
    ctx.fillText("It's your turn!", pad + 104, pbY + 90);
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    ctx.font = "500 26px 'Source Sans 3', sans-serif";
    ctx.fillText("A-042 · Counter 2", pad + 104, pbY + 126);
  } else {
    ctx.textAlign = "center";
    ctx.fillStyle = BRAND.muted;
    ctx.font = "500 25px 'Source Sans 3', sans-serif";
    const hint =
      step === 2
        ? "Token issued — you're in the line."
        : step === 4
          ? "Wait anywhere — we'll call you."
          : "Your position is moving up.";
    ctx.fillText(hint, w / 2, pbY + 70);
  }
}

export function makeJourneyScreens(): THREE.CanvasTexture[] {
  const w = 540;
  const h = 1170;
  return Array.from({ length: 7 }, (_, step) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d")!;
    drawScreen(ctx, w, step);
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 8;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  });
}

/** Floating "It's your turn" notification banner texture (3D card at the alert step). */
export function makeNotifyTexture(): THREE.CanvasTexture {
  const w = 560;
  const h = 200;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = BRAND.navy;
  rr(ctx, 0, 0, w, h, 32);
  ctx.fill();
  ctx.fillStyle = BRAND.cyan;
  ctx.beginPath();
  ctx.arc(66, h / 2, 30, 0, Math.PI * 2);
  ctx.fill();
  // bell glyph
  ctx.fillStyle = BRAND.navy;
  ctx.font = "700 34px Manrope, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("◔", 66, h / 2 + 2);
  ctx.textAlign = "left";
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 40px Manrope, sans-serif";
  ctx.fillText("It's your turn!", 116, 78);
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = "500 30px 'Source Sans 3', sans-serif";
  ctx.fillText("A-042 · Counter 2", 116, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Standalone QR panel texture for the 3D object the phone scans. */
export function makeQrPanelTexture(): THREE.CanvasTexture {
  const s = 512;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#ffffff";
  rr(ctx, 0, 0, s, s, 48);
  ctx.fill();
  drawQr(ctx, 70, 70, s - 140, BRAND.navy);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
