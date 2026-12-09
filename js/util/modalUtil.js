import { HelpModal } from "../components/HelpModal.js";
import { Modal } from "../components/Modal.js";

export const showModal = (title, message, callback, toastMessage) => {
    const modalObj = new Modal(title, message, callback, toastMessage);
    modalObj.show();
};

export const showHelpModal = () => {
    const modalObj = new HelpModal();
    modalObj.show();
};
