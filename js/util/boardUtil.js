export const parseRawBoard = (boardString) => {
    const moves = boardString.split(":").slice(0, -1);

    const moveBoard = [moves.slice(0, 3), moves.slice(3, 6), moves.slice(6, 9)];

    return moveBoard;
};

export const getGameResult = (board) => {
    const winningLine = getWinningLine(board);

    if (winningLine) {
        return {
            winner: winningLine.winner,
            winningLine: winningLine.line,
            isDraw: false,
        };
    }

    if (isDraw(board)) {
        return { winner: null, winningLine: [], isDraw: true };
    }

    return null;
};

const getWinningLine = (board) => {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    const marks = board.flat();

    for (const line of lines) {
        const [first, second, third] = line;

        if (
            marks[first] &&
            marks[first] === marks[second] &&
            marks[first] === marks[third]
        ) {
            return { winner: marks[first], line };
        }
    }

    return null;
};

const isDraw = (board) => {
    return board.flat().every((mark) => mark !== "") && !getWinningLine(board);
};
