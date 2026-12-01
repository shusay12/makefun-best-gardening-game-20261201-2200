// SUNSPROUT GARDEN — render.js
// All canvas drawing: sky and grass by season, soil beds with crops at five
// growth stages, the gardener with a watering can in hand, the season
// calendar, the seed and harvest inventories, the tool toolbar, and the
// title / pause / season-end screens. No images, no fonts from the network:
// every sprite is drawn in code.

import {
  CROPS, CROP_ORDER, DAY_LENGTH, FIELD, GARDEN, GOAL_COINS, POUCH, SEASONS,
  STAGE_NAMES, TOOLS, TOTAL_DAYS,
} from './config.js';
import { plotCenter, seasonDayOf, seasonOf, stageOf } from './world.js';

// Toolbar geometry — must match world.js toolbarHit exactly.
const TOOL_Y = 668;
const TOOL_H = 104;
const TOOL_W = 148;
const TOOL_X0 = 40;
const TOOL_GAP = 8;

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function text(ctx, s, x, y, size, colour, weight = '700', align = 'left') {
  ctx.fillStyle = colour;
  ctx.font = `${weight} ${size}px "DejaVu Sans", system-ui, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

function leaf(ctx, x, y, len, angle, colour) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(len / 2, 0, len / 2, len / 5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function render(ctx, world) {
  const season = SEASONS[seasonOf(world.day)];
  drawSky(ctx, season);
  drawGardenGround(ctx, season);
  for (let row = 0; row < GARDEN.rows; row++) {
    for (let col = 0; col < GARDEN.cols; col++) {
      drawPlot(ctx, world, world.plots[row * GARDEN.cols + col], col, row);
    }
  }
  drawGardener(ctx, world);
  drawParticles(ctx, world);
  drawHud(ctx, world, season);
  drawSidePanel(ctx, world);
  drawToolbar(ctx, world);
  drawMessage(ctx, world);
  if (world.screen === 'title') drawTitle(ctx, world);
  else if (world.screen === 'pause') drawPause(ctx);
  else if (world.screen === 'over') drawSeasonEnd(ctx, world);
}

function drawSky(ctx, season) {
  const g = ctx.createLinearGradient(0, 0, 0, FIELD.height);
  g.addColorStop(0, season.sky);
  g.addColorStop(0.55, season.grass);
  g.addColorStop(1, '#5d8a48');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  // Sun, high over the garden.
  ctx.fillStyle = '#ffd94d';
  ctx.beginPath();
  ctx.arc(950, 46, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath(); ctx.ellipse(180, 46, 46, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(420, 70, 36, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(880, 38, 40, 12, 0, 0, Math.PI * 2); ctx.fill();
}

function drawGardenGround(ctx, season) {
  // The fenced garden patch.
  ctx.fillStyle = 'rgba(0,0,0,0.10)';
  roundRect(ctx, GARDEN.x - 14, GARDEN.y - 14, GARDEN.cols * (GARDEN.plot + GARDEN.gap) - GARDEN.gap + 28, GARDEN.rows * (GARDEN.plot + GARDEN.gap) - GARDEN.gap + 28, 18);
  ctx.fill();
  ctx.fillStyle = season.grass;
  roundRect(ctx, GARDEN.x - 14, GARDEN.y - 14, GARDEN.cols * (GARDEN.plot + GARDEN.gap) - GARDEN.gap + 28, GARDEN.rows * (GARDEN.plot + GARDEN.gap) - GARDEN.gap + 28, 18);
  ctx.fill();
  // Fence posts around the patch.
  ctx.fillStyle = '#a9805a';
  for (let x = GARDEN.x - 8; x <= GARDEN.x + GARDEN.cols * (GARDEN.plot + GARDEN.gap); x += 64) {
    ctx.fillRect(x, GARDEN.y - 22, 8, 16);
    ctx.fillRect(x, GARDEN.y + GARDEN.rows * (GARDEN.plot + GARDEN.gap) - 6, 8, 16);
  }
}

function drawPlot(ctx, world, plot, col, row) {
  const x = GARDEN.x + col * (GARDEN.plot + GARDEN.gap);
  const y = GARDEN.y + row * (GARDEN.plot + GARDEN.gap);
  const cx = x + GARDEN.plot / 2;
  const base = y + GARDEN.plot - 12;
  // Soil: darker when wet, pale and cracked when dry.
  const wet = plot.moisture / 100;
  const r = Math.round(122 - wet * 52);
  const g = Math.round(90 - wet * 26);
  const b = Math.round(58 - wet * 14);
  ctx.fillStyle = `rgb(${r},${g},${b})`;
  roundRect(ctx, x, y, GARDEN.plot, GARDEN.plot, 12);
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  roundRect(ctx, x, y + GARDEN.plot - 14, GARDEN.plot, 14, 7);
  ctx.fill();
  // Furrows.
  ctx.strokeStyle = 'rgba(0,0,0,0.16)';
  ctx.lineWidth = 2;
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x + 8, y + (GARDEN.plot / 4) * i);
    ctx.lineTo(x + GARDEN.plot - 8, y + (GARDEN.plot / 4) * i);
    ctx.stroke();
  }
  if (plot.moisture < 25 && !plot.crop) {
    // Dry cracks.
    ctx.strokeStyle = 'rgba(60,40,20,0.5)';
    ctx.beginPath();
    ctx.moveTo(x + 24, y + 30); ctx.lineTo(x + 40, y + 52); ctx.lineTo(x + 34, y + 74);
    ctx.moveTo(x + 78, y + 26); ctx.lineTo(x + 66, y + 50); ctx.lineTo(x + 80, y + 70);
    ctx.stroke();
  }
  if (plot.weed) drawWeed(ctx, cx, base);
  if (plot.crop) drawCrop(ctx, cx, base, plot.crop, stageOf(plot), plot.wilted);
  // Moisture drops under the bed.
  ctx.fillStyle = '#3fa7ff';
  for (let i = 0; i < 3; i++) {
    const dropX = x + 16 + i * 10;
    const dropY = y + GARDEN.plot - 5;
    ctx.globalAlpha = plot.moisture > i * 34 ? 0.95 : 0.18;
    ctx.beginPath();
    ctx.arc(dropX, dropY, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (plot.crop && stageOf(plot) === 4) {
    // Ripe: a gold star calls the basket over.
    ctx.fillStyle = '#ffd23e';
    ctx.strokeStyle = '#b8860b';
    ctx.lineWidth = 1.5;
    drawStar(ctx, x + GARDEN.plot - 16, y + 16, 5, 11, 5);
    ctx.fill();
    ctx.stroke();
  }
}

function drawStar(ctx, cx, cy, spikes, outer, inner) {
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const rad = i % 2 === 0 ? outer : inner;
    const a = (i * Math.PI) / spikes - Math.PI / 2;
    const px = cx + Math.cos(a) * rad;
    const py = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawWeed(ctx, cx, base) {
  ctx.strokeStyle = '#2f7d32';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (const [dx, h, bend] of [[-14, 34, -8], [-5, 44, -2], [6, 40, 4], [15, 30, 10]]) {
    ctx.beginPath();
    ctx.moveTo(cx, base);
    ctx.quadraticCurveTo(cx + bend, base - h * 0.6, cx + dx, base - h);
    ctx.stroke();
  }
  ctx.fillStyle = '#b388ff';
  ctx.beginPath(); ctx.arc(cx + 2, base - 46, 5, 0, Math.PI * 2); ctx.fill();
  text(ctx, 'WEED', cx, base - 54, 11, '#7b1fa2', '800', 'center');
}

function drawCrop(ctx, cx, base, cropId, stage, wilted) {
  const crop = CROPS[cropId];
  const wilt = wilted ? 0.45 : 1;
  const leafCol = wilted ? '#8a7a4a' : crop.leaf;
  const fruitCol = wilted ? '#9a8a6a' : crop.colour;
  if (stage === 0) {
    ctx.fillStyle = crop.colour;
    for (const [dx, dy] of [[-8, -4], [6, -8], [0, -2]]) {
      ctx.beginPath(); ctx.arc(cx + dx, base + dy, 4, 0, Math.PI * 2); ctx.fill();
    }
    return;
  }
  const height = stage === 1 ? 22 : stage === 2 ? 40 : stage === 3 ? 54 : 58;
  const droop = wilted ? 0.5 : 0;
  // Stem.
  ctx.strokeStyle = leafCol;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx, base);
  ctx.quadraticCurveTo(cx + droop * 14, base - height * 0.6, cx + droop * 10, base - height);
  ctx.stroke();
  // Leaves.
  leaf(ctx, cx - 2, base - height * 0.45, 26, -2.4 + droop, leafCol);
  leaf(ctx, cx + 2, base - height * 0.6, 26, -0.7 - droop, leafCol);
  if (stage >= 2) leaf(ctx, cx - 4, base - height * 0.75, 22, -2.8 + droop, leafCol);
  if (stage === 3) {
    // Flowering: white petals, coloured heart.
    const fx = cx + droop * 10;
    const fy = base - height - 4;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(fx + Math.cos(a) * 8, fy + Math.sin(a) * 8, 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = crop.colour;
    ctx.beginPath(); ctx.arc(fx, fy, 6, 0, Math.PI * 2); ctx.fill();
    return;
  }
  if (stage === 4) drawFruit(ctx, cx, base, cropId, fruitCol);
  if (wilted) text(ctx, 'WILTED', cx, base - height - 16, 11, '#5d4037', '800', 'center');
}

function drawFruit(ctx, cx, base, cropId, colour) {
  ctx.fillStyle = colour;
  if (cropId === 'sunberry') {
    for (const [dx, dy, r] of [[-14, -18, 8], [10, -24, 9], [0, -10, 7], [-2, -30, 6]]) {
      ctx.beginPath(); ctx.arc(cx + dx, base + dy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.5)';
      ctx.beginPath(); ctx.arc(cx + dx - 2.5, base + dy - 2.5, 2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = colour;
    }
  } else if (cropId === 'cloudcarrot') {
    for (const dx of [-16, 0, 16]) {
      ctx.beginPath();
      ctx.moveTo(cx + dx - 7, base - 26);
      ctx.lineTo(cx + dx + 7, base - 26);
      ctx.lineTo(cx + dx, base - 2);
      ctx.closePath();
      ctx.fill();
    }
  } else if (cropId === 'emberchili') {
    for (const dx of [-14, 4, 18]) {
      ctx.beginPath();
      ctx.ellipse(cx + dx, base - 16, 5, 13, dx * 0.02, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cropId === 'moonmelon') {
    for (const [dx, r] of [[-18, 16], [16, 14]]) {
      ctx.beginPath(); ctx.arc(cx + dx, base - r + 4, r, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.25)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx + dx, base - r + 4, r - 5, 0, Math.PI * 2); ctx.stroke();
    }
  } else if (cropId === 'starpumpkin') {
    ctx.beginPath(); ctx.ellipse(cx, base - 16, 26, 20, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, base - 34); ctx.lineTo(cx, base + 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 12, base - 32); ctx.lineTo(cx - 12, base); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 12, base - 32); ctx.lineTo(cx + 12, base); ctx.stroke();
    ctx.fillStyle = '#4e7a2e';
    ctx.fillRect(cx - 3, base - 42, 6, 10);
  }
}

function drawGardener(ctx, world) {
  const g = world.gardener;
  const x = g.x;
  const y = g.y;
  const f = g.facing;
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath(); ctx.ellipse(x, y + 2, 24, 7, 0, 0, Math.PI * 2); ctx.fill();
  // Legs and overalls.
  ctx.fillStyle = '#3e6fb0';
  ctx.fillRect(x - 11, y - 26, 9, 24);
  ctx.fillRect(x + 2, y - 26, 9, 24);
  ctx.fillStyle = '#4a7ec2';
  roundRect(ctx, x - 13, y - 52, 26, 28, 6);
  ctx.fill();
  // Arms.
  ctx.strokeStyle = '#f2c89b';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 11, y - 46); ctx.lineTo(x - 20, y - 30); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 11, y - 46); ctx.lineTo(x + 20 * f, y - 32); ctx.stroke();
  // Head and straw hat.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath(); ctx.arc(x, y - 62, 13, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8c25a';
  ctx.beginPath(); ctx.ellipse(x, y - 70, 22, 6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 72, 11, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.fillRect(x - 11, y - 76, 22, 4);
  // The tool in hand.
  const hx = x + 20 * f;
  const hy = y - 32;
  if (world.tool === 'water') drawWateringCan(ctx, hx, hy, f);
  else if (world.tool === 'hoe') {
    ctx.strokeStyle = '#8d6e63';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(hx, hy - 18); ctx.lineTo(hx, hy + 12); ctx.stroke();
    ctx.fillStyle = '#78909c';
    ctx.beginPath(); ctx.moveTo(hx - 8, hy + 12); ctx.lineTo(hx + 8, hy + 12); ctx.lineTo(hx + 4, hy + 20); ctx.lineTo(hx - 4, hy + 20); ctx.closePath(); ctx.fill();
  } else if (world.tool === 'basket') {
    ctx.fillStyle = '#a9805a';
    ctx.beginPath(); ctx.moveTo(hx - 12, hy - 4); ctx.lineTo(hx + 12, hy - 4); ctx.lineTo(hx + 8, hy + 12); ctx.lineTo(hx - 8, hy + 12); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8d6e63';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(hx, hy - 4, 10, Math.PI, 0); ctx.stroke();
  } else {
    // A seed packet.
    ctx.fillStyle = CROPS[world.tool] ? CROPS[world.tool].colour : '#ffffff';
    roundRect(ctx, hx - 9, hy - 16, 18, 24, 3);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 12px "DejaVu Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', hx, hy + 2);
  }
}

function drawWateringCan(ctx, x, y, facing) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  ctx.fillStyle = '#5b8fb9';
  roundRect(ctx, -12, -14, 24, 22, 5);
  ctx.fill();
  ctx.fillStyle = '#4a7ba6';
  ctx.beginPath();
  ctx.moveTo(10, -10);
  ctx.lineTo(26, -22);
  ctx.lineTo(30, -18);
  ctx.lineTo(12, -2);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#7ec8ff';
  ctx.beginPath(); ctx.arc(30, -20, 4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#3d6a94';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(-4, -14, 9, Math.PI * 0.9, Math.PI * 1.9); ctx.stroke();
  ctx.fillStyle = '#9fd4ff';
  ctx.fillRect(-10, -12, 20, 4);
  ctx.restore();
}

function drawParticles(ctx, world) {
  for (const p of world.particles) {
    const a = Math.max(0, p.life / p.maxLife);
    if (p.kind === 'water') {
      ctx.fillStyle = `rgba(80,170,255,${a})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, 4, 0, Math.PI * 2); ctx.fill();
    } else if (p.kind === 'spark') {
      ctx.fillStyle = `rgba(255,210,62,${a})`;
      drawStar(ctx, p.x, p.y, 4, 8, 3.5);
      ctx.fill();
    } else {
      ctx.fillStyle = `rgba(90,180,90,${a})`;
      ctx.beginPath(); ctx.ellipse(p.x, p.y, 6, 3, p.x * 0.1, 0, Math.PI * 2); ctx.fill();
    }
    if (p.text) text(ctx, p.text, p.x, p.y - 14, 18, '#7a5c00', '800', 'center');
  }
}

