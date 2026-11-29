# Echo investigation game

This is a local, buildless HTML/CSS/JavaScript implementation of the [requirements document](../Requirements%20Document.md). No packages, account, or backend are needed.

## Run

Open `index.html` in a modern browser. If your browser restricts local files, start a small static server from the project root so the shared image assets are available:

```sh
cd ..
python3 -m http.server 8765
```

Then visit `http://localhost:8765/coding_files/`.

## Files

- `index.html` — page layout and phone controls
- `style.css` — responsive layout and phone styling
- `data.js` — story text, artifacts, contacts, and endings
- `app.js` — navigation, puzzles, mini-games, saving, and ending logic

The game saves progress in browser local storage. Use **Restart** or **Start a new investigation** to begin a new run. Voicemail clues play from the bundled MP3 recordings and have no on-screen transcript. After an ending call is confirmed, `phonering.mp3` plays first and the corresponding character's MP3 plays automatically when it ends. Each call plays once, with no transcript or audio replay control. Turn sound on before placing a call.

Maze Muncher and Obstacle Run play their own audio while a round runs; **Start** and **Restart** start playback, and ending or exiting a round stops it. Minesweeper plays a safe, boom, or success effect for the corresponding reveal or completed board.
