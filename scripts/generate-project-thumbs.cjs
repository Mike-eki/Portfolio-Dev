const sharp = require('sharp');
const path = require('path');

const OUT = path.join(__dirname, '..', 'src', 'assets', 'projects');
const PUBLIC = path.join(__dirname, '..', 'public');

const VOID = [5, 6, 13];
const CYAN = [125, 240, 212];
const GOLD = [245, 215, 110];
const STAR = [232, 236, 244];
const METAL = [143, 155, 179];
const PANEL = [14, 17, 24];
const BAR = [20, 24, 34];
const LINE = [30, 36, 48];
const DIM = [46, 54, 70];

// Canvas size is per-image: base() sets it before each generator runs.
let W = 800, H = 600;

function setPx(buf, x, y, c) {
  x |= 0; y |= 0;
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  buf[i] = c[0]; buf[i + 1] = c[1]; buf[i + 2] = c[2];
}
function fillRect(buf, x0, y0, w, h, c) {
  for (let y = y0; y < y0 + h; y++)
    for (let x = x0; x < x0 + w; x++) setPx(buf, x, y, c);
}
function strokeRect(buf, x0, y0, w, h, c, t = 2) {
  fillRect(buf, x0, y0, w, t, c);
  fillRect(buf, x0, y0 + h - t, w, t, c);
  fillRect(buf, x0, y0, t, h, c);
  fillRect(buf, x0 + w - t, y0, t, h, c);
}

// Void ground + starfield speckle + scanlines. Star density scales with area
// (~380 stars at 800×600). Sets the module canvas size for all helpers.
function base(seed, w = 800, h = 600) {
  W = w; H = h;
  const buf = Buffer.alloc(W * H * 3);
  fillRect(buf, 0, 0, W, H, VOID);
  let s = seed;
  const rnd = () => (s = (s * 1103515245 + 12345) >>> 0) / 4294967296;
  const stars = Math.round((W * H) / 1263);
  for (let i = 0; i < stars; i++) {
    const x = rnd() * W, y = rnd() * H;
    const b = 60 + rnd() * 170;
    setPx(buf, x, y, [b, b, Math.min(255, b + 12)]);
  }
  // scanlines
  for (let y = 0; y < H; y += 4)
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 3;
      buf[i] *= 0.8; buf[i + 1] *= 0.8; buf[i + 2] *= 0.8;
    }
  return buf;
}

// portfolio-dev — a browser window floating in the starfield
function portfolioDev() {
  const buf = base(7);
  const x = 150, y = 100, w = 500, h = 400;
  fillRect(buf, x, y, w, h, PANEL);
  strokeRect(buf, x, y, w, h, METAL, 3);
  fillRect(buf, x, y, w, 42, BAR); // title bar
  fillRect(buf, x + 16, y + 15, 12, 12, CYAN);
  fillRect(buf, x + 38, y + 15, 12, 12, GOLD);
  fillRect(buf, x + 60, y + 15, 12, 12, METAL);
  fillRect(buf, x + 96, y + 14, 300, 14, LINE); // url bar
  // intro slam
  fillRect(buf, x + 110, y + 130, 280, 40, STAR);
  fillRect(buf, x + 160, y + 190, 180, 12, CYAN);
  fillRect(buf, x + 140, y + 230, 220, 8, METAL);
  fillRect(buf, x + 165, y + 250, 170, 8, METAL);
  // CTA
  fillRect(buf, x + 170, y + 300, 160, 44, CYAN);
  return buf;
}

// cam-cursos — an institute panel with stacked "course card" rows
function camCursos() {
  const buf = base(31);
  const x = 140, y = 90, w = 520, h = 420;
  fillRect(buf, x, y, w, h, PANEL);
  strokeRect(buf, x, y, w, h, METAL, 3);
  fillRect(buf, x, y, w, 44, BAR); // header bar
  fillRect(buf, x + 16, y + 16, 130, 12, CYAN); // institute wordmark
  fillRect(buf, x + w - 60, y + 14, 34, 16, GOLD); // header tag
  const rowH = 66, rowGap = 16, rx = x + 24, rw = w - 48;
  for (let i = 0; i < 4; i++) {
    const ry = y + 70 + i * (rowH + rowGap);
    const hot = i === 1; // one course highlighted
    strokeRect(buf, rx, ry, rw, rowH, hot ? CYAN : DIM, 3);
    fillRect(buf, rx + 14, ry + 15, 36, 36, hot ? GOLD : DIM); // course badge
    fillRect(buf, rx + 68, ry + 18, rw - 190, 12, hot ? STAR : METAL); // title
    fillRect(buf, rx + 68, ry + 42, rw - 280, 8, DIM); // meta line
    fillRect(buf, rx + rw - 88, ry + 22, 52, 22, hot ? CYAN : LINE); // price/seat tag
  }
  return buf;
}

