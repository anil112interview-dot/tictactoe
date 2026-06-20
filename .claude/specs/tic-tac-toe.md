# Tic‑Tac‑Toe Game Specification

## Overview
A lightweight, browser‑based Tic‑Tac‑Toe implementation built with vanilla HTML5, CSS3, and modern JavaScript (ES6+). No frameworks or build tools are used.

## Game Board
- 3 × 3 grid (9 cells)
- Each cell is a clickable `<button class="cell" data-index="0‑8">`
- Responsive layout using CSS Grid
- Cells are keyboard accessible and include ARIA attributes for accessibility.

## Players & Turns
- Two players: **X** and **O**
- Player **X** always starts the game.
- Turns alternate automatically after a valid move.

## Game State (JavaScript)
```js
let board = ["", "", "", "", "", "", "", "", ""]; // 9 cells
let currentPlayer = "X"; // X starts
let gameActive = true; // stop input after win/draw
```

## Core Functions
| Function | Purpose |
|----------|---------|
| `initializeGame()` | Sets up the board, attaches event listeners, and resets state. |
| `handleCellClick(event)` | Reads the clicked cell index, validates the move, and triggers `makeMove`. |
| `makeMove(index)` | Updates `board`, UI, then checks for win/draw and switches player. |
| `checkWinner()` | Returns the winning player (`"X"`/`"O"`) or `null` if no winner yet. |
| `checkDraw()` | Returns `true` when all cells are filled and no winner exists. |
| `switchPlayer()` | Toggles `currentPlayer` between **X** and **O**. |
| `updateStatus()` | Writes the current game status text (next player, win, or draw) to the DOM. |
| `resetGame()` | Clears the board, resets `currentPlayer` to **X**, re‑enables input, and updates UI. |

## Win Conditions
A player wins when three of their marks occupy any of the following index combinations:
- Horizontal: `[0,1,2]`, `[3,4,5]`, `[6,7,8]`
- Vertical: `[0,3,6]`, `[1,4,7]`, `[2,5,8]`
- Diagonal: `[0,4,8]`, `[2,4,6]`

## Draw Condition
If **all** cells are filled (`board` contains no empty strings) and `checkWinner()` returns `null`, the game ends in a draw.

## Reset / Restart
A visible **Reset** button calls `resetGame()` to:
- Clear `board` array
- Set `currentPlayer` back to **X**
- Set `gameActive = true`
- Remove any win/draw highlights
- Update status text

## Modern UI Enhancements (Updated)
- **Container Layout:** The page is wrapped in a centered `.container` with a subtle shadow, rounded corners, and a max width of 420 px for a card‑like appearance.
- **Typography:** Uses system UI fonts (`Segoe UI`, Tahoma) for a clean, modern look.
- **Button Styling:** Cells have hover background, active scale animation, and focus outline in the primary colour.
- **Reset Button:** Primary colour background with a darker hover state.
- **Responsive Scaling:** Cell size and font shrink on screens ≤ 480 px (65 px cells, 1.5 rem font).
- **Shadow & Spacing:** Global shadow variable applied to the container for depth.
- **Accessibility:** Buttons remain focusable; `role="status"` announces turn changes.

## HTML Structure (Accessibility)
```html
<div class="container">
  <header>
    <h1>Tic‑Tac‑Toe</h1>
  </header>
  <main>
    <section id="board" class="grid" role="grid" aria-label="Tic Tac Toe board"></section>
    <p id="status" role="status" aria-live="polite"></p>
    <button id="reset">Reset</button>
  </main>
  <footer>
    <small>© 2026</small>
  </footer>
</div>
```
- Buttons are focusable and can be activated via keyboard (Space/Enter).
- `role="status"` announces turn changes to screen readers.

## CSS Guidelines (Modern)
- Use CSS Grid for the board layout.
- Define colour variables and additional UI tokens:
```css
:root {
  --primary-color: #2563eb; /* blue */
  --primary-color-dark: #1e40af; /* hover */
  --border-color: #d1d5db;
  --bg-color: #f9fafb;
  --text-color: #111827;
  --cell-size: 80px;
  --cell-font: 2rem;
  --shadow: rgba(0,0,0,0.1) 0 4px 6px;
}
```
- Container `.container` centers content, adds padding, background, border‑radius, and box‑shadow.
- `.grid` defines a 3 × 3 grid with a small gap and background border.
- `.cell` includes hover, active, focus, and disabled states.
- Responsive media query reduces cell size and font on smaller viewports.

## Testing Checklist
### Gameplay
- X moves correctly on first click.
- O moves correctly after X.
- Turns alternate after each valid move.
- Clicking an occupied cell does nothing.
- Horizontal, vertical, and diagonal win conditions are detected.
- Draw is detected when board fills without a winner.
- Game stops accepting input after win or draw.
- Reset button clears the board and restores turn to X.
### UI
- Board renders correctly on desktop and mobile.
- Status text updates (e.g., "Player X's turn", "Player O wins!").
- No console errors appear during play.
- Modern container layout and styling are applied.

## Future Enhancements (Optional)
- Single‑player mode with AI opponent.
- Difficulty levels.
- Persistent scoreboard using `localStorage`.
- Dark‑mode theme toggle.
- Sound effects for moves and win.
- Move history and undo functionality.
- Multiplayer over network.
- Animations for win lines.

---
*Spec updated on 2026‑06‑21 to reflect modern UI changes.*