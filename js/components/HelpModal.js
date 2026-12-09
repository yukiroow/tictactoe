export class HelpModal {
    constructor() {
        this.initializeElements();
        this.setAttributes();
        this.appendElements();
        this.setEvents();
    }

    initializeElements() {
        this.modalContainer = document.createElement("div");
        this.modal = document.createElement("div");
        this.instructions = document.createElement("div");

        this.xButton = document.createElement("button");
        this.title = document.createElement("h2");

        this.introduction = document.createElement("p");

        this.takeTurns = document.createElement("p");
        this.planMoves = document.createElement("p");
        this.winGame = document.createElement("p");
        this.drawGame = document.createElement("p");

        this.takeTurnsTitle = document.createElement("h3");
        this.planMovesTitle = document.createElement("h3");
        this.winGameTitle = document.createElement("h3");
        this.drawGameTitle = document.createElement("h3");

        this.instructionsList = document.createElement("ul");
        this.takeTurnsItem = document.createElement("li");
        this.planMovesItem = document.createElement("li");
        this.winGameItem = document.createElement("li");
        this.drawGameItem = document.createElement("li");

        this.closingMessage = document.createElement("p");
        this.closeButton = document.createElement("button");

        this.modalBackground = document.createElement("div");
    }

    setAttributes() {
        this.xButton.textContent = "X";
        this.title.textContent = "How to Play";

        this.introduction.textContent =
            "Welcome to Tic-Tac-Toe! Your goal is simple, " +
            "be the first player to get three of your symbols in a row.";

        this.takeTurnsTitle.textContent = "Salitan ha.";
        this.takeTurns.textContent =
            "Place your symbol (X or O) on any empty square of the 3×3 board. " +
            "Players take turns making their moves.";

        this.planMovesTitle.textContent = "Puro lapag ka kase.";
        this.planMoves.textContent =
            "Try to complete your own row of three while keeping an eye on " +
            "your opponent. You can block their moves or work towards your own victory!";

        this.winGameTitle.textContent = "Paldo!";
        this.winGame.textContent =
            "Be the first to get three matching symbols in a horizontal, " +
            "vertical, or diagonal line to win.";

        this.drawGameTitle.textContent = "Wala. kulit kayo ah.";
        this.drawGame.textContent =
            "If all nine squares are filled and neither player has three in a row, " +
            "the game ends in a draw. A new round can then begin!";

        this.closingMessage.textContent =
            "Ready to play? GLHF!";

        this.closeButton.textContent = "Got it!";

        this.modalContainer.classList.add("modal-container");
        this.modal.classList.add("help-modal");
        this.instructions.classList.add("instructions");

        this.xButton.classList.add("x-button");
        this.closeButton.classList.add("confirm-button");

        this.instructionsList.classList.add("instructions-list");

        this.modalBackground.classList.add("modal-background");
    }

    appendElements() {
        this.takeTurnsItem.append(this.takeTurnsTitle, this.takeTurns);

        this.planMovesItem.append(this.planMovesTitle, this.planMoves);

        this.winGameItem.append(this.winGameTitle, this.winGame);

        this.drawGameItem.append(this.drawGameTitle, this.drawGame);

        this.instructionsList.append(
            this.takeTurnsItem,
            this.planMovesItem,
            this.winGameItem,
            this.drawGameItem,
        );

        this.instructions.append(
            this.introduction,
            this.instructionsList,
            this.closingMessage,
        );

        this.modal.append(
            this.xButton,
            this.title,
            this.instructions,
            this.closeButton,
        );

        this.modalContainer.append(this.modal);
    }

    setEvents() {
        const close = (event) => {
            event.preventDefault();

            this.modal.classList.add("closing");
            this.modalBackground.classList.add("closing");
        };

        this.xButton.addEventListener("click", close);
        this.closeButton.addEventListener("click", close);

        this.modal.addEventListener("animationend", (event) => {
            if (event.animationName === "slideOutBottom") {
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
