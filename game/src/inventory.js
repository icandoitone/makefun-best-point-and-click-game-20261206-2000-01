// inventory.js — Pip's satchel: two slots, the oil can and the brass key.
// Click an item to pick it up in hand; click it again (or another) to put it down.

export const ITEMS = {
  oil: { id: 'oil', name: 'Oil can', glyph: '🛢' },
  key: { id: 'key', name: 'Brass key', glyph: '🗝' },
};

/** The satchel's contents, in the order Pip collected them. */
export function satchelItems(state) {
  const held = [];
  if (state.hasOil) held.push(ITEMS.oil);
  if (state.hasKey) held.push(ITEMS.key);
  return held;
}

/** Paint the two slots into #slots; `selected` is the id in Pip's hand, or null. */
export function renderSatchel(state, selected) {
  const box = document.getElementById('slots');
  box.innerHTML = '';
  const held = satchelItems(state);
  for (let i = 0; i < 2; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot' + (held[i] ? '' : ' empty');
    if (held[i]) {
      slot.dataset.item = held[i].id;
      if (selected === held[i].id) slot.classList.add('selected');
      const glyph = document.createElement('span');
      glyph.className = 'glyph';
      glyph.textContent = held[i].glyph;
      const name = document.createElement('span');
      name.textContent = held[i].name;
      slot.append(glyph, name);
      slot.title = `Use the ${held[i].name.toLowerCase()} on something`;
    } else {
      slot.textContent = '—';
      slot.title = 'Empty satchel slot';
    }
    box.appendChild(slot);
  }
}
