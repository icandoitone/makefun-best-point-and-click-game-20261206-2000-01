The Clockmaker's Cat
========================

A complete, original point and click adventure that plays offline in a desktop
browser from static files. No network requests, no external assets: every
picture is painted by the game's own canvas code and every sound is made by
WebAudio oscillators.

The story
---------
Pip, apprentice to the clockmaker of Bramblewick, comes home to find the great
clock stopped at five to midnight — and Marmalade the cat knows exactly what
is wrong. Explore the workshop, talk to the cat (she remembers what you did),
oil the sticky drawer, find the brass key, and wind the clock before midnight.

How to play
-----------
Click a hotspot to walk Pip there and use it. The pulsing rings mark what can
be used; hovering shows a label, and the cursor tells you what will answer.
Click an item in the satchel, then click a hotspot, to use the item there.
Keyboard: 1-4 jump to a hotspot, R restarts.

The puzzle chain
---------------
1. The workbench drawer is stuck. The oil can sits on the high shelf.
2. Take the oil can, then use it on the drawer. The drawer opens.
3. Take the brass key from the drawer.
4. Use the brass key on the great clock. Midnight chimes, and Bramblewick
   is saved. Play again from the win panel or the Restart button.

What is in the game
-------------------
- game/index.html — the page; game/style.css — the HUD chrome.
- game/src/main.js — boot, game loop, walking, clicks, keyboard.
- game/src/scene.js — paints the workshop: wall, window, clock, bench, shelf.
- game/src/characters.js — draws Pip and Marmalade, with walk bob and idle life.
- game/src/hotspots.js — the clickable places and their pulsing glow.
- game/src/dialogue.js — what Pip and Marmalade say; the cat remembers progress.
- game/src/inventory.js — the satchel: two slots, oil can and brass key.
- game/src/puzzle.js — the puzzle state machine.
- game/src/sound.js — WebAudio bleeps, chimes and purrs.
- game/src/shots.js — screenshot presets (?shot=1..4) and the scripted
  autoplay test (?autoplay=1), which plays the whole puzzle by itself.

Screenshots
------------
screenshots/ holds four real renders of the game's own code in a desktop
browser: the cover shows the scene with both satchel objects, the cat's
dialogue and the hotspots; the others show the opening, the open drawer with
the key, and the midnight ending.

Play it locally
---------------
Serve game/ with any static server (for example: python3 -m http.server
inside game/) and open index.html in desktop Chrome.

License: MIT (see LICENSE).
