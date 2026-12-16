'use strict';

const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const buttonCart = document.querySelector('.button-cart');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const userName = document.querySelector('.user-name');

let login = localStorage.getItem('login');

function toggleModalAuth() {
    modalAuth.classList.toggle('is-open');
    loginInput.classList.remove('error');
    passwordInput.classList.remove('error');

    if (modalAuth.classList.contains('is-open')) {
        disableScroll();
    } else {
        enableScroll();
    }
}

function closeOutside(event) {
    if (event.target === modalAuth) {
        toggleModalAuth();
    }
}

function authorized() {
    userName.textContent = login;
    buttonAuth.style.display = 'none';
    userName.style.display = 'inline';
    buttonOut.style.display = 'flex';
    buttonCart.style.display = 'flex';

    buttonOut.addEventListener('click', logOut);
}

function notAuthorized() {
    buttonAuth.addEventListener('click', toggleModalAuth);
    closeAuth.addEventListener('click', toggleModalAuth);
    logInForm.addEventListener('submit', logIn);
    modalAuth.addEventListener('click', closeOutside);
}

function logIn(event) {
    event.preventDefault();

    const isLoginEmpty = loginInput.value.trim() === '';
    const isPasswordEmpty = passwordInput.value.trim() === '';

    loginInput.classList.toggle('error', isLoginEmpty);
    passwordInput.classList.toggle('error', isPasswordEmpty);

    if (isLoginEmpty || isPasswordEmpty) {
        return;
    }

    login = loginInput.value.trim();
    localStorage.setItem('login', login);

    buttonAuth.removeEventListener('click', toggleModalAuth);
    closeAuth.removeEventListener('click', toggleModalAuth);
    logInForm.removeEventListener('submit', logIn);
    modalAuth.removeEventListener('click', closeOutside);

    toggleModalAuth();
    logInForm.reset();
    authorized();
}

function logOut() {
    login = null;
    localStorage.removeItem('login');

    buttonAuth.style.display = 'flex';
    userName.style.display = 'none';
    buttonOut.style.display = 'none';
    buttonCart.style.display = 'none';
    userName.textContent = '';

    buttonOut.removeEventListener('click', logOut);
    logInForm.reset();
    notAuthorized();
}

loginInput.addEventListener('input', function () {
    loginInput.classList.remove('error');
});

passwordInput.addEventListener('input', function () {
    passwordInput.classList.remove('error');
});

if (login) {
    authorized();
} else {
    notAuthorized();
}
