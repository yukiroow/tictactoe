import { renderPage } from "../util/viewUtil.js";
import { showModal } from "../util/modalUtil.js";
import { checkGameStarted, quitLobby } from "../service/api.js";
import {
    clearLobbyCode,
    getLobbyCode,
} from "../service/storageService.js";
import { ClickableLobbyCode } from "../components/ClickableLobbyCode.js";

export class CreateLobbyPage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.commonContainer = document.getElementById("common-container");
        this.title = document.createElement("h1");
        this.clickableLobbyCode = new ClickableLobbyCode();
        this.lobbyStatusContainer = document.createElement("div");
        this.lobbyDivider = document.createElement("hr");
        this.waitingText = document.createElement("p");
        this.cancelButton = document.createElement("button");
        this.bottomDesign = document.createElement("p");
        this.pollingInterval = null;
        this.isCheckingGameStarted = false;
    }

    setAttributes() {
        this.title.textContent = "Create Lobby";
        this.waitingText.textContent = "waiting for the other player";
        this.cancelButton.textContent = "Cancel Lobby";
        this.bottomDesign.textContent = "XOxO";

        this.commonContainer.classList.add("game-container");
        this.commonContainer.classList.add("create-lobby-container");
        this.lobbyStatusContainer.classList.add("lobby-status-container");
        this.lobbyDivider.classList.add("lobby-divider");
        this.waitingText.classList.add("waiting-text");
        this.cancelButton.classList.add("cancel-button");
        this.bottomDesign.classList.add("bottom-design");
    }

    appendElements() {
        this.lobbyStatusContainer.append(this.lobbyDivider, this.waitingText);
        this.commonContainer.append(
            this.title,
            this.clickableLobbyCode.container,
            this.lobbyStatusContainer,
            this.cancelButton,
            this.bottomDesign,
        );
    }

    setEvents() {
        this.cancelButton.addEventListener("click", () => {
            showModal(
                "Cancel Lobby",
                "You will need to create a new Lobby",
                async () => {
                    this.stopPolling();
                    await quitLobby(getLobbyCode()).catch(() => {});
                    clearLobbyCode();
                    renderPage("menu");
                },
            );
        });

        this.startPolling();
    }

    startPolling() {
        if (this.pollingInterval || !getLobbyCode()) {
            return;
        }

        this.pollingInterval = setInterval(async () => {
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
                !this.pollingInterval ||
                document.querySelector(".modal-container")
            ) {
                return;
            }

            if (started) {
                this.stopPolling();
                renderPage("game");
            }
        }, 1000);
    }

    stopPolling() {
        clearInterval(this.pollingInterval);
        this.pollingInterval = null;
    }
}
