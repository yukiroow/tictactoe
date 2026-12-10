import { FinalScoreModal } from "../components/FinalScoreModal.js";
import { HelpModal } from "../components/HelpModal.js";
import { Modal } from "../components/Modal.js";

export const showModal = (
    title,
    message,
    callback,
    toastMessage,
    declineCallback,
) => {
    const modalObj = new Modal(
        title,
        message,
        callback,
        toastMessage,
        declineCallback,
    );
    modalObj.show();
};

export const showHelpModal = () => {
    const modalObj = new HelpModal();
    modalObj.show();
};

export const showFinalScoreModal = (scores) => {
    const modalObj = new FinalScoreModal(scores);
    modalObj.show();
};
