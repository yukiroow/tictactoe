export const parseRawBoard = (boardString) => {
    const moves = boardString.split(":").slice(0, -1);

    const moveBoard = [moves.slice(0, 3), moves.slice(3, 6), moves.slice(6, 9)];

    return moveBoard;
};
