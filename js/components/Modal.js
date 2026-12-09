import { showToast } from "../util/toastUtil.js";

export class Modal {
    constructor(
        title,
        message,
        callback,
        toastMessage = "Lobby has been terminated",
        declineCallback,
    ) {
        this.initializeElements();
        this.setAttributes(title, message);
        this.appendElements();
        this.setEvents(callback, toastMessage, declineCallback);
    }

    initializeElements() {
        this.modalContainer = document.createElement("div");
        this.modal = document.createElement("div");
        this.actions = document.createElement("div");

        this.xButton = document.createElement("button");
        this.title = document.createElement("h2");
        this.description = document.createElement("p");
        this.noButton = document.createElement("button");
        this.yesButton = document.createElement("button");

        this.modalBackground = document.createElement("div");
    }

    setAttributes(title, message) {
        this.xButton.textContent = "X";
        this.title.textContent = title;
        this.description.textContent = message;
        this.noButton.textContent = "No";
        this.yesButton.textContent = "Yes";

        this.modalContainer.classList.add("modal-container");
        this.modal.classList.add("modal");
        this.xButton.classList.add("x-button");
        this.actions.classList.add("actions");
        this.noButton.classList.add("cancel-button");
        this.yesButton.classList.add("confirm-button");

        this.modalBackground.classList.add("modal-background");
    }

    appendElements() {
        this.actions.append(this.noButton, this.yesButton);
        this.modal.append(
            this.xButton,
            this.title,
            this.description,
            this.actions,
        );
        this.modalContainer.append(this.modal);
    }

    setEvents(callback, toastMessage, declineCallback) {
        const close = (event) => {
            event.preventDefault();
            this.modal.classList.add("closing");
            this.modalBackground.classList.add("closing");
        };

        const decline = (event) => {
            declineCallback?.();
            close(event);
        };

        this.xButton.addEventListener("click", decline);
        this.noButton.addEventListener("click", decline);

        this.yesButton.addEventListener("click", (event) => {
            callback?.();

            if (toastMessage) {
                showToast(toastMessage);
            }

            close(event);
        });

        this.modal.addEventListener("animationend", (e) => {
            if (e.animationName === "slideOutBottom") {
                this.modalContainer.remove();
                this.modalBackground.remove();
            }
        });
    }

    show() {
        const bodyRef = document.body;
        bodyRef.prepend(this.modalContainer);
        bodyRef.prepend(this.modalBackground);
    }
}
