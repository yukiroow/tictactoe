import { renderPage } from "../util/viewUtil.js";
import { showModal } from "../util/modalUtil.js";
import { showToast } from "../util/toastUtil.js";
import { makeMove, quitLobby } from "../service/api.js";
import { GameManager } from "../service/GameManager.js";
import {
    clearLobbyCode,
    getLobbyCode,
    getPlayerRole,
} from "../service/storageService.js";
import { Scoreboard } from "../components/Scoreboard.js";
import { GameTile } from "../components/GameTile.js";
import { ClickableLobbyCode } from "../components/ClickableLobbyCode.js";
import { getRandomOSVG, getRandomXSVG } from "../util/assetUtil.js";

export class GamePage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.commonContainer = document.getElementById("common-container");
        this.scoreboard = new Scoreboard();
        this.clickableLobbyCode = new ClickableLobbyCode();
        this.gameBoard = document.createElement("div");
        this.gameTiles = Array.from(
            { length: 9 },
            (_, index) => new GameTile(index),
        );
        this.turnText = document.createElement("p");
        this.leaveGameButton = document.createElement("button");
        this.bottomDesign = document.createElement("p");
        this.boardStatus = null;
        this.roundEnded = false;
        this.gameManager = new GameManager();
        this.isMakingMove = false;
    }

    setAttributes() {
        this.turnText.textContent = "Your turn to move";
        this.leaveGameButton.textContent = "Leave Game";
        this.bottomDesign.textContent = "XOxO";

        this.commonContainer.classList.add("game-container");
        this.commonContainer.classList.add("game-page-container");
        this.gameBoard.classList.add("game-board");
        this.turnText.classList.add("turn-text");
        this.leaveGameButton.classList.add("cancel-button");
        this.bottomDesign.classList.add("bottom-design");
    }

    appendElements() {
        this.gameBoard.append(
            ...this.gameTiles.map((gameTile) => gameTile.container),
        );
        this.commonContainer.append(
            this.scoreboard.container,
            this.clickableLobbyCode.container,
            this.gameBoard,
            this.turnText,
            this.leaveGameButton,
            this.bottomDesign,
        );
    }

    setEvents() {
        const role = getPlayerRole();

        if (role === "X") {
            showToast("Joined the lobby as X");
        } else if (role === "O") {
            showToast("Joined the lobby as O");
        } else if (role === "SPECTATOR") {
            showToast("Joined the lobby as a Spectator");
        }

        if (role === "X") {
            this.gameBoard.style.setProperty(
                "--hover-mark",
                `url("${getRandomXSVG()}")`,
            );
        } else if (role === "O") {
            this.gameBoard.style.setProperty(
                "--hover-mark",
                `url("${getRandomOSVG()}")`,
            );
        }

        this.gameTiles.forEach((gameTile) => {
            gameTile.container.addEventListener("click", async () => {
                if (this.isMakingMove || (role !== "X" && role !== "O")) {
                    return;
                }

                const currentTurn = this.boardStatus
                    ? this.getCurrentTurn(this.boardStatus)
                    : "X";

                if (currentTurn !== role) {
                    return;
                }

                const yPosition = Math.floor(gameTile.position / 3);
                const xPosition = gameTile.position % 3;

                this.isMakingMove = true;

                try {
                    const moved = await makeMove(
                        getLobbyCode(),
                        role,
                        yPosition,
                        xPosition,
                    );

                    if (!moved) {
                        showToast("This tile is already taken");
                        return;
                    }

                    await this.gameManager.checkBoardStatus();
                } catch {
                    showToast("Failed to make a move");
                } finally {
                    this.isMakingMove = false;
                }
            });
        });

        this.leaveGameButton.addEventListener("click", () => {
            if (role === "SPECTATOR") {
                showModal(
                    "Leave Game",
                    "You will need to re-enter the Lobby Code to spectate again.",
                    () => {
                        this.gameManager.stopBoardPolling();
                        clearLobbyCode();
                        renderPage("menu");
                    },
                    "You have left the lobby",
                );
                return;
            }

            showModal(
                "Leave Game",
                "You will need to create a new Lobby",
                async () => {
                    this.gameManager.stopBoardPolling();
                    await quitLobby(getLobbyCode()).catch(() => {});
                    clearLobbyCode();
                    renderPage("menu");
                },
            );
        });

        this.updateTurnText();
        this.gameManager.startBoardPolling(
            (board) => {
                this.boardStatus = board;
                this.renderBoard(board);
            },
            () => {
                this.handleLobbyEnded();
            },
        );
    }

    handleLobbyEnded() {
        this.gameManager.stopBoardPolling();
        clearLobbyCode();
        showToast("Lobby has been terminated");
        renderPage("menu");
    }

    renderBoard(board) {
        board.forEach((row, yPosition) => {
            row.forEach((mark, xPosition) => {
                this.gameTiles[yPosition * 3 + xPosition].setMark(mark);
            });
        });
        this.updateTurnText(board);
        this.applyGameResult(board);
    }

    applyGameResult(board) {
        const result = this.gameManager.getGameResult(board);

        if (!result) {
            if (board.flat().every((mark) => !mark)) {
                this.roundEnded = false;
            }

            return;
        }

        const alreadyEnded = this.roundEnded;

        this.roundEnded = true;

        result.winningLine.forEach((position) => {
            this.gameTiles[position].highlight();
        });

        this.gameTiles.forEach((gameTile) => {
            gameTile.container.disabled = true;
        });

        if (result.isDraw) {
            this.turnText.textContent = "It's a draw!";

            if (!alreadyEnded) {
                showToast("It's a draw!");
            }

            return;
        }

        this.turnText.textContent = `${result.winner} wins!`;

        if (!alreadyEnded) {
            showToast(`${result.winner} wins!`);
        }
    }

    getCurrentTurn(board) {
        const marks = board.flat();
        const xCount = marks.filter((mark) => mark === "X").length;
        const oCount = marks.filter((mark) => mark === "O").length;

        return xCount > oCount ? "O" : "X";
    }

    updateTurnText(board = this.boardStatus) {
        const currentTurn = board ? this.getCurrentTurn(board) : "X";
        const role = getPlayerRole();
        const isPlayerTurn = role === currentTurn;

        this.turnText.textContent = isPlayerTurn
            ? "Your turn to move"
            : `${currentTurn}'s turn to move`;

        this.gameTiles.forEach((gameTile) => {
            gameTile.container.disabled = !isPlayerTurn;
        });
    }
}
