import * as THREE from "three";
import { BRAND } from "./screen-texture";

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function toTexture(c: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** The "before" artefact: a dull paper queue ticket. */
export function makePaperTicketTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 332;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#e8e1d0";
  ctx.fillRect(0, 0, w, h);
  // faint fibre lines
  ctx.strokeStyle = "rgba(120,106,80,0.08)";
  ctx.lineWidth = 1;
  for (let y = 14; y < h; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  // perforation
  ctx.strokeStyle = "rgba(90,80,60,0.5)";
  ctx.setLineDash([8, 9]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(112, 20);
  ctx.lineTo(112, h - 20);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = "#8a7d63";
  ctx.font = "700 24px Manrope, sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText("◻  PAPER TICKET", 150, 60);

  ctx.fillStyle = "#4a4234";
  ctx.font = "800 150px Manrope, sans-serif";
  ctx.fillText("42", 150, 170);

  ctx.fillStyle = "#6b6049";
  ctx.font = "500 26px 'Source Sans 3', sans-serif";
  ctx.fillText("Please wait to be called.", 150, 280);

  // sideways number on the stub
  ctx.save();
  ctx.translate(56, h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#9a8d70";
  ctx.font = "700 30px Manrope, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("QUEUE · 42", 0, 0);
  ctx.restore();

  return toTexture(c);
}

/** The "after" artefact: a glossy digital token card. */
export function makeDigitalTicketTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 332;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, BRAND.primary);
  grad.addColorStop(1, BRAND.cyan);
  ctx.fillStyle = grad;
  rr(ctx, 0, 0, w, h, 28);
  ctx.fill();

  // gloss highlight
  const gl = ctx.createLinearGradient(0, 0, 0, h);
  gl.addColorStop(0, "rgba(255,255,255,0.22)");
  gl.addColorStop(0.5, "rgba(255,255,255,0)");
  ctx.fillStyle = gl;
  rr(ctx, 0, 0, w, h, 28);
  ctx.fill();

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.font = "600 24px Manrope, sans-serif";
  ctx.fillText("Y O U R   T O K E N", 44, 58);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 150px Manrope, sans-serif";
  ctx.fillText("A-042", 40, 176);

  // live dot
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(52, 272, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.font = "600 26px 'Source Sans 3', sans-serif";
  ctx.fillText("Counter 2 · ~6 min · live", 74, 274);

  return toTexture(c);
}

/** Lit service-counter display (fades in as the room goes digital). */
export function makeCounterTexture(): THREE.CanvasTexture {
  const w = 384;
  const h = 240;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#05101d";
  rr(ctx, 0, 0, w, h, 18);
  ctx.fill();
  ctx.textBaseline = "middle";
  ctx.textAlign = "center";
  ctx.fillStyle = BRAND.cyan;
  ctx.font = "600 24px Manrope, sans-serif";
  ctx.fillText("NOW SERVING", w / 2, 54);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 96px Manrope, sans-serif";
  ctx.fillText("A-039", w / 2, 130);
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = "500 22px 'Source Sans 3', sans-serif";
  ctx.fillText("Counter 2 · live", w / 2, 200);
  return toTexture(c);
}
