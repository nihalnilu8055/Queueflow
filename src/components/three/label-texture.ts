import * as THREE from "three";
import { BRAND } from "./screen-texture";

/**
 * Small billboard label chip (title + optional subtitle) on a transparent canvas,
 * used for the branch-network node labels so they stay readable as the graph turns.
 */
export function makeChipTexture(
  title: string,
  opts: { sub?: string; dark?: boolean } = {},
): THREE.CanvasTexture {
  const w = 360;
  const h = opts.sub ? 150 : 110;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const pad = 10;

  // card
  ctx.beginPath();
  ctx.roundRect(pad, pad, w - pad * 2, h - pad * 2, 26);
  ctx.fillStyle = opts.dark ? "#071b32" : "#ffffff";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = opts.dark ? "rgba(83,217,245,0.35)" : "rgba(16,36,58,0.1)";
  ctx.stroke();

  // icon dot
  ctx.beginPath();
  ctx.arc(pad + 42, h / 2, 16, 0, Math.PI * 2);
  ctx.fillStyle = opts.dark ? BRAND.cyan : BRAND.primary;
  ctx.fill();

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  const tx = pad + 74;
  if (opts.sub) {
    ctx.fillStyle = opts.dark ? "#ffffff" : BRAND.ink;
    ctx.font = "700 34px Manrope, sans-serif";
    ctx.fillText(title, tx, h / 2 - 16);
    ctx.fillStyle = opts.dark ? "rgba(255,255,255,0.6)" : BRAND.muted;
    ctx.font = "500 26px 'Source Sans 3', sans-serif";
    ctx.fillText(opts.sub, tx, h / 2 + 22);
  } else {
    ctx.fillStyle = opts.dark ? "#ffffff" : BRAND.ink;
    ctx.font = "700 36px Manrope, sans-serif";
    ctx.fillText(title, tx, h / 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 8;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
