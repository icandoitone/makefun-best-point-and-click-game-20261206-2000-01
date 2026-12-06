// characters.js — draws Pip the apprentice and Marmalade the cat, with walk bob and idle life.

/** Pip: small apprentice in a teal cap and apron. `bob` is the walk-phase offset. */
export function drawPip(ctx, x, y, facing, bob, talking) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing, 1);
  const bounce = Math.abs(Math.sin(bob)) * 4;

  // Legs.
  ctx.fillStyle = '#3a2a1a';
  const step = Math.sin(bob) * 8;
  ctx.fillRect(-11 + step * 0.4, -26 - bounce, 9, 26);
  ctx.fillRect(2 - step * 0.4, -26 - bounce, 9, 26);
  // Boots.
  ctx.fillStyle = '#5d3d1e';
  ctx.fillRect(-13 + step * 0.4, -6 - bounce, 13, 6);
  ctx.fillRect(0 - step * 0.4, -6 - bounce, 13, 6);

  // Apron body.
  ctx.fillStyle = '#2e6a6a';
  ctx.beginPath();
  ctx.moveTo(-16, -64 - bounce); ctx.lineTo(16, -64 - bounce);
  ctx.lineTo(20, -24 - bounce); ctx.lineTo(-20, -24 - bounce);
  ctx.closePath(); ctx.fill();
  // Shirt sleeves and hands.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath(); ctx.arc(-17, -52 - bounce, 7, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(17, -52 - bounce, 7, 0, Math.PI * 2); ctx.fill();
  // Apron pocket with a tiny gear.
  ctx.strokeStyle = '#c9a35c'; ctx.lineWidth = 2;
  ctx.strokeRect(-8, -44 - bounce, 16, 12);
  ctx.beginPath(); ctx.arc(0, -38 - bounce, 4, 0, Math.PI * 2); ctx.stroke();

  // Head.
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath(); ctx.arc(0, -80 - bounce, 17, 0, Math.PI * 2); ctx.fill();
  // Hair tuft and cap.
  ctx.fillStyle = '#2e6a6a';
  ctx.beginPath(); ctx.arc(0, -86 - bounce, 17, Math.PI, Math.PI * 2); ctx.fill();
  ctx.fillRect(-18, -92 - bounce, 36, 7);
  ctx.fillRect(6, -92 - bounce, 16, 5);
  // Eyes and smile.
  ctx.fillStyle = '#241708';
  ctx.beginPath(); ctx.arc(-6, -80 - bounce, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(7, -80 - bounce, 2.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#241708'; ctx.lineWidth = 2;
  ctx.beginPath();
  if (talking) {
    ctx.arc(1, -72 - bounce, 4, 0, Math.PI);
  } else {
    ctx.arc(1, -73 - bounce, 5, 0.15 * Math.PI, 0.85 * Math.PI);
  }
  ctx.stroke();
  ctx.restore();
}

/** Marmalade: a ginger tabby sitting on the windowsill, tail curling slowly. */
export function drawCat(ctx, x, y, time, talking) {
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(time / 600) * 1.5;

  // Tail, curled around the paws.
  ctx.strokeStyle = '#d97b2e'; ctx.lineWidth = 10; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, -6);
  ctx.quadraticCurveTo(-44, 4 + Math.sin(time / 900) * 3, -18, 10);
  ctx.stroke();
  ctx.strokeStyle = '#a85c1c'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(-40, 1); ctx.quadraticCurveTo(-44, 4, -38, 6); ctx.stroke();

  // Body.
  ctx.fillStyle = '#e08a3a';
  ctx.beginPath();
  ctx.ellipse(0, -22 + breathe, 26, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  // Stripes on the body.
  ctx.strokeStyle = '#b85c1c'; ctx.lineWidth = 3;
  for (const sy of [-38, -28, -18]) {
    ctx.beginPath(); ctx.moveTo(-20, sy); ctx.quadraticCurveTo(0, sy + 4, 20, sy); ctx.stroke();
  }
  // Head.
  ctx.fillStyle = '#e08a3a';
  ctx.beginPath(); ctx.arc(4, -58, 19, 0, Math.PI * 2); ctx.fill();
  // Ears.
  ctx.beginPath(); ctx.moveTo(-10, -70); ctx.lineTo(-14, -86); ctx.lineTo(-2, -74); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(14, -72); ctx.lineTo(20, -86); ctx.lineTo(24, -70); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2b88a';
  ctx.beginPath(); ctx.moveTo(-10, -71); ctx.lineTo(-12, -80); ctx.lineTo(-5, -74); ctx.closePath(); ctx.fill();
  // Face: green eyes, pink nose, whiskers.
  ctx.fillStyle = '#7ab648';
  ctx.beginPath(); ctx.ellipse(-3, -60, 3.4, 4.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(12, -60, 3.4, 4.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241708';
  ctx.beginPath(); ctx.arc(-3, -60, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(12, -60, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e87a8a';
  ctx.beginPath(); ctx.moveTo(3, -52); ctx.lineTo(9, -52); ctx.lineTo(6, -48); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(240, 220, 190, 0.9)'; ctx.lineWidth = 1.4;
  for (const wy of [-54, -50]) {
    ctx.beginPath(); ctx.moveTo(-12, wy); ctx.lineTo(-30, wy - 3); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, wy); ctx.lineTo(38, wy - 3); ctx.stroke();
  }
  // Mouth: open when talking.
  ctx.strokeStyle = '#241708'; ctx.lineWidth = 2;
  ctx.beginPath();
  if (talking) {
    ctx.arc(6, -46, 4, 0, Math.PI);
  } else {
    ctx.arc(6, -48, 4, 0.15 * Math.PI, 0.85 * Math.PI);
  }
  ctx.stroke();
  ctx.restore();
}
