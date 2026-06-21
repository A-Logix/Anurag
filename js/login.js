import { auth } from "./firebase.js";

import {
signInWithEmailAndPassword,
GoogleAuthProvider,
signInWithPopup,
sendPasswordResetEmail,
setPersistence,
browserLocalPersistence,
browserSessionPersistence
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const form=document.getElementById("loginForm");

const status=document.getElementById("status");

form.addEventListener("submit",async(e)=>{

e.preventDefault();

const email=document.getElementById("email").value;

const password=document.getElementById("password").value;

const remember=document.getElementById("remember").checked;

try{

await setPersistence(
auth,
remember
?browserLocalPersistence
:browserSessionPersistence
);

await signInWithEmailAndPassword(
auth,
email,
password
);

status.style.color="lime";
status.innerHTML="✅ Login Successful";

setTimeout(()=>{

window.location.href="index.html";

},1500);

}
catch(error){

status.style.color="red";
status.innerHTML=error.message;

}

});

document
.getElementById("googleLogin")
.addEventListener("click",async()=>{

const provider=new GoogleAuthProvider();

try{

await signInWithPopup(auth,provider);

window.location.href="index.html";

}
catch(error){

status.innerHTML=error.message;

}

});

document
.getElementById("forgotPassword")
.addEventListener("click",async(e)=>{

e.preventDefault();

const email=document.getElementById("email").value;

if(!email){

status.innerHTML="Enter your email first.";

return;

}

await sendPasswordResetEmail(auth,email);

status.style.color="cyan";

status.innerHTML="Password reset email sent.";

});