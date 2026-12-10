import { Toast } from "../components/Toast.js";

export const showToast = (message) => {
    const toastObj = new Toast(message);
    toastObj.show();
};
