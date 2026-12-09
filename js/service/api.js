import { parseRawBoard } from "../util/boardUtil.js";
import { generateLobbyCode } from "../util/codeUtil.js";

const API_URL = "http://localhost:8080/TicTacToeServer/tictactoeserver";

export const createGame = async () => {
    let code = generateLobbyCode();

    const response = await fetch(`${API_URL}/createGame?key=${code}`);
    const created = await response.text();

    if (created === "X") {
        return true;
    }

    return false;
};

export const joinGame = async (code) => {
    if (checkGameStarted) {
        return false;
    }

    const response = await fetch(`${API_URL}/createGame?key=${code}`);
    const joined = await response.text();

    if (joined === "Y") {
        return true;
    }

    return false;
};

export const checkGameStarted = async (code) => {
    const response = await fetch(`${API_URL}/check?key=${code}`);
    const started = await response.json();

    if (started) {
        return true;
    }

    return false;
};

export const getBoardStatus = async (code) => {
    const response = await fetch(`${API_URL}/board?key=${code}`);
    const rawBoard = await response.text();

    if (rawBoard === "[GAME NOT YET STARTED]") {
        return false;
    }

    const moves = parseRawBoard(rawBoard);

    return moves;
};

export const makeMove = async (code, tile, yPosition, xPosition) => {
    const response = await fetch(
        `${API_URL}/move?key=${code}&tile=${tile}&y=${yPosition}&x=${xPosition}`,
    );
    const moveMade = await response.text();

    if (moveMade === "[TAKEN]") {
        return false;
    }

    return true;
};

export const quitLobby = async (code) => {
    const response = await fetch(`${API_URL}/reset?key=${code}`);
    const exited = await response.text();

    if (exited === "[NO GAME TO RESET]") {
        return false;
    }

    return true;
};
