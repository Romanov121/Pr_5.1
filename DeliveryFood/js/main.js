'use strict';

const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const buttonCart = document.querySelector('.button-cart');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const userName = document.querySelector('.user-name');

let login = localStorage.getItem('login');

function toggleModalAuth() {
    modalAuth.classList.toggle('is-open');
    loginInput.classList.remove('error');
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
}

function logIn(event) {
    event.preventDefault();

    if (loginInput.value.trim() === '') {
        loginInput.classList.add('error');
        return;
    }

    login = loginInput.value.trim();
    localStorage.setItem('login', login);

    buttonAuth.removeEventListener('click', toggleModalAuth);
    closeAuth.removeEventListener('click', toggleModalAuth);
    logInForm.removeEventListener('submit', logIn);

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

if (login) {
    authorized();
} else {
    notAuthorized();
}
