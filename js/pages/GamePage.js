import { renderPage } from "../util/viewUtil.js";
import { showModal } from "../util/modalUtil.js";
import { showToast } from "../util/toastUtil.js";
import { getBoardStatus, makeMove, quitLobby } from "../service/api.js";
import {
    clearLobbyCode,
    getLobbyCode,
    getPlayerRole,
} from "../service/storageService.js";
import { Scoreboard } from "../components/Scoreboard.js";
import { GameTile } from "../components/GameTile.js";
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
        this.gameBoard = document.createElement("div");
        this.gameTiles = Array.from(
            { length: 9 },
            (_, index) => new GameTile(index),
        );
        this.turnText = document.createElement("p");
        this.leaveGameButton = document.createElement("button");
        this.bottomDesign = document.createElement("p");
        this.boardStatus = null;
        this.boardPollingInterval = null;
        this.isCheckingBoardStatus = false;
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

                    await this.checkBoardStatus();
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
                        this.stopBoardPolling();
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
                    this.stopBoardPolling();
                    await quitLobby(getLobbyCode()).catch(() => {});
                    clearLobbyCode();
                    renderPage("menu");
                },
            );
        });

        this.updateTurnText();
        this.startBoardPolling();
    }

    startBoardPolling() {
        if (this.boardPollingInterval || !getLobbyCode()) {
            return;
        }

        this.boardPollingInterval = setInterval(() => {
            this.checkBoardStatus();
        }, 1000);
    }

    async checkBoardStatus() {
        if (
            this.isCheckingBoardStatus ||
            document.querySelector(".modal-container")
        ) {
            return;
        }

        this.isCheckingBoardStatus = true;

        let board = false;
        let requestFailed = false;

        try {
            board = await getBoardStatus(getLobbyCode());
        } catch {
            requestFailed = true;
        }

        this.isCheckingBoardStatus = false;

        if (
            !this.boardPollingInterval ||
            document.querySelector(".modal-container")
        ) {
            return;
        }

        if (!board) {
            if (!requestFailed) {
                this.handleLobbyEnded();
            }

            return;
        }

        this.boardStatus = board;
        this.renderBoard(board);
    }

    handleLobbyEnded() {
        this.stopBoardPolling();
        clearLobbyCode();
        showToast("Lobby has been terminated");
        renderPage("menu");
    }

    stopBoardPolling() {
        clearInterval(this.boardPollingInterval);
        this.boardPollingInterval = null;
    }

    renderBoard(board) {
        board.forEach((row, yPosition) => {
            row.forEach((mark, xPosition) => {
                this.gameTiles[yPosition * 3 + xPosition].setMark(mark);
            });
        });
        this.updateTurnText(board);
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
