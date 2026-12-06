// scene.js — paints the clockmaker's workshop: wall, floor, window, clock, bench, shelf.
// Every picture in the game is drawn here by code; there are no image files.

export const SCENE = { width: 1280, height: 800, floorY: 600 };

/** Paint the whole room behind the characters. `state` carries puzzle progress. */
export function paintRoom(ctx, state, time) {
  const { width: W, height: H, floorY } = SCENE;

  // Plaster wall, warm dusk gradient.
  const wall = ctx.createLinearGradient(0, 0, 0, floorY);
  wall.addColorStop(0, '#7a5a38');
  wall.addColorStop(0.55, '#8a6a44');
  wall.addColorStop(1, '#6b4e2e');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, floorY);

  // Wooden planks on the lower wall.
  ctx.strokeStyle = 'rgba(60, 38, 18, 0.5)';
  ctx.lineWidth = 2;
  for (let y = 420; y < floorY; y += 34) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Wooden floor with boards and a small round rug under Pip's feet.
  const floor = ctx.createLinearGradient(0, floorY, 0, H);
  floor.addColorStop(0, '#5d3d1e');
  floor.addColorStop(1, '#3d2712');
  ctx.fillStyle = floor;
  ctx.fillRect(0, floorY, W, H - floorY);
  ctx.strokeStyle = 'rgba(30, 18, 8, 0.55)';
  for (let x = 0; x < W; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, floorY); ctx.lineTo(x - 40, H); ctx.stroke();
  }
  paintRug(ctx, 640, 616);

  paintWindow(ctx, time);
  paintWallClock(ctx, state, time);
  paintShelf(ctx, state);
  paintWorkbench(ctx, state);
  paintTools(ctx);
  paintFireflies(ctx, time);
}

function paintRug(ctx, cx, cy) {
  // A small braided rug, mostly hidden behind the HUD, so keep it flat.
  const rings = ['#a33d2e', '#d8a24a', '#7a4a8a'];
  rings.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 190 - i * 34, 22 - i * 5, 0, 0, Math.PI * 2);
    ctx.fill();
  });
}

