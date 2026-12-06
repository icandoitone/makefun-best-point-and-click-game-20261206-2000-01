// hotspots.js — the clickable places in the workshop: where they are, what they say,
// and the pulsing glow that makes them look usable.

/**
 * A hotspot is a circle or rectangle in scene coordinates with a label and a key
 * the puzzle logic answers to. `spot` is 'clock' | 'drawer' | 'oilcan' | 'cat'.
 */
export function buildHotspots(state) {
  const spots = [
    {
      spot: 'clock', label: 'The great clock', kind: 'circle',
      x: 330, y: 215, r: 128,
    },
    {
      spot: 'drawer', label: state.drawerOpen ? 'The open drawer' : 'The sticky drawer', kind: 'rect',
      x: 112, y: 492, w: 166, h: 92,
    },
    {
      spot: 'cat', label: 'Marmalade the cat', kind: 'circle',
      x: 1035, y: 330, r: 62,
    },
  ];
  if (!state.hasOil && !state.drawerOiled) {
    spots.push({
      spot: 'oilcan', label: 'The oil can', kind: 'circle',
      x: 1085, y: 396, r: 44,
    });
  }
  return spots;
}

/** Which hotspot, if any, contains point (x, y) in scene coordinates. */
export function hotspotAt(spots, x, y) {
  for (let i = spots.length - 1; i >= 0; i--) {
    const s = spots[i];
    if (s.kind === 'circle') {
      const dx = x - s.x, dy = y - s.y;
      if (dx * dx + dy * dy <= s.r * s.r) return s;
    } else if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) {
      return s;
    }
  }
  return null;
}

/** Draw the soft pulsing ring and sparkle that marks each hotspot as usable. */
export function paintHotspotHints(ctx, spots, time, hovered) {
  for (const s of spots) {
    const pulse = 0.5 + 0.3 * Math.sin(time / 450 + s.x);
    const cx = s.kind === 'circle' ? s.x : s.x + s.w / 2;
    const cy = s.kind === 'circle' ? s.y : s.y + s.h / 2;
    const r = s.kind === 'circle' ? s.r * 0.82 : Math.max(s.w, s.h) * 0.52;
    ctx.save();
    ctx.strokeStyle = `rgba(255, 215, 106, ${hovered === s.spot ? 0.95 : pulse * 0.6})`;
    ctx.lineWidth = hovered === s.spot ? 4 : 2.5;
    ctx.setLineDash([10, 8]);
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    // Little sparkle above the ring.
    const sx = cx + Math.cos(time / 700 + s.x) * 8;
    const sy = cy - r - 8 + Math.sin(time / 500 + s.y) * 4;
    ctx.fillStyle = `rgba(255, 240, 180, ${0.5 + 0.5 * Math.sin(time / 300 + s.x)})`;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 7); ctx.lineTo(sx + 2.4, sy - 2.4); ctx.lineTo(sx + 7, sy);
    ctx.lineTo(sx + 2.4, sy + 2.4); ctx.lineTo(sx, sy + 7); ctx.lineTo(sx - 2.4, sy + 2.4);
    ctx.lineTo(sx - 7, sy); ctx.lineTo(sx - 2.4, sy - 2.4); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
}
