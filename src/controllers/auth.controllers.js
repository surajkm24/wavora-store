import { CURRENT_USER_KEY, USERS_KEY } from "../constants";
import { isValidEmail, notify, readStorage, writeStorage } from "../utils/helpers";

const getUsers = () => readStorage(USERS_KEY, [])

export const handleLoginValidation = (email, password, toast) => {
    if (!email) {
        notify(toast, "Email is required.", "error")
    }
    else if (!isValidEmail(email)) {
        notify(toast, "Invalid email.", "error")
    }
    else if (!password) {
        notify(toast, "Password is required.", "error")
    }
    else return true;
}

export const loginUser = (email, password, toast, setAuth) => {
    const user = getUsers().find(ele => ele.email === email && ele.password === password);
    if (!user) {
        notify(toast, "Wrong email or password.", "error")
        return;
    }
    notify(toast, "Login successful.", "success")
    writeStorage(CURRENT_USER_KEY, user)
    setAuth({ isAuth: true, user })
}

export const handleSignupValidation = (fName, lName, email, password, toast) => {
    if (!fName || !lName) {
        notify(toast, "Name is required.", "error")
    }
    else if (!email) {
        notify(toast, "Email is required.", "error")
    }
    else if (!isValidEmail(email)) {
        notify(toast, "Invalid email.", "error")
    }
    else if (!password) {
        notify(toast, "Password is required.", "error")
    }
    else if (password.length < 8) {
        notify(toast, "Weak password.", "error", "It must have at least 8 characters.")
    }
    else return true;
}

export const signupUser = (fName, lName, email, password, toast, setAuth) => {
    const users = getUsers();
    if (users.find((ele) => ele.email === email)) {
        notify(toast, "Email is already registered.", "error")
        return;
    }
    const user = { fName, lName, email, password }
    users.push(user);
    writeStorage(USERS_KEY, users)
    writeStorage(CURRENT_USER_KEY, user)
    notify(toast, "Account created.", "success")
    setAuth({ isAuth: true, user })
}

export const checkUser = () => {
    const user = readStorage(CURRENT_USER_KEY, {});
    const found = getUsers().find((ele) => ele.email === user.email && ele.password === user.password);
    if (!found) {
        return { isAuth: false, user: {} }
    }
    return { isAuth: true, user: found }
}

export const logout = (toast, setAuth) => {
    localStorage.removeItem(CURRENT_USER_KEY)
    notify(toast, "Logged out!", "info")
    setAuth({ isAuth: false, user: {} })
}

export const verifyEmail = (email, toast) => {
    if (!getUsers().find((ele) => ele.email === email)) {
        notify(toast, "No account found with this email.", "error")
    }
    else return true;
}

export const changePassword = (email, password, toast) => {
    if (password.length < 8) {
        notify(toast, "Weak password.", "error", "It must have at least 8 characters.")
        return;
    }
    const users = getUsers().map((ele) => ele.email === email ? { ...ele, password } : ele)
    writeStorage(USERS_KEY, users)
    notify(toast, "Password updated!", "success")
    return true;
}

// used on the account page
export const updateProfile = (oldEmail, changes, toast, setAuth) => {
    if (!changes.fName || !changes.lName) {
        notify(toast, "Name is required.", "error")
        return;
    }
    if (!isValidEmail(changes.email)) {
        notify(toast, "Invalid email.", "error")
        return;
    }
    const users = getUsers();
    if (changes.email !== oldEmail && users.find((ele) => ele.email === changes.email)) {
        notify(toast, "That email is already used.", "error")
        return;
    }
    let updated = null;
    const newUsers = users.map((ele) => {
        if (ele.email === oldEmail) {
            updated = { ...ele, ...changes }
            return updated
        }
        return ele
    })
    writeStorage(USERS_KEY, newUsers)
    writeStorage(CURRENT_USER_KEY, updated)
    setAuth({ isAuth: true, user: updated })
    notify(toast, "Profile updated.", "success")
    return true;
}

export const changeOwnPassword = (user, oldPassword, newPassword, toast, setAuth) => {
    if (oldPassword !== user.password) {
        notify(toast, "Current password is wrong.", "error")
        return;
    }
    if (newPassword.length < 8) {
        notify(toast, "Weak password.", "error", "It must have at least 8 characters.")
        return;
    }
    const users = getUsers().map((ele) => ele.email === user.email ? { ...ele, password: newPassword } : ele)
    const updated = { ...user, password: newPassword }
    writeStorage(USERS_KEY, users)
    writeStorage(CURRENT_USER_KEY, updated)
    setAuth({ isAuth: true, user: updated })
    notify(toast, "Password changed.", "success")
    return true;
}
