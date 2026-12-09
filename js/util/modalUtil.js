import { HelpModal } from "../components/HelpModal.js";
import { Modal } from "../components/Modal.js";

export const showModal = (title, message, callback) => {
    const modalObj = new Modal(title, message, callback);
    modalObj.show();
};

export const showHelpModal = () => {
    const modalObj = new HelpModal();
    modalObj.show();
};
