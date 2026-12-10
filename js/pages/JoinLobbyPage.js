import { JoinLobbyField } from "../components/JoinLobbyField.js";
import { renderPage } from "../util/viewUtil.js";
import { joinGame } from "../service/fetchService.js";
import { showToast } from "../util/toastUtil.js";

export class JoinLobbyPage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
        this.joinLobbyField.focusFirstInput();
    }

    initializeElements() {
        this.commonContainer = document.getElementById("common-container");
        this.title = document.createElement("h1");
        this.joinLobbyField = new JoinLobbyField();
        this.joinButton = document.createElement("button");
        this.returnToMenuButton = document.createElement("button");
        this.bottomDesign = document.createElement("p");
    }

    setAttributes() {
        this.title.textContent = "Join Lobby";
        this.joinButton.textContent = "Join Lobby";
        this.returnToMenuButton.textContent = "Return to Main Menu";
        this.bottomDesign.textContent = "XOxO";

        this.commonContainer.classList.add("game-container", "title-height");
        this.commonContainer.classList.add("join-lobby-container");
        this.joinButton.classList.add("confirm-button");
        this.returnToMenuButton.classList.add("cancel-button");
        this.bottomDesign.classList.add("bottom-design");
    }

    appendElements() {
        this.commonContainer.append(
            this.title,
            this.joinLobbyField.container,
            this.joinButton,
            this.returnToMenuButton,
            this.bottomDesign,
        );
    }

    setEvents() {
        this.joinButton.addEventListener("click", async () => {
            this.joinButton.disabled = true;

            let result = false;

            try {
                result = await joinGame(this.joinLobbyField.getCode());
            } catch {
                result = false;
            }

            if (result !== "O" && result !== "SPECTATOR") {
                this.joinButton.disabled = false;
                showToast("Invalid lobby code");
                return;
            }

            if (result === "SPECTATOR") {
                showToast("Lobby is full, joining as spectator");
            }

            renderPage("game");
        });
        this.returnToMenuButton.addEventListener("click", () => {
            renderPage("menu");
        });
    }
}
