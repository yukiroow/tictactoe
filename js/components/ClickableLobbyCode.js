import { showToast } from "../util/toastUtil.js";
import { getLobbyCode } from "../service/storageService.js";

export class ClickableLobbyCode {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.container = document.createElement("div");
        this.label = document.createElement("h2");
        this.codeDisplay = document.createElement("button");
    }

    setAttributes() {
        this.label.textContent = "Lobby Code";
        this.codeDisplay.textContent = getLobbyCode();
        this.codeDisplay.type = "button";
        this.codeDisplay.setAttribute("aria-label", "Copy lobby code");

        this.container.classList.add("lobby-code-container");
        this.label.classList.add("lobby-code-label");
        this.codeDisplay.classList.add("lobby-code-display");
    }

    appendElements() {
        this.container.append(this.label, this.codeDisplay);
    }

    setEvents() {
        this.codeDisplay.addEventListener("click", async () => {
            const code = this.getCode();
            let copied = false;

            try {
                await navigator.clipboard.writeText(code);
                copied = true;
            } catch {
                const textArea = document.createElement("textarea");
                textArea.value = code;
                document.body.append(textArea);
                textArea.select();
                copied = document.execCommand("copy");
                textArea.remove();
            }

            if (copied) {
                showToast("Lobby code copied to clipboard");
            }
        });
    }

    getCode() {
        return this.codeDisplay.textContent.trim();
    }
}
