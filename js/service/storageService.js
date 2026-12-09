export const getLobbyCode = () => {
    return sessionStorage.getItem("lobby-code");
};

export const saveLobbyCodeToStorage = (code) => {
    sessionStorage.setItem("lobby-code", code);
};

export const clearLobbyCode = () => {
    sessionStorage.removeItem("lobby-code");
    sessionStorage.removeItem("player-role");
    sessionStorage.removeItem("lobby-scores");
};

export const saveLobbyScores = (scores) => {
    sessionStorage.setItem("lobby-scores", JSON.stringify(scores));
};

export const getLobbyScores = () => {
    try {
        const scores = JSON.parse(sessionStorage.getItem("lobby-scores"));

        return { X: scores?.X || 0, O: scores?.O || 0 };
    } catch {
        return { X: 0, O: 0 };
    }
};

export const savePlayerRole = (role) => {
    sessionStorage.setItem("player-role", role);
};

export const getPlayerRole = () => {
    return sessionStorage.getItem("player-role");
};

export const checkIfInLobby = () => {
    const lobbyCode = sessionStorage.getItem("lobby-code");
    if (lobbyCode) {
        return true;
    }

    return false;
};
