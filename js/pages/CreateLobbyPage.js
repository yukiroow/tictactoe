import { renderPage } from "../util/viewUtil.js";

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
        this.lobbyCodeContainer = document.createElement("div");
        this.lobbyCodeLabel = document.createElement("h2");
        this.lobbyCodeDisplay = document.createElement("div");
        this.lobbyStatusContainer = document.createElement("div");
        this.lobbyDivider = document.createElement("hr");
        this.waitingText = document.createElement("p");
        this.cancelButton = document.createElement("button");
        this.bottomDesign = document.createElement("p");
    }

    setAttributes() {
        this.title.textContent = "Create Lobby";
        this.lobbyCodeLabel.textContent = "Lobby Code";
        this.lobbyCodeDisplay.textContent = "ZJKQML";
        this.waitingText.textContent = "waiting for the other player";
        this.cancelButton.textContent = "Cancel Lobby";
        this.bottomDesign.textContent = "XOxO";

        this.commonContainer.classList.add("game-container");
        this.commonContainer.classList.add("create-lobby-container");
        this.lobbyCodeContainer.classList.add("lobby-code-container");
        this.lobbyCodeDisplay.classList.add("lobby-code-display");
        this.lobbyStatusContainer.classList.add("lobby-status-container");
        this.lobbyDivider.classList.add("lobby-divider");
        this.waitingText.classList.add("waiting-text");
        this.cancelButton.classList.add("cancel-button");
        this.bottomDesign.classList.add("bottom-design");
    }

    appendElements() {
        this.lobbyCodeContainer.append(
            this.lobbyCodeLabel,
            this.lobbyCodeDisplay,
        );
        this.lobbyStatusContainer.append(this.lobbyDivider, this.waitingText);
        this.commonContainer.append(
            this.title,
            this.lobbyCodeContainer,
            this.lobbyStatusContainer,
            this.cancelButton,
            this.bottomDesign,
        );
    }

    setEvents() {
        this.cancelButton.addEventListener("click", () => {
            renderPage("menu");
        });
    }
}
