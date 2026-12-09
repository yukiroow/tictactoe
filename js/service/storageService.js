export const getLobbyCode = () => {
    return localStorage.getItem("lobby-code");
};

export const saveLobbyCodeToStorage = (code) => {
    localStorage.setItem("lobby-code", code);
};

export const clearLobbyCode = () => {
    localStorage.removeItem("lobby-code");
    localStorage.removeItem("player-role");
    localStorage.removeItem("lobby-scores");
};

export const saveLobbyScores = (scores) => {
    localStorage.setItem("lobby-scores", JSON.stringify(scores));
};

export const getLobbyScores = () => {
    try {
        const scores = JSON.parse(localStorage.getItem("lobby-scores"));

        return { X: scores?.X || 0, O: scores?.O || 0 };
    } catch {
        return { X: 0, O: 0 };
    }
};

export const savePlayerRole = (role) => {
    localStorage.setItem("player-role", role);
};

export const getPlayerRole = () => {
    return localStorage.getItem("player-role");
};

export const checkIfInLobby = () => {
    const lobbyCode = localStorage.getItem("lobby-code");
    if (lobbyCode) {
        return true;
    }

    return false;
};
