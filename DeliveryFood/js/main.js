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
const cardsRestaurants = document.querySelector('.cards-restaurants');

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

const restaurants = [
    { image: 'img/pizza-plus/preview.jpg', name: 'Піца плюс', time: '50 хвилин', rating: '4.5', price: 'від 200 ₴', category: 'Піца' },
    { image: 'img/tanuki/preview.jpg', name: 'Танукі', time: '60 хвилин', rating: '4.5', price: 'від 1 200 ₴', category: 'Суші, роли' },
    { image: 'img/food-band/preview.jpg', name: 'FoodBand', time: '40 хвилин', rating: '4.5', price: 'від 150 ₴', category: 'Піца' },
    { image: 'img/palki-skalki/preview.jpg', name: 'Ikigai', time: '55 хвилин', rating: '4.5', price: 'від 250 ₴', category: 'Піца' },
    { image: 'img/gusi-lebedi/preview.jpg', name: 'Пузата хата', time: '75 хвилин', rating: '4.5', price: 'від 300 ₴', category: 'Українські страви' },
    { image: 'img/pizza-burger/preview.jpg', name: 'PizzaBurger', time: '45 хвилин', rating: '4.5', price: 'від 700 ₴', category: 'Піца' }
];

function createCardRestaurant({ image, name, time, rating, price, category }) {
    const card = `
        <a href="restaurant.html" class="card card-restaurant">
            <img src="${image}" alt="${name}" class="card-image" />
            <div class="card-text">
                <div class="card-heading">
                    <h3 class="card-title">${name}</h3>
                    <span class="card-tag tag">${time}</span>
                </div>
                <div class="card-info">
                    <div class="rating">${rating}</div>
                    <div class="price">${price}</div>
                    <div class="category">${category}</div>
                </div>
            </div>
        </a>
    `;

    cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

function openRestaurant(event) {
    const card = event.target.closest('.card-restaurant');

    if (!card) {
        return;
    }

    if (!login) {
        event.preventDefault();
        toggleModalAuth();
    }
}

restaurants.forEach(createCardRestaurant);

cardsRestaurants.addEventListener('click', openRestaurant);
