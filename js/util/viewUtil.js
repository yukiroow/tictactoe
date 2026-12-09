export const zoomBackgroundIn = () => {
    const parentContainer = document.getElementById("main-container");
    parentContainer.classList = "";
    parentContainer.classList.add("bg-in-game");
};

export const zoomBackgroundOut = () => {
    const parentContainer = document.getElementById("main-container");
    parentContainer.classList = "";
    parentContainer.classList.add("bg-start");
};
