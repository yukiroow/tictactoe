# XOxO

**The Tic-Tac-Toe project**

This repository contains my vanilla JavaScript TicTacToe project implementation for the UX/UI training module.

## Getting Started

1. Clone Repository

```shell
git clone https://github.com/yukiroow/solitaire-java.git
```

2. Run the **Payara5** server.

```shell
asadmin start-domain
```

> The `WAR` file for the server will be provided by the instructor.

3. Run using a Web Server

- This project is a Vanilla JavaScript web application. You may use any Web Server to run the application.

> For simplicity, you may use the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) Visual Studio Code extension.

## Original Specification

- The objective of this project is to develop a responsive, browser-based Tic-
  Tac-Toe game that allows two players to compete on a 3×3 grid, with the
  system enforcing correct turn order, valid moves, and automatic detection of
  wins or draws. The game will be built using HTML5, CSS, and JavaScript,
  featuring overlays and pop-ups for interaction instead of alerts. Players will be
  able to create or join games using a unique key, play rematches with the same
  opponent, and end sessions if one player exits. The design will ensure smooth
  gameplay on both desktop and mobile, with optional features such as
  spectator view and score tracking to enhance the experience.

### Game Requirements

1. Game Mechanics
    - The goal of the game is to be the first player to get three in a row on a 3x3
      grid.
    - The game must have a 3x3 grid of squares. This means 3 rows of 3 squares.
    - The game can only be played by two (2) players. Use any marks to distinguish
      players' moves, or use the default X mark for player 1 and O mark for player 2.
    - The game should not start until two players are available.
    - Once players are ready, have the first player go first.
    - The first player should select one of the squares in the grid to place its
      symbol.
    - Once the first player placed its symbol, have the second player get its turn.
    - The second player should put down his symbol, which will be different
      square from the grid and different from the symbol of the first player. The
      second player can either try to block the first player from creating a row of
      three or focus on creating his or her own row of three.
    - Keep alternating moves until one of the players has placed a row of three
      symbols or until no one can win. The first player to draw three of his or her
      symbols in a row, whether it is horizontal, vertical, or diagonal, will win.
    - If the game board has no more vacant square and both players fail to place a
      row of three symbols, then it will be a draw and game should be restarted.

2. Use HTML5 for layout
3. Use CSS for designing
4. Use JavaScript for functions
5. Two instances of the application to play
6. Responsive design and can be viewed on both Mobile and Desktop browsers
7. Make use of overlays and pop-ups properly.
8. Player can Join other games using a key.
9. The game key can be user-generated or auto-generated.
10. Players must be able to start new game with existing player after playing the
    game
11. The game should end if one of the players exits the game
12. **Optional:** Add a spectator view to the game `(+3)`
13. **Optional:** Add scores to the existing players as long as they have not exited the game `(+3)`
