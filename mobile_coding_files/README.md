# Echo mobile edition

This folder is a separate mobile layout of the game in `../coding_files/`. The story, puzzles, audio, saves, and endings use the same copied game logic. The original folder was not changed.

## Open

Open `index.html` in a modern mobile browser. The page expects its parent directory to contain `assets/`; keep this folder inside the ECHO project. If local file access blocks the shared images or audio, serve the ECHO project as a static site and open `/mobile_coding_files/`.

## Mobile controls

- The left edge tab opens notes, hints, sound, and restart.
- The right edge tab opens the investigation terminal and answer field.
- Tap the tab's close button or the dark backdrop to return to the phone.
- The phone keypad, navigation keys, and mini-game controls are touch buttons. Minesweeper uses the on-screen Flag switch.
- Keyboard controls still work when a physical keyboard is available.

The mobile and desktop editions share the same browser `localStorage` keys when opened from the same origin. Progress made in either edition therefore appears in the other edition on that origin.
