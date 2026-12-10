import { parseRawBoard } from "../util/boardUtil.js";
import { generateLobbyCode } from "../util/codeUtil.js";
import {
    saveLobbyCodeToStorage,
    savePlayerRole,
} from "./storageService.js";

const API_URL = "http://localhost:8080/TicTacToeServer/tictactoeserver";

export const createGame = async (existingCode) => {
    const reusedCode =
        typeof existingCode === "string" && existingCode.trim()
            ? existingCode.trim()
            : null;

    for (let attempt = 0; attempt < 5; attempt++) {
        const code = reusedCode ?? generateLobbyCode();

        const response = await fetch(
            `${API_URL}/createGame?key=${encodeURIComponent(code)}`,
        );
        const created = (await response.text()).trim();

        if (created === "X") {
            saveLobbyCodeToStorage(code);
            savePlayerRole("X");
            return true;
        }

        if (reusedCode && created === "O") {
            saveLobbyCodeToStorage(code);
            savePlayerRole("O");
            return "O";
        }
    }

    return false;
};

export const joinGame = async (rawCode) => {
    const code = typeof rawCode === "string" ? rawCode.trim() : "";

    if (code.length !== 6) {
        return false;
    }

    let alreadyStarted = false;

    try {
        alreadyStarted = await checkGameStarted(code);
    } catch {
        alreadyStarted = false;
    }

    if (alreadyStarted) {
        saveLobbyCodeToStorage(code);
        savePlayerRole("SPECTATOR");
        return "SPECTATOR";
    }

    const response = await fetch(
        `${API_URL}/createGame?key=${encodeURIComponent(code)}`,
    );
    const joined = (await response.text()).trim().toUpperCase();

    if (joined === "O") {
        saveLobbyCodeToStorage(code);
        savePlayerRole("O");
        return "O";
    }

    if (joined === "[GAME ALREADY STARTED]") {
        saveLobbyCodeToStorage(code);
        savePlayerRole("SPECTATOR");
        return "SPECTATOR";
    }

    if (joined === "X") {
        return "X";
    }

    return false;
};

export const checkGameStarted = async (code) => {
    if (!code) {
        return false;
    }

    const response = await fetch(
        `${API_URL}/check?key=${encodeURIComponent(code)}`,
    );

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    return (await response.text()).trim() === "true";
};

export const getBoardStatus = async (code) => {
    const response = await fetch(
        `${API_URL}/board?key=${encodeURIComponent(code)}`,
    );

    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const rawBoard = (await response.text()).trim();

    if (rawBoard === "[GAME NOT YET STARTED]") {
        return false;
    }

    const moves = parseRawBoard(rawBoard);

    return moves;
};

export const makeMove = async (code, tile, yPosition, xPosition) => {
    const response = await fetch(
        `${API_URL}/move?key=${encodeURIComponent(code)}&tile=${encodeURIComponent(tile)}&y=${yPosition}&x=${xPosition}`,
    );
    const moveMade = (await response.text()).trim();

    if (moveMade === "[TAKEN]") {
        return false;
    }

    return true;
};

export const quitLobby = async (code) => {
    if (!code) {
        return false;
    }

    const response = await fetch(
        `${API_URL}/reset?key=${encodeURIComponent(code)}`,
        { keepalive: true },
    );
    const exited = (await response.text()).trim();

    if (exited === "[NO GAME TO RESET]") {
        return false;
    }

    return true;
};
