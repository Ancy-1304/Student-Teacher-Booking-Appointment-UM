import { auth, db } from './firebase-config.js';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'https://www.gstatic.com/firebasejs/9.22.0/firebase-auth.js';


const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('register-btn');
const authSection = document.getElementById('auth-section');
const dashboardSection = document.getElementById('dashboard-section');


loginBtn.addEventListener('click', async () => {
const email = prompt('Enter Email');
const password = prompt('Enter Password');
try {
await signInWithEmailAndPassword(auth, email, password);
alert('Login successful');
authSection.style.display = 'none';
dashboardSection.style.display = 'block';
} catch (error) {
alert(error.message);
}
});


registerBtn.addEventListener('click', async () => {
const email = prompt('Enter Email');
const password = prompt('Enter Password');
const role = prompt('Enter Role (student/teacher)');
try {
const userCredential = await createUserWithEmailAndPassword(auth, email, password);
alert('Registration successful');
// Save role in Firestore
await db.collection('users').doc(userCredential.user.uid).set({
email,
role,
uid: userCredential.user.uid
});
} catch (error) {
alert(error.message);
}
});
