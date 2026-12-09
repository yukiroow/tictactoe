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
}
