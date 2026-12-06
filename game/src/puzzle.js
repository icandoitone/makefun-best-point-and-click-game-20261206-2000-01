// puzzle.js — the little puzzle chain: oil the drawer, take the key, wind the clock.
// State lives in one object so the screenshot presets and the autoplay test can set it.

import { catGreeting } from './dialogue.js';

/** A fresh game: nothing collected, the clock stopped at five to midnight. */
export function freshState() {
  return {
    hasOil: false,
    drawerOiled: false,
    drawerOpen: false,
    hasKey: false,
    won: false,
    winAt: 0,
    moves: 0,
    startedAt: Date.now(),
  };
}

/**
 * Answer a click on a hotspot. `selected` is the inventory id in Pip's hand (or null).
 * Returns { line, speaker, sound } for the game to show and play.
 */
export function answerHotspot(state, spot, selected) {
  state.moves += 1;

  if (spot === 'oilcan') {
    if (!state.hasOil) {
      state.hasOil = true;
      return { speaker: 'Pip', line: 'You take the oil can. It sloshes, half full — just enough for one stuck drawer.', sound: 'take' };
    }
    return { speaker: 'Pip', line: 'The shelf is empty now, apart from the jars.', sound: 'click' };
  }

  if (spot === 'drawer') {
    if (state.drawerOpen) {
      if (!state.hasKey) {
        state.hasKey = true;
        return { speaker: 'Pip', line: 'The brass key! Heavy, warm, and cut for the great clock. Into the satchel it goes.', sound: 'take' };
      }
      return { speaker: 'Pip', line: 'The drawer is empty now — only a nest of felt and one lost gear.', sound: 'click' };
    }
    if (selected === 'oil') {
      if (!state.hasOil) {
        return { speaker: 'Pip', line: 'The oil can is not in the satchel — how would that work?', sound: 'click' };
      }
      state.drawerOiled = true;
      state.drawerOpen = true;
      return { speaker: 'Pip', line: 'A drop of oil, a gentle pull — the drawer sighs open. And there, on the felt: a brass key!', sound: 'open' };
    }
    if (state.drawerOiled) {
      state.drawerOpen = true;
      return { speaker: 'Pip', line: 'The drawer slides open, smooth as butter. Inside, on a bed of felt: a brass key!', sound: 'open' };
    }
    return { speaker: 'Pip', line: 'Stuck fast. The wood has swollen shut — it needs oil before it will budge.', sound: 'stuck' };
  }

  if (spot === 'clock') {
    if (state.won) {
      return { speaker: 'Pip', line: 'The great clock ticks again, steady as a heartbeat. Midnight, right on time.', sound: 'tick' };
    }
    if (selected === 'key') {
      if (!state.hasKey) {
        return { speaker: 'Pip', line: 'The brass key is not in the satchel — how would that work?', sound: 'click' };
      }
      state.won = true;
      state.winAt = performance.now();
      return { speaker: 'Pip', line: 'The key turns — click — and the great clock shudders awake!', sound: 'chime' };
    }
    if (state.hasKey) {
      return { speaker: 'Pip', line: 'The keyhole is right there. Use the brass key on the clock!', sound: 'click' };
    }
    return { speaker: 'Pip', line: 'The great clock is stopped at five to midnight. Its keyhole is empty and waiting.', sound: 'tick' };
  }

  if (spot === 'cat') {
    return { speaker: 'Marmalade', line: catGreeting(state), sound: 'purr' };
  }

  return { speaker: 'Pip', line: 'Just the old workshop, smelling of oil and sawdust.', sound: 'click' };
}
