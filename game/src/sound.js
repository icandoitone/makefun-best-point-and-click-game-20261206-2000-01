// sound.js — tiny WebAudio sounds, made by oscillators: no audio files at all.

let audio = null;
let muted = false;

/** Lazily create the audio context on the first user gesture. */
export function ensureAudio() {
  if (!audio) {
    try {
      audio = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      audio = null;
    }
  }
  if (audio && audio.state === 'suspended') audio.resume();
  return audio;
}

export function toggleMuted() {
  muted = !muted;
  return muted;
}

/** One soft note: frequency in Hz, length in seconds, 'sine' or 'triangle'. */
function note(freq, dur, type, when, gain) {
  const ctx = ensureAudio();
  if (!ctx || muted) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0.0001, ctx.currentTime + when);
  amp.gain.exponentialRampToValueAtTime(gain || 0.12, ctx.currentTime + when + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + when + dur);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(ctx.currentTime + when);
  osc.stop(ctx.currentTime + when + dur + 0.05);
}

/** Play a named game sound. */
export function playSound(name) {
  if (muted) return;
  switch (name) {
    case 'click':
      note(660, 0.08, 'triangle', 0, 0.08);
      break;
    case 'take':
      note(523, 0.12, 'sine', 0, 0.12);
      note(784, 0.16, 'sine', 0.09, 0.12);
      break;
    case 'open':
      note(392, 0.14, 'triangle', 0, 0.1);
      note(523, 0.18, 'triangle', 0.1, 0.1);
      note(659, 0.2, 'triangle', 0.2, 0.1);
      break;
    case 'stuck':
      note(180, 0.16, 'sawtooth', 0, 0.05);
      note(150, 0.2, 'sawtooth', 0.12, 0.05);
      break;
    case 'tick':
      note(880, 0.07, 'sine', 0, 0.07);
      note(880, 0.07, 'sine', 0.14, 0.05);
      break;
    case 'purr':
      note(110, 0.5, 'sawtooth', 0, 0.04);
      note(98, 0.5, 'sawtooth', 0.1, 0.04);
      break;
    case 'chime':
      // Twelve midnight chimes, low to high.
      [523, 659, 784, 1047, 784, 1047, 1319, 1047, 1319, 1568, 1319, 1568].forEach((f, i) => {
        note(f, 0.9, 'sine', i * 0.55, 0.14);
      });
      break;
    default:
      note(440, 0.08, 'sine', 0, 0.08);
  }
}
