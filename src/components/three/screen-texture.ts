import * as THREE from "three";

/** Brand palette (kept in sync with styles.css @theme tokens). */
export const BRAND = {
  primary: "#079DDB",
  cyan: "#53D9F5",
  electric: "#247BFF",
  navy: "#071B32",
  lightBg: "#F6F9FC",
  ink: "#10243A",
  muted: "#5B7085",
};

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/**
 * Draws the QueueFlow customer token UI onto a canvas and returns a THREE texture.
 * Illustrative values only — mirrors the existing on-site mockups (A-042 etc.), not live data.
 */
export function makePhoneScreenTexture(): THREE.CanvasTexture {
  const w = 540;
  const h = 1170;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const pad = 34;

  // Background
  ctx.fillStyle = BRAND.lightBg;
  ctx.fillRect(0, 0, w, h);

  // Status bar
  ctx.fillStyle = BRAND.ink;
  ctx.font = "600 30px Manrope, system-ui, sans-serif";
  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillText("9:41", pad, 74);
  ctx.fillStyle = BRAND.primary;
  ctx.beginPath();
  ctx.arc(w - pad - 10, 74, 9, 0, Math.PI * 2);
  ctx.fill();

  // Section label
  ctx.fillStyle = BRAND.muted;
  ctx.font = "500 25px 'Source Sans 3', system-ui, sans-serif";
  ctx.fillText("Consultation · City Clinic", pad, 150);

  // Token card (brand gradient)
  const cardY = 192;
  const cardH = 360;
  const grad = ctx.createLinearGradient(pad, cardY, w - pad, cardY + cardH);
  grad.addColorStop(0, BRAND.primary);
  grad.addColorStop(1, BRAND.cyan);
  ctx.fillStyle = grad;
  rr(ctx, pad, cardY, w - pad * 2, cardH, 34);
  ctx.fill();

  ctx.textAlign = "center";
  ctx.fillStyle = "rgba(255,255,255,0.82)";
  ctx.font = "600 24px Manrope, sans-serif";
  ctx.fillText("Y O U R   T O K E N", w / 2, cardY + 58);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 128px Manrope, sans-serif";
  ctx.fillText("A-042", w / 2, cardY + 158);

  // Divider
  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad + 30, cardY + 236);
  ctx.lineTo(w - pad - 30, cardY + 236);
  ctx.stroke();

  // Stats row
  const col1 = pad + (w - pad * 2) * 0.28;
  const col2 = pad + (w - pad * 2) * 0.72;
  ctx.fillStyle = "rgba(255,255,255,0.8)";
  ctx.font = "500 22px 'Source Sans 3', sans-serif";
  ctx.fillText("People ahead", col1, cardY + 282);
  ctx.fillText("Est. wait", col2, cardY + 282);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 42px Manrope, sans-serif";
  ctx.fillText("3", col1, cardY + 326);
  ctx.fillText("~9 min", col2, cardY + 326);

  // Now serving card
  const nsY = cardY + cardH + 36;
  ctx.fillStyle = "#ffffff";
  rr(ctx, pad, nsY, w - pad * 2, 96, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(16,36,58,0.08)";
  ctx.lineWidth = 2;
  rr(ctx, pad, nsY, w - pad * 2, 96, 24);
  ctx.stroke();
  ctx.textAlign = "left";
  ctx.fillStyle = BRAND.muted;
  ctx.font = "500 25px 'Source Sans 3', sans-serif";
  ctx.fillText("Now serving", pad + 28, nsY + 50);
  ctx.textAlign = "right";
  ctx.fillStyle = BRAND.primary;
  ctx.font = "800 40px Manrope, sans-serif";
  ctx.fillText("A-039", w - pad - 28, nsY + 50);

  // Progress bar
  const pbY = nsY + 140;
  ctx.fillStyle = "rgba(16,36,58,0.1)";
  rr(ctx, pad, pbY, w - pad * 2, 14, 7);
  ctx.fill();
  const pgrad = ctx.createLinearGradient(pad, 0, w - pad, 0);
  pgrad.addColorStop(0, BRAND.primary);
  pgrad.addColorStop(1, BRAND.cyan);
  ctx.fillStyle = pgrad;
  rr(ctx, pad, pbY, (w - pad * 2) * 0.75, 14, 7);
  ctx.fill();

  // Hint
  ctx.textAlign = "center";
  ctx.fillStyle = BRAND.muted;
  ctx.font = "500 24px 'Source Sans 3', sans-serif";
  ctx.fillText("Almost there — head to Counter 2.", w / 2, pbY + 60);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Soft radial glow sprite, used as an additive backing light behind 3D focal objects. */
export function makeRadialGlowTexture(hex = BRAND.cyan): THREE.CanvasTexture {
  const s = 256;
  const c = document.createElement("canvas");
  c.width = s;
  c.height = s;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  const col = (a: number) => {
    const n = parseInt(hex.slice(1), 16);
    const r = (n >> 16) & 255;
    const gg = (n >> 8) & 255;
    const b = n & 255;
    return `rgba(${r},${gg},${b},${a})`;
  };
  g.addColorStop(0, col(0.9));
  g.addColorStop(0.4, col(0.35));
  g.addColorStop(1, col(0));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, s, s);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Small "digital ticket" face texture for the floating chip beside the phone. */
export function makeTicketTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 320;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, w, h);
  grad.addColorStop(0, "#0d2a3c");
  grad.addColorStop(1, "#0a2135");
  ctx.fillStyle = grad;
  rr(ctx, 0, 0, w, h, 40);
  ctx.fill();

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = BRAND.cyan;
  ctx.font = "700 26px Manrope, sans-serif";
  ctx.fillText("◫  DIGITAL TICKET", 40, 64);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 120px Manrope, sans-serif";
  ctx.fillText("B-117", 40, 176);

  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.font = "500 26px 'Source Sans 3', sans-serif";
  ctx.fillText("Lab tests · Branch 2", 40, 258);

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
