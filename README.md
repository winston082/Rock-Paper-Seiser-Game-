# Rock, Paper, Seiser Game!

## Overview
A simple browser based game where the player selects **Rock**, **Paper**, or **Seiser** (Scissors). The computer makes a random choice and the winner is determined according to classic rules:
- Rock beats Seiser
- Paper beats Rock
- Seiser beats Paper

## Technologies
- **HTML5** – structure of the page
- **CSS** – styling (custom `style.css` and Bootstrap for quick layout)
- **JavaScript** – game logic (`game.js`) handling user interaction, random computer choice, score keeping and UI updates.

## Folder Structure
```
Rock, Paper, Seiser Game!/
│   index.html          # main page
│   style.css           # custom styles
│   bootstrap.css       # optional Bootstrap stylesheet
│   game.js             # game logic
│   package.json        # npm metadata (if any)
│   package-lock.json   # npm lock file
│   README.md           # this file
│
├───img                 # images for the three choices
│       paper.png
│       rock.png
│       seiser.png
│
└───.vscode             # VS Code workspace settings (optional)
```

## Game Logic (in `game.js`)
1. **Select Choice** – User clicks one of the three `<div class="choice">` elements.
2. **Computer Choice** – Randomly generated with `Math.random()`.
3. **Determine Winner** – Compare choices using a simple lookup table or `switch` statement.
4. **Update Scores** – Increment `#user-score` or `#comp-score` and display a message in `#masg`.
5. **Reset** – Scores persist for the session; refreshing the page resets them.

## Running the Game
Open `index.html` in any modern browser. No server is required; it works entirely client‑side.
