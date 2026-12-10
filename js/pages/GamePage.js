import { renderPage } from "../util/viewUtil.js";
import { showFinalScoreModal, showModal } from "../util/modalUtil.js";
import { showToast } from "../util/toastUtil.js";
import {
    createGame,
    getBoardStatus,
    makeMove,
    quitLobby,
} from "../service/api.js";
import { GameManager } from "../service/GameManager.js";
import {
    clearLobbyCode,
    getLobbyCode,
    getLobbyScores,
    getPlayerRole,
    saveLobbyScores,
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
        this.playAgainAccepted = false;
        this.isWaitingForOpponent = false;
        this.gameNotStartedPolls = 0;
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
                        const scores = getLobbyScores();

                        this.gameManager.stopBoardPolling();
                        clearLobbyCode();
                        renderPage("menu");
                        this.showFinalScore(scores);
                    },
                    "You have left the lobby",
                );
                return;
            }

            showModal(
                "Leave Game",
                "You will need to create a new Lobby",
                async () => {
                    const scores = getLobbyScores();

                    this.gameManager.stopPlayAgainPolling();
                    this.gameManager.stopBoardPolling();
                    await quitLobby(getLobbyCode()).catch(() => {});
                    clearLobbyCode();
                    renderPage("menu");
                    this.showFinalScore(scores);
                },
            );
        });

        this.updateTurnText();
        this.startBoardPolling();
    }

    startBoardPolling() {
        this.gameManager.startBoardPolling(
            (board) => {
                this.gameNotStartedPolls = 0;
                this.boardStatus = board;
                this.renderBoard(board);
            },
            () => {
                this.handleGameNotStarted();
            },
            () => {
                this.handleConnectionLost();
            },
        );
    }

    handleLobbyEnded(message = "Lobby has been terminated") {
        const scores = getLobbyScores();

        this.gameManager.stopPlayAgainPolling();
        this.gameManager.stopLobbyPolling();
        this.gameManager.stopBoardPolling();
        document.querySelector(".modal-container")?.remove();
        document.querySelector(".modal-background")?.remove();
        clearLobbyCode();
        showToast(message);
        renderPage("menu");
        this.showFinalScore(scores);
    }

    handleConnectionLost() {
        this.handleLobbyEnded("Connection to server lost");
    }

    showFinalScore(scores) {
        if (!this.playAgainAccepted && !this.isWaitingForOpponent) {
            showFinalScoreModal(scores);
        }
    }

    async handlePlayAgainDeclined() {
        const scores = getLobbyScores();

        this.gameManager.stopPlayAgainPolling();
        this.gameManager.stopBoardPolling();
        await quitLobby(getLobbyCode()).catch(() => {});
        clearLobbyCode();
        showToast("Lobby has been terminated");
        renderPage("menu");
        this.showFinalScore(scores);
    }

    handleGameNotStarted() {
        if (!this.roundEnded) {
            this.handleLobbyEnded();
            return;
        }

        if (getPlayerRole() === "O" && this.playAgainAccepted) {
            return;
        }

        if (getPlayerRole() === "X") {
            this.handleLobbyEnded();
            return;
        }

        this.gameNotStartedPolls++;

        if (this.gameNotStartedPolls >= 15) {
            this.handleLobbyEnded();
        }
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

        const resultText = result.isDraw
            ? "It's a draw!"
            : `${result.winner} wins!`;

        this.turnText.textContent = resultText;

        if (!alreadyEnded) {
            if (!result.isDraw) {
                const scores = getLobbyScores();

                scores[result.winner] += 1;
                saveLobbyScores(scores);
                this.scoreboard.updateScores();
            }

            showToast(resultText);
            this.showPlayAgainModal(result);
        }
    }

    showPlayAgainModal(result) {
        const role = getPlayerRole();
        const resultText = result.isDraw
            ? "It's a draw!"
            : `${result.winner} wins!`;

        if (role === "X") {
            showModal(
                "Play Again",
                `${resultText} Do you want to play again?`,
                async () => {
                    this.gameManager.stopBoardPolling();

                    const code = getLobbyCode();
                    const scores = getLobbyScores();

                    let existingBoard = true;

                    try {
                        existingBoard = await getBoardStatus(code);
                    } catch {
                        existingBoard = true;
                    }

                    if (!existingBoard) {
                        clearLobbyCode();
                        showToast("Lobby has been terminated");
                        renderPage("menu");
                        this.showFinalScore(scores);
                        return;
                    }

                    await quitLobby(code).catch(() => {});

                    let recreated = false;

                    try {
                        recreated = await createGame(code);
                    } catch {
                        recreated = false;
                    }

                    if (!recreated) {
                        clearLobbyCode();
                        showToast("Failed to create lobby, please try again");
                        renderPage("menu");
                        this.showFinalScore(scores);
                        return;
                    }

                    this.turnText.textContent =
                        "waiting for the other player";
                    this.isWaitingForOpponent = true;
                    this.gameManager.startLobbyPolling(
                        () => {
                            this.boardStatus = null;
                            this.roundEnded = false;
                            this.playAgainAccepted = false;
                            this.isWaitingForOpponent = false;
                            this.gameNotStartedPolls = 0;
                            this.renderBoard(
                                Array.from({ length: 3 }, () =>
                                    Array(3).fill(""),
                                ),
                            );
                            this.startBoardPolling();
                        },
                        () => {
                            this.handleConnectionLost();
                        },
                    );
                },
                "",
                () => {
                    this.handlePlayAgainDeclined();
                },
            );
        } else if (role === "O") {
            showModal(
                "Play Again",
                `${resultText} Do you want to play again?`,
                () => {
                    this.playAgainAccepted = true;
                    this.gameManager.stopBoardPolling();
                    this.turnText.textContent =
                        "waiting for the other player";
                    this.gameManager.startPlayAgainPolling(
                        () => {
                            this.gameManager.stopBoardPolling();
                            renderPage("game");
                        },
                        () => {
                            this.handleLobbyEnded();
                        },
                    );
                },
                "",
                () => {
                    this.handlePlayAgainDeclined();
                },
            );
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
