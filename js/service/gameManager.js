import {
    checkGameStarted,
    getBoardStatus,
    joinGame,
    quitLobby,
} from "./api.js";
import { getLobbyCode } from "./storageService.js";

const MAX_CONSECUTIVE_REQUEST_FAILURES = 3;

export class GameManager {
    constructor() {
        this.lobbyPollingInterval = null;
        this.boardPollingInterval = null;
        this.isCheckingGameStarted = false;
        this.isCheckingBoardStatus = false;
        this.isCheckingPlayAgain = false;
        this.playAgainPollingInterval = null;
        this.consecutiveFalseChecks = 0;
        this.consecutiveLobbyRequestFailures = 0;
        this.consecutiveBoardRequestFailures = 0;
        this.consecutivePlayAgainRequestFailures = 0;
        this.onGameStarted = null;
        this.onLobbyTerminated = null;
        this.onBoardUpdate = null;
        this.onGameNotStarted = null;
        this.onBoardError = null;
        this.onPlayAgainJoined = null;
        this.onPlayAgainTerminated = null;
    }

    startLobbyPolling(onGameStarted, onLobbyTerminated) {
        if (this.lobbyPollingInterval || !getLobbyCode()) {
            return;
        }

        this.onGameStarted = onGameStarted;
        this.onLobbyTerminated = onLobbyTerminated;
        this.consecutiveLobbyRequestFailures = 0;

        this.lobbyPollingInterval = setInterval(async () => {
            if (
                this.isCheckingGameStarted ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            this.isCheckingGameStarted = true;

            let started = false;
            let requestFailed = false;

            try {
                started = await checkGameStarted(getLobbyCode());
            } catch {
                requestFailed = true;
            }

            this.isCheckingGameStarted = false;

            if (
                !this.lobbyPollingInterval ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            if (requestFailed) {
                this.consecutiveLobbyRequestFailures++;

                if (
                    this.consecutiveLobbyRequestFailures >=
                    MAX_CONSECUTIVE_REQUEST_FAILURES
                ) {
                    const onLobbyTerminated = this.onLobbyTerminated;

                    this.stopLobbyPolling();
                    onLobbyTerminated?.();
                }

                return;
            }

            this.consecutiveLobbyRequestFailures = 0;

            if (started) {
                const onGameStarted = this.onGameStarted;

                this.stopLobbyPolling();
                onGameStarted?.();
            }
        }, 1000);
    }

    stopLobbyPolling() {
        clearInterval(this.lobbyPollingInterval);
        this.lobbyPollingInterval = null;
        this.consecutiveLobbyRequestFailures = 0;
        this.onGameStarted = null;
        this.onLobbyTerminated = null;
    }

    startBoardPolling(onBoardUpdate, onGameNotStarted, onBoardError) {
        if (this.boardPollingInterval || !getLobbyCode()) {
            return;
        }

        this.onBoardUpdate = onBoardUpdate;
        this.onGameNotStarted = onGameNotStarted;
        this.onBoardError = onBoardError;
        this.consecutiveBoardRequestFailures = 0;

        this.boardPollingInterval = setInterval(() => {
            this.checkBoardStatus();
        }, 1000);
    }

    isModalBlockingBoardPolling() {
        const modalContainer = document.querySelector(".modal-container");

        if (!modalContainer) {
            return false;
        }

        return modalContainer.querySelector("h2")?.textContent !== "Play Again";
    }

    async checkBoardStatus() {
        if (this.isCheckingBoardStatus || this.isModalBlockingBoardPolling()) {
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
            this.isModalBlockingBoardPolling()
        ) {
            return;
        }

        if (requestFailed) {
            this.consecutiveBoardRequestFailures++;

            if (
                this.consecutiveBoardRequestFailures >=
                MAX_CONSECUTIVE_REQUEST_FAILURES
            ) {
                const onBoardError = this.onBoardError;

                this.stopBoardPolling();
                onBoardError?.();
            }

            return;
        }

        this.consecutiveBoardRequestFailures = 0;

        if (!board) {
            this.onGameNotStarted?.();
            return;
        }

        this.onBoardUpdate?.(board);
    }

    stopBoardPolling() {
        clearInterval(this.boardPollingInterval);
        this.boardPollingInterval = null;
        this.consecutiveBoardRequestFailures = 0;
        this.onBoardUpdate = null;
        this.onGameNotStarted = null;
        this.onBoardError = null;
    }

    startPlayAgainPolling(onPlayAgainJoined, onPlayAgainTerminated) {
        if (this.playAgainPollingInterval || !getLobbyCode()) {
            return;
        }

        this.onPlayAgainJoined = onPlayAgainJoined;
        this.onPlayAgainTerminated = onPlayAgainTerminated;
        this.consecutiveFalseChecks = 0;
        this.consecutivePlayAgainRequestFailures = 0;

        this.playAgainPollingInterval = setInterval(async () => {
            if (
                this.isCheckingPlayAgain ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            this.isCheckingPlayAgain = true;

            let started = false;
            let requestFailed = false;

            try {
                started = await checkGameStarted(getLobbyCode());
            } catch {
                requestFailed = true;
            }

            this.isCheckingPlayAgain = false;

            if (
                !this.playAgainPollingInterval ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            if (requestFailed) {
                this.consecutivePlayAgainRequestFailures++;

                if (
                    this.consecutivePlayAgainRequestFailures >=
                    MAX_CONSECUTIVE_REQUEST_FAILURES
                ) {
                    const onPlayAgainTerminated = this.onPlayAgainTerminated;

                    this.stopPlayAgainPolling();
                    onPlayAgainTerminated?.();
                }

                return;
            }

            this.consecutivePlayAgainRequestFailures = 0;

            if (started) {
                this.consecutiveFalseChecks = 0;
                this.isCheckingPlayAgain = false;
                return;
            }

            this.consecutiveFalseChecks++;

            if (this.consecutiveFalseChecks < 2) {
                this.isCheckingPlayAgain = false;
                return;
            }

            this.consecutiveFalseChecks = 0;

            let result = false;
            let joinRequestFailed = false;

            try {
                result = await joinGame(getLobbyCode());
            } catch {
                joinRequestFailed = true;
            }

            this.isCheckingPlayAgain = false;

            if (
                !this.playAgainPollingInterval ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            if (joinRequestFailed) {
                this.consecutivePlayAgainRequestFailures++;

                if (
                    this.consecutivePlayAgainRequestFailures >=
                    MAX_CONSECUTIVE_REQUEST_FAILURES
                ) {
                    const onPlayAgainTerminated = this.onPlayAgainTerminated;

                    this.stopPlayAgainPolling();
                    onPlayAgainTerminated?.();
                }

                return;
            }

            this.consecutivePlayAgainRequestFailures = 0;

            if (result === "X") {
                const onPlayAgainTerminated = this.onPlayAgainTerminated;

                this.stopPlayAgainPolling();
                await quitLobby(getLobbyCode()).catch(() => {});
                onPlayAgainTerminated?.();
                return;
            }

            if (result !== "O") {
                return;
            }

            const onPlayAgainJoined = this.onPlayAgainJoined;

            this.stopPlayAgainPolling();
            onPlayAgainJoined?.();
        }, 1000);
    }

    stopPlayAgainPolling() {
        clearInterval(this.playAgainPollingInterval);
        this.playAgainPollingInterval = null;
        this.consecutiveFalseChecks = 0;
        this.consecutivePlayAgainRequestFailures = 0;
        this.onPlayAgainJoined = null;
        this.onPlayAgainTerminated = null;
    }

    getWinningLine(board) {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];
        const marks = board.flat();

        for (const line of lines) {
            const [first, second, third] = line;

            if (
                marks[first] &&
                marks[first] === marks[second] &&
                marks[first] === marks[third]
            ) {
                return { winner: marks[first], line };
            }
        }

        return null;
    }

    isDraw(board) {
        return (
            board.flat().every((mark) => mark !== "") &&
            !this.getWinningLine(board)
        );
    }

    getGameResult(board) {
        const winningLine = this.getWinningLine(board);

        if (winningLine) {
            return {
                winner: winningLine.winner,
                winningLine: winningLine.line,
                isDraw: false,
            };
        }

        if (this.isDraw(board)) {
            return { winner: null, winningLine: [], isDraw: true };
        }

        return null;
    }
}
