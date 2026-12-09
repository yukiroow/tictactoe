const X_MARK_SVGS = ["x-move-1.svg", "x-move-2.svg", "x-move-3.svg"];
const O_MARK_SVGS = ["o-move-1.svg", "o-move-2.svg", "o-move-3.svg"];

export const getRandomXSVG = () => {
    const fileName =
        X_MARK_SVGS[Math.floor(Math.random() * X_MARK_SVGS.length)];

    return new URL(`../../assets/game/${fileName}`, import.meta.url).href;
};

export const getRandomOSVG = () => {
    const fileName =
        O_MARK_SVGS[Math.floor(Math.random() * O_MARK_SVGS.length)];

    return new URL(`../../assets/game/${fileName}`, import.meta.url).href;
};
