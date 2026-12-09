export class Toast {
    constructor(message) {
        this.initializeElements();
        this.setAttributes(message);
        this.appendElements();
    }

    initializeElements() {
        this.container = document.createElement("div");
        this.message = document.createElement("p");
        this.icon = document.createElement("div");
    }

    setAttributes(message) {
        this.message.textContent = message;
        this.icon.classList.add("notification-icon");
        this.container.classList.add("toast-container");
    }

    appendElements() {
        this.container.append(this.icon, this.message);
    }

    show() {
        const bodyRef = document.body;

        bodyRef.append(this.container);

        setTimeout(() => {
            this.container.classList.add("is-exiting");
        }, 4500);

        setTimeout(() => {
            this.container.remove();
        }, 5000);
    }
}
