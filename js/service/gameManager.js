import { checkGameStarted, getBoardStatus } from "./api.js";
import { getLobbyCode } from "./storageService.js";

export class GameManager {
    constructor() {
        this.lobbyPollingInterval = null;
        this.boardPollingInterval = null;
        this.isCheckingGameStarted = false;
        this.isCheckingBoardStatus = false;
        this.onGameStarted = null;
        this.onBoardUpdate = null;
        this.onLobbyEnded = null;
    }

    startLobbyPolling(onGameStarted) {
        if (this.lobbyPollingInterval || !getLobbyCode()) {
            return;
        }

        this.onGameStarted = onGameStarted;

        this.lobbyPollingInterval = setInterval(async () => {
            if (
                this.isCheckingGameStarted ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            this.isCheckingGameStarted = true;

            let started = false;

            try {
                started = await checkGameStarted(getLobbyCode());
            } catch {
                started = false;
            }

            this.isCheckingGameStarted = false;

            if (
                !this.lobbyPollingInterval ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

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
        this.onGameStarted = null;
    }

    startBoardPolling(onBoardUpdate, onLobbyEnded) {
        if (this.boardPollingInterval || !getLobbyCode()) {
            return;
        }

        this.onBoardUpdate = onBoardUpdate;
        this.onLobbyEnded = onLobbyEnded;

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
                const onLobbyEnded = this.onLobbyEnded;

                this.stopBoardPolling();
                onLobbyEnded?.();
            }

            return;
        }

        this.onBoardUpdate?.(board);
    }

    stopBoardPolling() {
        clearInterval(this.boardPollingInterval);
        this.boardPollingInterval = null;
        this.onBoardUpdate = null;
        this.onLobbyEnded = null;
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
