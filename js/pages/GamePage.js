import { renderPage } from "../util/viewUtil.js";
import { showModal } from "../util/modalUtil.js";
import { showToast } from "../util/toastUtil.js";
import { getBoardStatus, quitLobby } from "../service/api.js";
import {
    clearLobbyCode,
    getLobbyCode,
    getPlayerRole,
} from "../service/storageService.js";
import { Scoreboard } from "../components/Scoreboard.js";
import { GameTile } from "../components/GameTile.js";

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

        this.startBoardPolling();
    }

    startBoardPolling() {
        if (this.boardPollingInterval || !getLobbyCode()) {
            return;
        }

        this.boardPollingInterval = setInterval(async () => {
            if (
                this.isCheckingBoardStatus ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            this.isCheckingBoardStatus = true;

            let board = false;

            try {
                board = await getBoardStatus(getLobbyCode());
            } catch {
                board = false;
            }

            this.isCheckingBoardStatus = false;

            if (
                !this.boardPollingInterval ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            if (!board) {
                return;
            }

            this.boardStatus = board;
            this.renderBoard(board);
        }, 1000);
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
    }
}
