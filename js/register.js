import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword,
    sendEmailVerification
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const form = document.getElementById("registrationForm");
const status = document.getElementById("status");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const course = document.getElementById("course").value;
    const address = document.getElementById("address").value.trim();

    if (password !== confirmPassword) {
        status.style.color = "red";
        status.textContent = "❌ Passwords do not match.";
        return;
    }

    try {

        status.style.color = "white";
        status.textContent = "Creating account...";

        const userCredential = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), {

            fullname,
            email,
            phone,
            dob,
            course,
            address,
            createdAt: new Date().toISOString()

        });

        await sendEmailVerification(user);

        status.style.color = "lime";
        status.innerHTML =
            "✅ Registration successful! Verification email sent.";

        form.reset();

        setTimeout(() => {

            window.location.href = "login.html";

        }, 2500);

    } catch (error) {

        status.style.color = "red";

        switch (error.code) {

            case "auth/email-already-in-use":
                status.textContent = "❌ Email already registered.";
                break;

            case "auth/invalid-email":
                status.textContent = "❌ Invalid email address.";
                break;

            case "auth/weak-password":
                status.textContent = "❌ Password must be at least 6 characters.";
                break;

            default:
                status.textContent = error.message;

        }

    }

});