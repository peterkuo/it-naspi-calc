// Custom minimalist descending décalage bars icon for it-naspi-calc (#f5f3ec + #d9a441 on #2f5746).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundRect(x, y, rx, ry, rw, rh, rad) {
  if (x < rx || x > rx + rw || y < ry || y > ry + rh) return false;
  const cx = Math.max(rx + rad, Math.min(rx + rw - rad, x));
  const cy = Math.max(ry + rad, Math.min(ry + rh - rad, y));
  return Math.hypot(x - cx, y - cy) <= rad;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const rad = n * 0.032;
  const baseBottom = n * 0.80;
  // 4 stepped bars: 2 full-rate bars (warm paper) + 2 décalage bars (amber gold)
  const bars = [
    { x: n * 0.16, y: n * 0.24, w: n * 0.13, color: 0xf5f3ec },
    { x: n * 0.34, y: n * 0.24, w: n * 0.13, color: 0xf5f3ec },
    { x: n * 0.52, y: n * 0.36, w: n * 0.13, color: 0xd9a441 },
    { x: n * 0.70, y: n * 0.48, w: n * 0.13, color: 0xd9a441 }
  ];
  const barRuleY = n * 0.83;
  const barRuleH = Math.max(2, n * 0.025);

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      let color = 0x2f5746;
      if (u >= n * 0.14 && u <= n * 0.86 && v >= barRuleY && v <= barRuleY + barRuleH) {
        color = 0xf5f3ec;
      } else {
        for (const b of bars) {
          if (inRoundRect(u, v, b.x, b.y, b.w, baseBottom - b.y, rad)) {
            color = b.color;
            break;
          }
        }
      }
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
