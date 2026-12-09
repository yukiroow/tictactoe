export class JoinLobbyField {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.container = document.createElement("div");
        this.label = document.createElement("h2");
        this.inputsContainer = document.createElement("div");
        this.codeInputs = Array.from({ length: 6 }, () =>
            document.createElement("input"),
        );
    }

    setAttributes() {
        this.label.textContent = "Enter lobby code";

        this.container.classList.add("join-lobby-field-container");
        this.label.classList.add("join-lobby-label");
        this.inputsContainer.classList.add("lobby-code-inputs");

        this.codeInputs.forEach((input, index) => {
            input.classList.add("lobby-code-input");
            input.type = "text";
            input.maxLength = 1;
            input.autocomplete = "off";
            input.spellcheck = false;
            input.setAttribute("autocapitalize", "characters");
            input.setAttribute(
                "aria-label",
                `Lobby code character ${index + 1}`,
            );
        });
    }

    appendElements() {
        this.inputsContainer.append(...this.codeInputs);
        this.container.append(this.label, this.inputsContainer);
    }

    setEvents() {
        this.codeInputs.forEach((input, index) => {
            input.addEventListener("input", () => {
                const value = input.value
                    .toUpperCase()
                    .replace(/[^A-Z0-9]/g, "")
                    .slice(-1);

                input.value = value;

                if (value && index < this.codeInputs.length - 1) {
                    this.codeInputs[index + 1].focus();
                }
            });

            input.addEventListener("keydown", (event) => {
                if (event.key === "Backspace" && !input.value && index > 0) {
                    this.codeInputs[index - 1].focus();
                    this.codeInputs[index - 1].value = "";
                }
            });

            input.addEventListener("paste", (event) => {
                event.preventDefault();

                const text = (
                    event.clipboardData?.getData("text") ?? ""
                )
                    .toUpperCase()
                    .replace(/[^A-Z0-9]/g, "");

                let position = index;

                for (const character of text) {
                    if (position >= this.codeInputs.length) {
                        break;
                    }

                    this.codeInputs[position].value = character;
                    position++;
                }

                this.codeInputs[
                    Math.min(position, this.codeInputs.length - 1)
                ].focus();
            });

            input.addEventListener("focus", () => {
                input.select();
            });
        });
    }

    getCode() {
        return this.codeInputs.map((input) => input.value).join("");
    }

    focusFirstInput() {
        this.codeInputs[0]?.focus();
    }
}
