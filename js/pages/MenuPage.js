import { showHelpModal } from "../util/modalUtil.js";
import { renderPage } from "../util/viewUtil.js";
import { createGame } from "../service/api.js";
import { showToast } from "../util/toastUtil.js";
import { Spinner } from "../components/Spinner.js";
export class MenuPage {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.commonContainer = document.getElementById("common-container");
        this.buttonContainer = document.createElement("div");
        this.title = document.createElement("h1");
        this.createLobbyButton = document.createElement("button");
        this.joinLobbyButton = document.createElement("button");
        this.howToPlayButton = document.createElement("button");
        this.bottomDesign = document.createElement("p");
    }

    setAttributes() {
        this.title.textContent = "Main Menu";
        this.createLobbyButton.textContent = "Create Lobby";
        this.joinLobbyButton.textContent = "Join Lobby";
        this.howToPlayButton.textContent = "How to play";
        this.bottomDesign.textContent = "XOxO";

        this.commonContainer.classList.add("game-container", "title-height");
        this.buttonContainer.classList.add("button-container");
        this.howToPlayButton.classList.add("cancel-button");
        this.bottomDesign.classList.add("bottom-design");
    }

    appendElements() {
        this.buttonContainer.append(
            this.createLobbyButton,
            this.joinLobbyButton,
        );
        this.commonContainer.append(
            this.title,
            this.buttonContainer,
            this.howToPlayButton,
            this.bottomDesign,
        );
    }

    setEvents() {
        this.removeEscapeListener = () => {
            document.removeEventListener(
                "keydown",
                this.handleEscapeKeyDown,
            );
        };

        this.handleEscapeKeyDown = (event) => {
            if (
                event.key !== "Escape" ||
                document.querySelector(".modal-container, .spinner-container")
            ) {
                return;
            }

            this.removeEscapeListener();
            renderPage("title");
        };

        document.addEventListener("keydown", this.handleEscapeKeyDown);

        this.createLobbyButton.addEventListener("click", async () => {
            this.createLobbyButton.disabled = true;

            const spinner = new Spinner();

            spinner.show();

            let created = false;

            try {
                created = await createGame();
            } catch {
                created = false;
            }

            spinner.hide();

            if (!created) {
                this.createLobbyButton.disabled = false;
                showToast("Failed to create lobby, please try again");
                return;
            }

            this.removeEscapeListener();
            renderPage("createLobby");
        });
        this.joinLobbyButton.addEventListener("click", () => {
            this.removeEscapeListener();
            renderPage("joinLobby");
        });
        this.howToPlayButton.addEventListener("click", () => {
            showHelpModal();
        });
    }
}