function drawHud(ctx, world, season) {
  // Title and coins.
  text(ctx, 'SUNSPROUT GARDEN', 40, 44, 26, '#2e4d1e');
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath(); ctx.arc(396, 34, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#b8860b';
  ctx.lineWidth = 2;
  ctx.stroke();
  text(ctx, '¢', 396, 40, 16, '#7a5c00', '800', 'center');
  text(ctx, `${world.coins} coins`, 416, 42, 24, '#3a2c00');
  text(ctx, `earned ${world.coinsEarned} / ${GOAL_COINS}`, 416, 68, 15, '#4a5a3a');
  // Goal progress bar.
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  roundRect(ctx, 560, 28, 220, 16, 8);
  ctx.fill();
  ctx.fillStyle = '#ffb300';
  const frac = Math.min(1, world.coinsEarned / GOAL_COINS);
  roundRect(ctx, 560, 28, Math.max(16, 220 * frac), 16, 8);
  ctx.fill();
  text(ctx, `${Math.round(frac * 100)}%`, 790, 42, 15, '#3a2c00', '800');
  // Season + day.
  const sIdx = seasonOf(world.day);
  text(ctx, `${season.name} · Day ${seasonDayOf(world.day)} of 7 · Day ${world.day} of ${TOTAL_DAYS}`, 560, 68, 17, '#2e4d1e');
  // Day timer bar.
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  roundRect(ctx, 560, 76, 220, 8, 4);
  ctx.fill();
  ctx.fillStyle = '#4fc3f7';
  roundRect(ctx, 560, 76, Math.max(8, 220 * (world.dayTimer / DAY_LENGTH)), 8, 4);
  ctx.fill();
  // End Day button — geometry must match world.js endDayHit.
  ctx.fillStyle = '#2e7d32';
  roundRect(ctx, 1052, 20, 188, 44, 10);
  ctx.fill();
  ctx.fillStyle = '#1b5e20';
  roundRect(ctx, 1052, 56, 188, 8, 4);
  ctx.fill();
  text(ctx, 'END DAY  ⏎', 1146, 50, 20, '#ffffff', '800', 'center');
  text(ctx, 'or press Space', 1146, 96, 13, '#4a5a3a', '600', 'center');
}

function drawSidePanel(ctx, world) {
  const px = 836;
  const pw = 404;
  ctx.fillStyle = 'rgba(255,255,255,0.82)';
  roundRect(ctx, px, 116, pw, 508, 16);
  ctx.fill();
  ctx.strokeStyle = 'rgba(46,77,30,0.35)';
  ctx.lineWidth = 2;
  roundRect(ctx, px, 116, pw, 508, 16);
  ctx.stroke();
  drawCalendar(ctx, world, px + 18, 116);
  drawSeedPouch(ctx, world, px + 18, 312);
  drawHarvestBasket(ctx, world, px + 18, 466);
}

function drawCalendar(ctx, world, x, topY) {
  text(ctx, "SEASON'S CALENDAR", x, topY + 28, 18, '#2e4d1e');
  // Short favoured-crop names keep the label clear of the day cells.
  const SHORT = { sunberry: 'Sunberry', cloudcarrot: 'Carrot', emberchili: 'Chili', moonmelon: 'Melon', starpumpkin: 'Pumpkin' };
  let y = topY + 42;
  SEASONS.forEach((season, si) => {
    const fav = CROP_ORDER.find((id) => CROPS[id].favoured === si);
    text(ctx, season.name, x, y + 18, 15, '#2e4d1e');
    text(ctx, fav ? `★ ${SHORT[fav]} ×2` : 'frost: growth ×½', x + 76, y + 18, 12, '#6a7a5a', '600');
    for (let d = 0; d < 7; d++) {
      const dayNum = si * 7 + d + 1;
      const cx = x + 176 + d * 27;
      const isNow = dayNum === world.day;
      const isPast = dayNum < world.day;
      ctx.fillStyle = isNow ? season.accent : isPast ? season.soil : '#ffffff';
      ctx.globalAlpha = isPast && !isNow ? 0.55 : 1;
      roundRect(ctx, cx, y, 24, 24, 6);
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = season.soil;
      ctx.lineWidth = isNow ? 3 : 1.5;
      roundRect(ctx, cx, y, 24, 24, 6);
      ctx.stroke();
      text(ctx, String(d + 1), cx + 12, y + 18, 13, isNow ? '#ffffff' : '#2e4d1e', isNow ? '800' : '600', 'center');
    }
    y += 34;
  });
  text(ctx, `Today: ${SEASONS[seasonOf(world.day)].name} Day ${seasonDayOf(world.day)}`, x, y + 8, 14, '#2e4d1e', '700');
}

function drawSeedPouch(ctx, world, x, topY) {
  text(ctx, 'SEED POUCH', x, topY + 22, 18, '#2e4d1e');
  text(ctx, 'click a row to buy a seed', x + 150, topY + 22, 11, '#6a7a5a', '600');
  let y = POUCH.y; // rows start here; world.js pouchHit uses the same geometry
  for (const id of CROP_ORDER) {
    const crop = CROPS[id];
    ctx.fillStyle = crop.colour;
    ctx.beginPath(); ctx.arc(x + 10, y + 8, 8, 0, Math.PI * 2); ctx.fill();
    text(ctx, crop.seedIcon, x + 10, y + 13, 11, '#ffffff', '800', 'center');
    text(ctx, crop.name, x + 26, y + 14, 15, '#2e4d1e');
    text(ctx, `grows ${crop.growDays}d · sells ${crop.sellPrice}c`, x + 168, y + 14, 13, '#6a7a5a', '600');
    text(ctx, `×${world.seeds[id]}`, x + 330, y + 14, 15, '#2e4d1e', '800', 'right');
    y += 24;
  }
}

function drawHarvestBasket(ctx, world, x, topY) {
  text(ctx, 'HARVEST BASKET', x, topY + 22, 18, '#2e4d1e');
  let y = topY + 34;
  let total = 0;
  for (const id of CROP_ORDER) {
    const crop = CROPS[id];
    const n = world.harvest[id] || 0;
    total += n;
    ctx.fillStyle = crop.colour;
    ctx.beginPath(); ctx.arc(x + 10, y + 8, 8, 0, Math.PI * 2); ctx.fill();
    text(ctx, crop.seedIcon, x + 10, y + 13, 11, '#ffffff', '800', 'center');
    text(ctx, crop.name, x + 26, y + 14, 15, '#2e4d1e');
    text(ctx, `×${n} harvested`, x + 200, y + 14, 13, n > 0 ? '#2e7d32' : '#9aa58e', '700');
    text(ctx, `${n * crop.sellPrice}c`, x + 330, y + 14, 15, '#2e4d1e', '800', 'right');
    y += 24;
  }
}

function drawToolbar(ctx, world) {
  TOOLS.forEach((tool, i) => {
    const bx = TOOL_X0 + i * (TOOL_W + TOOL_GAP);
    const selected = world.tool === tool.id;
    ctx.fillStyle = selected ? '#fff8e1' : 'rgba(255,255,255,0.88)';
    roundRect(ctx, bx, TOOL_Y, TOOL_W, TOOL_H, 12);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ff8f00' : 'rgba(46,77,30,0.4)';
    ctx.lineWidth = selected ? 4 : 2;
    roundRect(ctx, bx, TOOL_Y, TOOL_W, TOOL_H, 12);
    ctx.stroke();
    const cx = bx + TOOL_W / 2;
    if (tool.kind === 'seed') {
      const crop = CROPS[tool.id];
      ctx.fillStyle = crop.colour;
      ctx.beginPath(); ctx.arc(cx, TOOL_Y + 30, 15, 0, Math.PI * 2); ctx.fill();
      text(ctx, crop.seedIcon, cx, TOOL_Y + 35, 14, '#ffffff', '800', 'center');
      text(ctx, crop.name, cx, TOOL_Y + 62, 14, '#2e4d1e', '700', 'center');
      text(ctx, `×${world.seeds[tool.id]} · ${crop.seedCost}c`, cx, TOOL_Y + 84, 13, '#6a7a5a', '600', 'center');
    } else if (tool.id === 'water') {
      drawWateringCan(ctx, cx, TOOL_Y + 34, 1);
      text(ctx, 'Watering can', cx, TOOL_Y + 62, 14, '#2e4d1e', '700', 'center');
      text(ctx, 'waters soil', cx, TOOL_Y + 84, 13, '#6a7a5a', '600', 'center');
    } else if (tool.id === 'hoe') {
      ctx.strokeStyle = '#8d6e63';
      ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(cx, TOOL_Y + 12); ctx.lineTo(cx, TOOL_Y + 44); ctx.stroke();
      ctx.fillStyle = '#78909c';
      ctx.beginPath(); ctx.moveTo(cx - 12, TOOL_Y + 44); ctx.lineTo(cx + 12, TOOL_Y + 44); ctx.lineTo(cx + 6, TOOL_Y + 54); ctx.lineTo(cx - 6, TOOL_Y + 54); ctx.closePath(); ctx.fill();
      text(ctx, 'Hoe', cx, TOOL_Y + 62, 14, '#2e4d1e', '700', 'center');
      text(ctx, 'clears weeds', cx, TOOL_Y + 84, 13, '#6a7a5a', '600', 'center');
    } else {
      ctx.fillStyle = '#a9805a';
      ctx.beginPath(); ctx.moveTo(cx - 16, TOOL_Y + 20); ctx.lineTo(cx + 16, TOOL_Y + 20); ctx.lineTo(cx + 11, TOOL_Y + 42); ctx.lineTo(cx - 11, TOOL_Y + 42); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8d6e63';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, TOOL_Y + 20, 12, Math.PI, 0); ctx.stroke();
      text(ctx, 'Harvest basket', cx, TOOL_Y + 62, 14, '#2e4d1e', '700', 'center');
      text(ctx, 'picks ripe crops', cx, TOOL_Y + 84, 13, '#6a7a5a', '600', 'center');
    }
    text(ctx, tool.key, bx + TOOL_W - 12, TOOL_Y + 18, 12, '#9aa58e', '700', 'right');
  });
}

function drawMessage(ctx, world) {
  if (world.messageTimer <= 0 || !world.message) return;
  ctx.font = '700 17px "DejaVu Sans", system-ui, sans-serif';
  const w = ctx.measureText(world.message).width + 36;
  const x = (FIELD.width - w) / 2;
  ctx.fillStyle = 'rgba(30,50,20,0.85)';
  roundRect(ctx, x, 108, w, 34, 17);
  ctx.fill();
  text(ctx, world.message, FIELD.width / 2, 131, 17, '#ffffff', '700', 'center');
}

function drawTitle(ctx, world) {
  ctx.fillStyle = 'rgba(20,40,15,0.55)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = '#fffde7';
  roundRect(ctx, 290, 150, 700, 470, 20);
  ctx.fill();
  ctx.strokeStyle = '#2e7d32';
  ctx.lineWidth = 3;
  roundRect(ctx, 290, 150, 700, 470, 20);
  ctx.stroke();
  text(ctx, 'SUNSPROUT GARDEN', 640, 228, 46, '#2e7d32', '800', 'center');
  text(ctx, 'Grow a year of harvests in 28 days', 640, 268, 20, '#4a5a3a', '600', 'center');
  const lines = [
    'Plant seeds in the beds, water them, and watch them grow.',
    'Each crop ripens on its own schedule — Sunberry is quick,',
    'Star Pumpkin is slow but pays the most. Crops grow twice',
    'as fast in their favourite season, and half as fast in Winter.',
    'Water carries between days: wet soil keeps working tomorrow.',
    'Harvest ripe crops to earn coins. Reach 600 coins by Day 28!',
  ];
  lines.forEach((line, i) => text(ctx, line, 640, 312 + i * 26, 17, '#2e4d1e', '600', 'center'));
  text(ctx, 'WASD / arrows — walk   ·   Click a bed — use the tool', 640, 500, 16, '#2e4d1e', '700', 'center');
  text(ctx, 'Keys 1–8 — pick a tool   ·   Space — end the day   ·   P — pause', 640, 526, 16, '#2e4d1e', '700', 'center');
  text(ctx, 'CLICK OR PRESS SPACE TO START', 640, 584, 22, '#e65100', '800', 'center');
}

function drawPause(ctx) {
  ctx.fillStyle = 'rgba(20,40,15,0.6)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  text(ctx, 'PAUSED', 640, 380, 54, '#ffffff', '800', 'center');
  text(ctx, 'Press P or click to keep gardening', 640, 430, 20, '#ffffff', '600', 'center');
}

function drawSeasonEnd(ctx, world) {
  ctx.fillStyle = 'rgba(20,40,15,0.6)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = '#fffde7';
  roundRect(ctx, 340, 170, 600, 430, 20);
  ctx.fill();
  ctx.strokeStyle = world.won ? '#2e7d32' : '#b71c1c';
  ctx.lineWidth = 3;
  roundRect(ctx, 340, 170, 600, 430, 20);
  ctx.stroke();
  text(ctx, world.won ? 'A GOLDEN HARVEST!' : 'THE SEASON ENDS', 640, 248, 40, world.won ? '#2e7d32' : '#b71c1c', '800', 'center');
  text(ctx, world.overReason, 640, 292, 18, '#2e4d1e', '600', 'center');
  const rows = [
    ['Coins earned', `${world.coinsEarned} (goal ${GOAL_COINS})`],
    ['Crops harvested', String(world.stats.harvested)],
    ['Seeds planted', String(world.stats.planted)],
    ['Times watered', String(world.stats.watered)],
    ['Weeds cleared', String(world.stats.weedsCleared)],
  ];
  rows.forEach(([label, value], i) => {
    text(ctx, label, 420, 350 + i * 36, 19, '#2e4d1e', '600');
    text(ctx, value, 860, 350 + i * 36, 19, '#2e4d1e', '800', 'right');
  });
  text(ctx, 'PRESS R OR CLICK TO GARDEN AGAIN', 640, 566, 20, '#e65100', '800', 'center');
}
