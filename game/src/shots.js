// shots.js — screenshot presets and the scripted autoplay test.
// `?shot=1..4` puts the game in a fixed state for a screenshot; `?autoplay=1`
// plays the whole puzzle by itself and reports the result into #test-result.

import { say, catGreeting } from './dialogue.js';

/** Apply a screenshot preset to a fresh state, returning the dialogue to show. */
export function applyShotPreset(state, shot) {
  if (shot === '1') {
    // Cover: both inventory objects held, the key ready for the clock.
    state.hasOil = true;
    state.hasKey = true;
    state.drawerOiled = true;
    state.drawerOpen = true;
    return { speaker: 'Marmalade', line: 'The brass key! It fits the great clock. Wind it, Pip — hurry, midnight is almost here!' };
  }
  if (shot === '2') {
    // Early game: Pip meets the cat, satchel empty, the mystery open.
    return { speaker: 'Marmalade', line: catGreeting(state) };
  }
  if (shot === '3') {
    // Mid-puzzle: oil can collected, drawer open, the key gleaming inside.
    state.hasOil = true;
    state.drawerOiled = true;
    state.drawerOpen = true;
    return { speaker: 'Pip', line: 'The drawer slides open, smooth as butter. Inside, on a bed of felt: a brass key!' };
  }
  if (shot === '4') {
    // The ending: clock wound, chimes ringing, the town saved.
    state.hasOil = true;
    state.hasKey = true;
    state.drawerOiled = true;
    state.drawerOpen = true;
    state.won = true;
    state.winAt = performance.now() - 4000;
    state.moves = 4;
    return { speaker: 'Marmalade', line: 'Purrr. Midnight chimes again, little keeper. Bramblewick is saved.' };
  }
  return null;
}

/**
 * Play the whole puzzle by scripted clicks and report the outcome.
 * Steps chain on each click's arrival callback (never on a fixed timer),
 * with a 6 s safety net per step in case a walk stalls. `clickSpot` is the
 * game's own click handler; `done` receives the result.
 */
export function runAutoplay(game, done) {
  const steps = [
    ['oilcan', null],
    ['drawer', 'oil'],
    ['drawer', null],
    ['clock', 'key'],
  ];
  const log = [];
  let i = 0;
  const next = () => {
    if (i >= steps.length) {
      const won = game.state.won;
      const result = won ? 'AUTOPLAY-WIN' : 'AUTOPLAY-FAIL';
      log.push(`${result} moves=${game.state.moves} hasOil=${game.state.hasOil} hasKey=${game.state.hasKey} drawerOpen=${game.state.drawerOpen}`);
      const el = document.getElementById('test-result');
      el.hidden = false;
      el.textContent = log.join(' | ');
      document.title = result;
      done(won, log);
      return;
    }
    const [spot, item] = steps[i];
    i += 1;
    if (item) game.selectItem(item);
    log.push(`clicked ${spot}${item ? ' with ' + item : ''}`);
    let settled = false;
    const settle = () => {
      if (settled) return;
      settled = true;
      setTimeout(next, 300);
    };
    game.clickSpot(spot, settle);
    setTimeout(settle, 6000);
  };
  setTimeout(next, 600);
}
