import { isValidEmail, notify } from "../utils/helpers";

export const subscribeForEmails = (email, toast) => {
    if (!isValidEmail(email)) {
        notify(toast, "Invalid email!", "error")
        return false;
    }
    notify(toast, "Subscribed successfully.", "success")
    return true;
}
