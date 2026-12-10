import {
    checkGameStarted,
    getBoardStatus,
    joinGame,
    quitLobby,
} from "./fetchService.js";
import { getLobbyCode } from "./storageService.js";

export class PollingService {
    constructor() {
        this.lobbyPollingInterval = null;
        this.boardPollingInterval = null;
        this.isCheckingGameStarted = false;
        this.isCheckingBoardStatus = false;
        this.isCheckingPlayAgain = false;
        this.playAgainPollingInterval = null;
        this.checkBoardStatus = async () => {};
    }

    startLobbyPolling(onGameStarted, onLobbyTerminated) {
        if (this.lobbyPollingInterval || !getLobbyCode()) {
            return;
        }

        this.lobbyPollingInterval = setInterval(async () => {
            if (this.isCheckingGameStarted) {
                return;
            }

            this.isCheckingGameStarted = true;

            let gameStarted = false;
            let requestFailed = false;

            try {
                gameStarted = await checkGameStarted(getLobbyCode());
            } catch {
                requestFailed = true;
            }

            this.isCheckingGameStarted = false;

            if (!this.lobbyPollingInterval) {
                return;
            }

            if (requestFailed) {
                this.stopLobbyPolling();
                onLobbyTerminated?.();
                return;
            }

            if (gameStarted) {
                this.stopLobbyPolling();
                onGameStarted?.();
            }
        }, 1000);
    }

    stopLobbyPolling() {
        clearInterval(this.lobbyPollingInterval);
        this.lobbyPollingInterval = null;
    }

    startBoardPolling(onBoardUpdate, onGameNotStarted, onBoardError) {
        if (this.boardPollingInterval || !getLobbyCode()) {
            return;
        }

        const checkBoardStatus = async () => {
            if (this.isCheckingBoardStatus) {
                return;
            }

            this.isCheckingBoardStatus = true;

            let boardStatus = false;
            let requestFailed = false;

            try {
                boardStatus = await getBoardStatus(getLobbyCode());
            } catch {
                requestFailed = true;
            }

            this.isCheckingBoardStatus = false;

            if (!this.boardPollingInterval) {
                return;
            }

            if (requestFailed) {
                this.stopBoardPolling();
                onBoardError?.();

                return;
            }

            if (!boardStatus) {
                onGameNotStarted?.();
                return;
            }

            onBoardUpdate?.(boardStatus);
        };

        this.checkBoardStatus = checkBoardStatus;

        this.boardPollingInterval = setInterval(() => {
            checkBoardStatus();
        }, 1000);
    }

    stopBoardPolling() {
        clearInterval(this.boardPollingInterval);
        this.boardPollingInterval = null;
        this.checkBoardStatus = async () => {};
    }

    startPlayAgainPolling(onPlayAgainJoined, onPlayAgainTerminated) {
        if (this.playAgainPollingInterval || !getLobbyCode()) {
            return;
        }

        this.playAgainPollingInterval = setInterval(async () => {
            if (this.isCheckingPlayAgain) {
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

            if (!this.playAgainPollingInterval) {
                return;
            }

            if (requestFailed) {
                this.stopPlayAgainPolling();
                onPlayAgainTerminated?.();

                return;
            }

            if (started) {
                this.isCheckingPlayAgain = false;
                return;
            }

            let result = false;
            let joinRequestFailed = false;

            try {
                result = await joinGame(getLobbyCode());
            } catch {
                joinRequestFailed = true;
            }

            this.isCheckingPlayAgain = false;

            if (!this.playAgainPollingInterval) {
                return;
            }

            if (joinRequestFailed) {
                this.stopPlayAgainPolling();
                onPlayAgainTerminated?.();

                return;
            }

            if (result === "X") {
                this.stopPlayAgainPolling();
                await quitLobby(getLobbyCode()).catch(() => {});
                onPlayAgainTerminated?.();
                return;
            }

            if (result !== "O") {
                return;
            }

            this.stopPlayAgainPolling();
            onPlayAgainJoined?.();
        }, 1000);
    }

    stopPlayAgainPolling() {
        clearInterval(this.playAgainPollingInterval);
        this.playAgainPollingInterval = null;
    }
}