// educativa-downloader — a downward arrow dropping files into a tray
function educativaDownloader() {
  const buf = base(47);
  const cx = W / 2;
  // files already in flight
  fillRect(buf, cx - 180, 70, 34, 40, DIM);
  fillRect(buf, cx + 150, 110, 34, 40, METAL);
  fillRect(buf, cx - 110, 160, 34, 40, GOLD);
  // arrow: shaft + stepped head
  fillRect(buf, cx - 14, 70, 28, 240, CYAN);
  fillRect(buf, cx - 56, 280, 112, 26, CYAN);
  fillRect(buf, cx - 34, 306, 68, 26, CYAN);
  // tray catching the drop
  const tx = cx - 200, ty = 400, tw = 400, th = 120;
  fillRect(buf, tx, ty, tw, th, PANEL);
  strokeRect(buf, tx, ty, tw, th, METAL, 4);
  fillRect(buf, tx, ty, tw, 22, GOLD); // tray lip
  // stacked downloads inside
  fillRect(buf, tx + 40, ty + 46, tw - 80, 10, METAL);
  fillRect(buf, tx + 64, ty + 66, tw - 128, 10, METAL);
  fillRect(buf, tx + 88, ty + 86, tw - 176, 10, METAL);
  return buf;
}

// loan-api — a ledger grid with a settled row in gold
function loanApi() {
  const buf = base(73);
  const x = 110, y = 120, w = 580, h = 360;
  fillRect(buf, x, y, w, h, PANEL);
  strokeRect(buf, x, y, w, h, METAL, 3);
  const cols = 4, rows = 5, cw = w / cols, headH = 56;
  fillRect(buf, x, y, w, headH, BAR); // header row
  for (let c = 0; c < cols; c++)
    fillRect(buf, x + c * cw + 16, y + 22, cw - 80, 12, CYAN); // column heads
  const rh = (h - headH) / rows;
  for (let r = 0; r < rows; r++) {
    const ry = y + headH + r * rh;
    fillRect(buf, x, ry, w, 2, LINE); // row separator
    for (let c = 0; c < cols; c++) {
      const cellX = x + c * cw;
      if (c > 0) fillRect(buf, cellX, ry, 2, rh, LINE); // column separator
      fillRect(buf, cellX + 16, ry + rh / 2 - 5, cw - 90, 10, METAL); // cell text
    }
  }
  // one row settled (gold), one pending (cyan)
  strokeRect(buf, x + 2, y + headH + rh + 2, w - 4, rh - 4, GOLD, 2);
  strokeRect(buf, x + 2, y + headH + 3 * rh + 2, w - 4, rh - 4, CYAN, 2);
  return buf;
}

// og-cover — 1200×630 social card: starfield + one big cyan slam + gold accents
function ogCover() {
  const buf = base(97, 1200, 630);
  strokeRect(buf, 24, 24, W - 48, H - 48, METAL, 3); // frame
  fillRect(buf, 24, 24, 96, 10, GOLD); // corner ticks
  fillRect(buf, W - 120, H - 34, 96, 10, GOLD);
  fillRect(buf, 150, 190, 170, 18, GOLD); // kicker tag
  fillRect(buf, 150, 250, 900, 120, CYAN); // the slam bar
  fillRect(buf, 150, 250, 900, 10, STAR); // slam top edge highlight
  fillRect(buf, 150, 410, 560, 16, METAL); // sub-lines
  fillRect(buf, 150, 446, 380, 16, LINE);
  return buf;
}

async function main() {
  const jobs = [
    [path.join(OUT, 'portfolio-dev-thumb.png'), portfolioDev],
    [path.join(OUT, 'cam-cursos-thumb.png'), camCursos],
    [path.join(OUT, 'educativa-downloader-thumb.png'), educativaDownloader],
    [path.join(OUT, 'loan-api-thumb.png'), loanApi],
    [path.join(PUBLIC, 'og-cover.png'), ogCover],
  ];
  for (const [file, gen] of jobs) {
    const buf = gen(); // sets W/H via base()
    await sharp(buf, { raw: { width: W, height: H, channels: 3 } })
      .png()
      .toFile(file);
    console.log('wrote', file);
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
