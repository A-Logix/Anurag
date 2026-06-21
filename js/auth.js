import { auth } from "./firebase.js";
import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

onAuthStateChanged(auth, (user) => {

    const loginLink = document.querySelector('a[href="login.html"]');
    const registerLink = document.querySelector('a[href="register.html"]');

    if (user) {

        // Remove Login & Register links
        if (loginLink) loginLink.remove();
        if (registerLink) registerLink.remove();

        const nav = document.querySelector("nav");

        // Welcome message
        const welcome = document.createElement("span");
        welcome.innerHTML = `👋 ${user.email}`;
        welcome.style.margin = "0 15px";
        welcome.style.fontWeight = "bold";

        // Logout link
        const logout = document.createElement("a");
        logout.href = "#";
        logout.textContent = "Logout";

        logout.addEventListener("click", async (e) => {
            e.preventDefault();
            await signOut(auth);
            window.location.href = "login.html";
        });

        nav.appendChild(welcome);
        nav.appendChild(logout);

    }

});