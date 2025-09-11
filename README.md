# React Tic-Tac-Toe Game

A classic Tic-Tac-Toe game built with React.js. This project was developed to demonstrate a strong understanding of core React principles, focusing on clean code, efficient state management, and a component-based architecture.

<p align="center">
  <img src="./assets/Screenshot.png" alt="Tic Tac Toe Screenshot" width="400"/>
</p>

---

## Features

- ✅ Classic 3x3 grid gameplay for two players.
- ✅ Automatic winner and draw detection.
- ✅ Highlights the currently active player.
- ✅ Players can edit their names in-place.
- ✅ A game log tracks every move made.
- ✅ A "Rematch" button to easily restart the game.

---

## Tech Stack

- **React.js**: For building the user interface.
- **JavaScript (ES6+)**: For the core application logic.
- **HTML5 & CSS3**: For structure and styling, including modern features like Flexbox and keyframe animations.

---

## Core Concepts Implemented

This project showcases the practical application of several key React concepts:

- **State Management (`useState`)**: Used the `useState` hook to manage essential state, such as the sequence of game turns (`gameTurns`) and player information (`players`).

- **Derived State**: Instead of creating redundant state variables for the active player, winner, or the game board, these values are derived directly from the `gameTurns` state on every render. This approach minimizes state complexity, prevents bugs from unsynchronized states, and is a React best practice.

- **Component-Based Architecture**: The application is broken down into reusable and maintainable components (`Player`, `GameBoard`, `Log`, `GameOver`), each with a specific responsibility.

- **Lifting State Up**: The primary game state is managed in the top-level `App` component and passed down to child components via props, ensuring a single source of truth.

- **Props for Communication**: Components communicate effectively by passing data and functions (event handlers) from parent to child.

- **Conditional Rendering**: The `GameOver` component is rendered conditionally only when a winner is determined or the game ends in a draw.

- **List Rendering & Keys**: The game board and the move log are rendered dynamically using the `.map()` method, with unique `key` props assigned to each element for optimal performance.

---

## Future Enhancements

- Add single-player mode with AI.
- Improve styling with TailwindCSS or Styled Components.
- Add online multiplayer support.

---

## How to Run Locally

To get a local copy up and running, follow these simple steps:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/hanan-abualoul/tic-tac-toe-react.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd tic-tac-toe-react
   ```
3. **Install dependencies:**
   ```bash
   npm install
   ```
4. **Run the development server:**
   ```bash
   npm run dev
   ```