function paintWindow(ctx, time) {
  // Tall arched window, night sky, moon and drifting stars.
  ctx.save();
  ctx.translate(900, 70);
  ctx.fillStyle = '#2c1c0e';
  ctx.beginPath();
  ctx.moveTo(0, 260); ctx.lineTo(0, 60); ctx.quadraticCurveTo(140, -50, 280, 60);
  ctx.lineTo(280, 260); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#101c3a';
  ctx.beginPath();
  ctx.moveTo(14, 246); ctx.lineTo(14, 66); ctx.quadraticCurveTo(140, -32, 266, 66);
  ctx.lineTo(266, 246); ctx.closePath(); ctx.fill();
  // Moon and stars.
  ctx.fillStyle = '#f7e8b0';
  ctx.beginPath(); ctx.arc(205, 70, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9c27a';
  ctx.beginPath(); ctx.arc(192, 60, 8, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(218, 84, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff6c8';
  const stars = [[40, 40], [80, 90], [120, 30], [160, 120], [60, 150], [230, 140], [250, 50]];
  for (const [sx, sy] of stars) {
    const tw = 0.6 + 0.4 * Math.sin(time / 500 + sx);
    ctx.globalAlpha = tw;
    ctx.beginPath(); ctx.arc(sx, sy, 2.5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Window crossbars and sill.
  ctx.strokeStyle = '#2c1c0e';
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(140, 0); ctx.lineTo(140, 246); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(14, 130); ctx.lineTo(266, 130); ctx.stroke();
  ctx.fillStyle = '#4a2f16';
  ctx.fillRect(-14, 246, 308, 22);
  ctx.restore();
}

function paintWallClock(ctx, state, time) {
  // The great clock: brass case, cream face, hands stopped at five to midnight.
  const cx = 330, cy = 215, r = 118;
  ctx.save();
  ctx.fillStyle = '#3a2410';
  ctx.beginPath(); ctx.arc(cx, cy, r + 16, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a35c';
  ctx.beginPath(); ctx.arc(cx, cy, r + 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f7ead0';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  // Numerals and ticks.
  ctx.fillStyle = '#2c1c0e';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const numerals = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  numerals.forEach((n, i) => {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(n, cx + Math.cos(a) * (r - 26), cy + Math.sin(a) * (r - 26));
  });
  // Pendulum window under the face.
  ctx.fillStyle = '#2c1c0e';
  ctx.beginPath(); ctx.roundRect(cx - 34, cy + r + 6, 68, 96, 10); ctx.fill();
  ctx.fillStyle = '#c9a35c';
  const swing = state.won ? Math.sin(time / 240) * 0.5 : Math.sin(time / 900) * 0.06;
  ctx.save();
  ctx.translate(cx, cy + r + 14);
  ctx.rotate(swing);
  ctx.fillRect(-3, 0, 6, 62);
  ctx.beginPath(); ctx.arc(0, 72, 20, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  // Hands: five to midnight, or spinning to midnight once wound.
  const minuteAngle = state.won
    ? -Math.PI / 2 + (Math.min(1, (time - state.winAt) / 2500) * Math.PI * 2 * 3)
    : -Math.PI / 2 - (5 / 60) * Math.PI * 2;
  const hourAngle = state.won ? -Math.PI / 2 : -Math.PI / 2 - (5 / 60) * (Math.PI * 2 / 12);
  drawHand(ctx, cx, cy, hourAngle, r * 0.55, 9);
  drawHand(ctx, cx, cy, minuteAngle, r * 0.85, 6);
  ctx.fillStyle = '#8a6a35';
  ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
  // Brass keyhole below the face.
  ctx.fillStyle = '#2c1c0e';
  ctx.beginPath(); ctx.arc(cx, cy + r - 2, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(cx - 3, cy + r - 2, 6, 12);
  ctx.restore();
}

function drawHand(ctx, cx, cy, angle, len, width) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle + Math.PI / 2);
  ctx.fillStyle = '#241708';
  ctx.beginPath();
  ctx.moveTo(-width / 2, 0); ctx.lineTo(0, -len); ctx.lineTo(width / 2, 0);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function paintShelf(ctx, state) {
  // High shelf on the right wall holding jars and the oil can.
  ctx.fillStyle = '#4a2f16';
  ctx.fillRect(880, 420, 320, 16);
  ctx.fillStyle = '#5d3d1e';
  ctx.fillRect(880, 436, 320, 8);
  // Jars.
  ctx.fillStyle = '#7a8a5a';
  ctx.beginPath(); ctx.roundRect(900, 372, 44, 48, 8); ctx.fill();
  ctx.fillStyle = '#8a6a9a';
  ctx.beginPath(); ctx.roundRect(960, 380, 38, 40, 8); ctx.fill();
  // The oil can, unless Pip already took it.
  if (!state.hasOil && !state.drawerOiled) {
    paintOilCan(ctx, 1085, 396);
  }
}

export function paintOilCan(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#b08a3a';
  ctx.beginPath(); ctx.roundRect(-16, -8, 34, 30, 6); ctx.fill();
  ctx.fillStyle = '#8a6a25';
  ctx.beginPath(); ctx.moveTo(18, 4); ctx.lineTo(38, -14); ctx.lineTo(42, -8); ctx.lineTo(20, 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a6a25';
  ctx.beginPath(); ctx.arc(-20, 2, 9, Math.PI / 2, Math.PI * 1.5); ctx.fill();
  ctx.fillStyle = '#6b4e1c';
  ctx.fillRect(-8, -14, 14, 8);
  ctx.restore();
}

function paintWorkbench(ctx, state) {
  // The long workbench with the sticky drawer.
  ctx.fillStyle = '#4a2f16';
  ctx.fillRect(70, 470, 360, 20);
  ctx.fillStyle = '#5d3d1e';
  ctx.fillRect(70, 470, 360, 8);
  ctx.fillStyle = '#3a2410';
  ctx.fillRect(88, 490, 14, 110);
  ctx.fillRect(398, 490, 14, 110);
  // Drawer front: closed, or pulled open with the brass key gleaming inside.
  if (state.drawerOpen) {
    // Dark interior where the drawer was.
    ctx.fillStyle = '#1c1106';
    ctx.fillRect(120, 500, 150, 76);
    // The brass key, lying big and bright in the felt.
    if (!state.hasKey) paintBrassKey(ctx, 195, 538, 1.6);
    // The drawer front, pulled out and dropped below the opening.
    ctx.fillStyle = '#6b4a22';
    ctx.fillRect(112, 566, 166, 34);
    ctx.strokeStyle = '#2c1c0e';
    ctx.lineWidth = 3;
    ctx.strokeRect(112, 566, 166, 34);
    ctx.fillStyle = '#c9a35c';
    ctx.beginPath(); ctx.arc(195, 583, 8, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.fillStyle = '#6b4a22';
    ctx.fillRect(120, 500, 150, 76);
    ctx.strokeStyle = '#2c1c0e';
    ctx.lineWidth = 3;
    ctx.strokeRect(120, 500, 150, 76);
    // Drawer knob.
    ctx.fillStyle = '#c9a35c';
    ctx.beginPath(); ctx.arc(195, 538, 9, 0, Math.PI * 2); ctx.fill();
  }
  // Bench clutter: gears, a hammer, a tiny oil stain.
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(320, 452, 16, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(352, 458, 11, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8a6a35';
  ctx.fillRect(300, 440, 10, 30);
  ctx.fillStyle = 'rgba(40, 26, 10, 0.6)';
  ctx.beginPath(); ctx.ellipse(240, 466, 26, 5, 0, 0, Math.PI * 2); ctx.fill();
}

export function paintBrassKey(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#e8c268';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(-14, 0, 10, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(26, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, 0); ctx.lineTo(26, 10); ctx.stroke();
  ctx.restore();
}

function paintTools(ctx) {
  // A broom, a hanging lantern and a coil of rope for texture.
  ctx.strokeStyle = '#6b4a22'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(1240, 420); ctx.lineTo(1230, 560); ctx.stroke();
  ctx.fillStyle = '#c9a35c';
  ctx.beginPath(); ctx.moveTo(1216, 560); ctx.lineTo(1244, 560); ctx.lineTo(1238, 596); ctx.lineTo(1222, 596); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(620, 60); ctx.lineTo(620, 92); ctx.stroke();
  ctx.fillStyle = '#e8c268';
  ctx.beginPath(); ctx.roundRect(600, 92, 40, 52, 8); ctx.fill();
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath(); ctx.arc(620, 118, 12, 0, Math.PI * 2); ctx.fill();
}

function paintFireflies(ctx, time) {
  // Warm dust motes drifting in the lantern light.
  ctx.fillStyle = 'rgba(255, 230, 150, 0.7)';
  for (let i = 0; i < 14; i++) {
    const x = 500 + Math.sin(time / 1600 + i * 2.1) * 120 + i * 37;
    const y = 300 + Math.cos(time / 2100 + i * 1.3) * 90 + (i % 5) * 40;
    ctx.globalAlpha = 0.25 + 0.25 * Math.sin(time / 700 + i);
    ctx.beginPath(); ctx.arc(x % 1280, y % 620, 2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
