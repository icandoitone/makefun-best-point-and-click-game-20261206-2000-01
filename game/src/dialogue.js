// dialogue.js — what Pip and Marmalade say. The cat remembers what you did:
// her lines change as the puzzle moves forward, and Pip narrates what he finds.

/** Say a line out loud: speaker + text in the dialogue bar. */
export function say(speaker, text) {
  document.getElementById('speaker').textContent = speaker;
  document.getElementById('line').textContent = text;
}

/** The cat's greeting, chosen by how far the puzzle has got. */
export function catGreeting(state) {
  if (state.won) return 'Purrr. Midnight chimes again, little keeper. Bramblewick is saved.';
  if (state.hasKey) return 'The brass key! It fits the great clock. Wind it, Pip — hurry, midnight is almost here!';
  if (state.drawerOpen) return 'There it is, gleaming in the drawer. Take the key, Pip. The clock is waiting.';
  if (state.drawerOiled) return 'Hear that? No more squeak. Open the drawer and see what the old clockmaker hid.';
  if (state.hasOil) return 'Good. Now oil that drawer. It squeaks like a mouse with a cold.';
  return 'Mrrp. Midnight is coming and the great clock has stopped. The drawer sticks — the oil can is up on the shelf.';
}

/** Pip's own remark when he looks at something without an item in hand. */
export function examineLine(spot, state) {
  if (spot === 'clock') {
    return state.won
      ? 'The great clock ticks again, steady as a heartbeat. Midnight, right on time.'
      : 'The great clock is stopped at five to midnight. Its keyhole is empty and waiting.';
  }
  if (spot === 'drawer') {
    if (state.drawerOpen) return 'The drawer hangs open. Inside, on a bed of felt: a brass key.';
    if (state.drawerOiled) return 'Oiled and ready. One good pull should open it now.';
    return 'Stuck fast. The wood has swollen shut — it needs oil before it will budge.';
  }
  if (spot === 'oilcan') return 'The oil can, half full, on the high shelf. Just out of reach from the floor.';
  if (spot === 'cat') return 'Marmalade blinks at you, slow and knowing. Cats always know.';
  return 'Just the old workshop, smelling of oil and sawdust.';
}
