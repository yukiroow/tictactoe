export class Spinner {
    constructor(message = "Creating lobby...") {
        this.initializeElements();
        this.setAttributes(message);
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.container = document.createElement("div");
        this.background = document.createElement("div");
        this.spinner = document.createElement("div");
        this.ring = document.createElement("div");
        this.message = document.createElement("p");
    }

    setAttributes(message) {
        this.message.textContent = message;
        this.ring.setAttribute("aria-hidden", "true");

        this.container.setAttribute("role", "status");
        this.container.setAttribute("aria-label", message);
        this.container.classList.add("spinner-container");
        this.background.classList.add("spinner-background");
        this.spinner.classList.add("spinner");
        this.ring.classList.add("spinner-ring");
        this.message.classList.add("spinner-message");
    }

    appendElements() {
        this.spinner.append(this.ring, this.message);
        this.container.append(this.spinner);
    }

    setEvents() {}

    show() {
        document.body.append(this.background, this.container);
    }

    hide() {
        this.background.remove();
        this.container.remove();
    }
}
