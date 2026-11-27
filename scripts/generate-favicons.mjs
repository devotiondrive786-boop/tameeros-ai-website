import fs from "fs";
import path from "path";
import zlib from "zlib";

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePNG(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    sig,
    makeChunk("IHDR", ihdr),
    makeChunk("IDAT", compressed),
    makeChunk("IEND", Buffer.alloc(0)),
  ]);
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function signedDistRoundedRect(px, py, cx, cy, hw, hh, r) {
  const dx = Math.abs(px - cx) - (hw - r);
  const dy = Math.abs(py - cy) - (hh - r);
  const out = Math.hypot(Math.max(dx, 0), Math.max(dy, 0));
  const inside = Math.min(Math.max(dx, dy), 0);
  return out + inside - r;
}

function renderLogoMark(size, opts = {}) {
  const {
    bg = null, // e.g. [19, 24, 32] or null for transparent
    paddingRatio = 0.0,
    colors = {
      c1: "#f4b251",
      c2: "#cb8118",
      c3: "#e26c54",
      c4: "#b13720",
      c5: "#6783a4",
      c6: "#435973",
    },
  } = opts;

  const rgba = Buffer.alloc(size * size * 4);
  const c1 = hexToRgb(colors.c1);
  const c2 = hexToRgb(colors.c2);
  const c3 = hexToRgb(colors.c3);
  const c4 = hexToRgb(colors.c4);
  const c5 = hexToRgb(colors.c5);
  const c6 = hexToRgb(colors.c6);

  const rects = [
    { x: 13, y: 13, w: 34, h: 34, r: 10, start: c1, end: c2 },
    { x: 53, y: 13, w: 34, h: 34, r: 10, start: c1, end: c2 },
    { x: 13, y: 53, w: 34, h: 34, r: 10, start: c3, end: c4 },
    { x: 53, y: 53, w: 34, h: 34, r: 10, start: c5, end: c6 },
  ];

  const scale = 1 - paddingRatio * 2;
  const offset = paddingRatio * 100;
  const aa = 100 / size;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let r = bg ? bg[0] : 0;
      let g = bg ? bg[1] : 0;
      let b = bg ? bg[2] : 0;
      let a = bg ? 255 : 0;

      const u = ((x + 0.5) / size) * 100;
      const v = ((y + 0.5) / size) * 100;
      const lu = (u - offset) / scale;
      const lv = (v - offset) / scale;

      for (const rect of rects) {
        const cx = rect.x + rect.w / 2;
        const cy = rect.y + rect.h / 2;
        const d = signedDistRoundedRect(lu, lv, cx, cy, rect.w / 2, rect.h / 2, rect.r);
        if (d < aa) {
          const cov = Math.max(0, Math.min(1, 0.5 - d / aa));
          const t = Math.max(0, Math.min(1, ((lu - rect.x) / rect.w + (lv - rect.y) / rect.h) * 0.5));
          const sr = rect.start[0] + (rect.end[0] - rect.start[0]) * t;
          const sg = rect.start[1] + (rect.end[1] - rect.start[1]) * t;
          const sb = rect.start[2] + (rect.end[2] - rect.start[2]) * t;

          if (a === 0) {
            r = sr;
            g = sg;
            b = sb;
            a = cov * 255;
          } else {
            r = sr * cov + r * (1 - cov);
            g = sg * cov + g * (1 - cov);
            b = sb * cov + b * (1 - cov);
            a = Math.min(255, a + cov * (255 - a));
          }
        }
      }

      const idx = (y * size + x) * 4;
      rgba[idx] = Math.round(r);
      rgba[idx + 1] = Math.round(g);
      rgba[idx + 2] = Math.round(b);
      rgba[idx + 3] = Math.round(a);
    }
  }
  return encodePNG(size, size, rgba);
}

function buildIco(pngBuffers, sizes) {
  const count = pngBuffers.length;
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2); // ICO
  header.writeUInt16LE(count, 4);

  const entries = [];
  let offset = 6 + count * 16;
  for (let i = 0; i < count; i++) {
    const entry = Buffer.alloc(16);
    const sz = sizes[i];
    entry[0] = sz >= 256 ? 0 : sz;
    entry[1] = sz >= 256 ? 0 : sz;
    entry[2] = 0;
    entry[3] = 0;
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(pngBuffers[i].length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += pngBuffers[i].length;
  }
  return Buffer.concat([header, ...entries, ...pngBuffers]);
}

const outDir = path.resolve(process.cwd(), "public");
fs.mkdirSync(outDir, { recursive: true });

const p16 = renderLogoMark(16, { bg: [19, 24, 32], paddingRatio: 0.04 });
const p32 = renderLogoMark(32, { bg: [19, 24, 32], paddingRatio: 0.04 });
const p48 = renderLogoMark(48, { bg: [19, 24, 32], paddingRatio: 0.04 });
const apple180 = renderLogoMark(180, { bg: [19, 24, 32], paddingRatio: 0.08 });
const icon192 = renderLogoMark(192, { bg: [19, 24, 32], paddingRatio: 0.06 });
const icon512 = renderLogoMark(512, { bg: [19, 24, 32], paddingRatio: 0.06 });
const maskable512 = renderLogoMark(512, { bg: [19, 24, 32], paddingRatio: 0.16 });
const logoPng = renderLogoMark(256, { bg: null, paddingRatio: 0.0 });
const ico = buildIco([p16, p32, p48], [16, 32, 48]);

fs.writeFileSync(path.join(outDir, "favicon-16x16.png"), p16);
fs.writeFileSync(path.join(outDir, "favicon-32x32.png"), p32);
fs.writeFileSync(path.join(outDir, "apple-touch-icon.png"), apple180);
fs.writeFileSync(path.join(outDir, "icon-192.png"), icon192);
fs.writeFileSync(path.join(outDir, "icon-512.png"), icon512);
fs.writeFileSync(path.join(outDir, "icon-maskable-512.png"), maskable512);
fs.writeFileSync(path.join(outDir, "logo.png"), logoPng);
fs.writeFileSync(path.join(outDir, "favicon.ico"), ico);

console.log("Generated all PNG & ICO favicon assets in public/");
