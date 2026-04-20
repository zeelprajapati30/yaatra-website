// js/auth.js
function handleRegister(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('regFullName')?.value;
    const email = document.getElementById('regEmail')?.value;
    const phone = document.getElementById('regPhone')?.value;
    const password = document.getElementById('regPassword')?.value;
    const confirmPassword = document.getElementById('regConfirmPassword')?.value;
    
    if (!fullName || !email || !phone || !password) {
        showMessage('registerMessage', 'Please fill all fields', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showMessage('registerMessage', 'Passwords do not match', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('yaatraUsers') || '[]');
    if (users.find(u => u.email === email)) {
        showMessage('registerMessage', 'Email already registered. Please login.', 'error');
        return;
    }
    
    const newUser = {
        id: Date.now(),
        fullName,
        email,
        phone,
        password: btoa(password)
    };
    
    users.push(newUser);
    localStorage.setItem('yaatraUsers', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify({ fullName, email }));
    
    showMessage('registerMessage', 'Registration successful! Redirecting to login...', 'success');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;
    
    if (!email || !password) {
        showMessage('loginMessage', 'Please enter email and password', 'error');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('yaatraUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === btoa(password));
    
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify({ fullName: user.fullName, email: user.email }));
        showMessage('loginMessage', 'Login successful! Redirecting...', 'success');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showMessage('loginMessage', 'Invalid email or password', 'error');
    }
}

function showMessage(elementId, message, type) {
    const msgDiv = document.getElementById(elementId);
    if (msgDiv) {
        msgDiv.innerHTML = message;
        msgDiv.className = `auth-message ${type === 'success' ? 'success-message' : 'error-message'}`;
        setTimeout(() => {
            msgDiv.innerHTML = '';
            msgDiv.className = 'auth-message';
        }, 4000);
    }
}

function initAuth() {
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
}

document.addEventListener('DOMContentLoaded', initAuth);