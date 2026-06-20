# CLAUDE.md

## Project Overview

This is a browser-based Tic-Tac-Toe game built using:

* HTML5
* CSS3
* Vanilla JavaScript (ES6+)

The project should remain lightweight with no frontend frameworks or build tools unless explicitly requested.

---

## Project Structure

```text
/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
└── CLAUDE.md
```

Keep responsibilities separated:

* `index.html` → Structure and markup
* `style.css` → Styling and layout
* `script.js` → Game logic and DOM interactions

---

## Game Requirements

### Board

* 3x3 grid
* 9 clickable cells
* Responsive layout

### Players

* Player X starts first
* Players alternate turns automatically

### Win Conditions

Detect:

* Horizontal wins
* Vertical wins
* Diagonal wins

### Draw Condition

* Game ends in a draw when all cells are filled and no winner exists

### Reset

* Provide a reset/restart button
* Clear board state
* Reset turn to Player X

---

## JavaScript Guidelines

### State Management

Maintain game state in JavaScript:

```javascript
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;
```

### Preferred Functions

```javascript
initializeGame()
handleCellClick()
makeMove(index)
checkWinner()
checkDraw()
switchPlayer()
updateStatus()
resetGame()
```

### Coding Standards

* Use `const` by default
* Use `let` only when reassignment is required
* Avoid global variables when possible
* Prefer small, reusable functions
* Use meaningful variable names
* Avoid duplicated logic

---

## HTML Guidelines

### Accessibility

Each cell should:

* Be keyboard accessible
* Include appropriate ARIA attributes when applicable

Example:

```html
<button class="cell" data-index="0"></button>
```

### Semantic Structure

Use semantic elements:

```html
<header>
<main>
<section>
<button>
<footer>
```

Avoid unnecessary div nesting.

---

## CSS Guidelines

### Styling Goals

* Clean and modern appearance
* Responsive design
* Mobile-friendly layout
* Consistent spacing

### Preferred Techniques

* CSS Grid for board layout
* Flexbox for alignment
* CSS variables for colors and sizing

Example:

```css
:root {
  --primary-color: #2563eb;
  --border-color: #d1d5db;
}
```

---

## Testing Checklist

Before completing any change:

### Gameplay

* X moves correctly
* O moves correctly
* Turns alternate properly
* Occupied cells cannot be reused
* Winner is detected correctly
* Draw is detected correctly
* Game stops after win
* Game stops after draw
* Reset works correctly

### UI

* Board renders correctly
* Status text updates correctly
* Responsive on mobile devices
* No console errors

---

## AI Assistant Instructions

When working on this project:

1. Use vanilla HTML, CSS, and JavaScript only.
2. Do not introduce React, Vue, Angular, jQuery, or external libraries unless requested.
3. Keep code beginner-friendly and easy to understand.
4. Prioritize readability over clever implementations.
5. Maintain separation between game logic and UI updates.
6. Preserve accessibility and responsiveness.
7. Update this file if architecture or conventions change.

---

## Future Enhancements

Potential improvements:

* Single-player mode against AI
* Difficulty levels
* Scoreboard
* Dark mode
* Sound effects
* Move history
* Local storage persistence
* Animations for wins
* Multiplayer support

---

## Definition of Done

A task is complete when:

* Game functions correctly.
* No JavaScript errors occur.
* UI remains responsive.
* Code is readable and maintainable.
* Existing functionality is not broken.
* Documentation is updated if needed.
