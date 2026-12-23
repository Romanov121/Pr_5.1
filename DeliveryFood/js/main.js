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
const containerPromo = document.querySelector('.container-promo');
const restaurants = document.querySelector('.restaurants');
const menu = document.querySelector('.menu');
const logo = document.querySelector('.logo');
const cardsMenu = document.querySelector('.cards-menu');
const restaurantTitle = menu.querySelector('.restaurant-title');
const restaurantRating = menu.querySelector('.rating');
const restaurantPrice = menu.querySelector('.price');
const restaurantCategory = menu.querySelector('.category');
const inputSearch = document.querySelector('.input-search');
const RED_COLOR = '#ff0000';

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

const getData = async function (url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`Помилка за адресою ${url}, статус помилки ${response.status}`);
    }

    return await response.json();
};

function createCardRestaurant({
    image,
    kitchen,
    name,
    price,
    products,
    stars,
    time_of_delivery: timeOfDelivery
}) {
    const card = `
        <a class="card card-restaurant" data-products="${products}" data-name="${name}" data-stars="${stars}" data-price="${price}" data-kitchen="${kitchen}">
            <img src="${image}" alt="${name}" class="card-image" />
            <div class="card-text">
                <div class="card-heading">
                    <h3 class="card-title">${name}</h3>
                    <span class="card-tag tag">${timeOfDelivery} хв</span>
                </div>
                <div class="card-info">
                    <div class="rating">${stars}</div>
                    <div class="price">від ${price} ₴</div>
                    <div class="category">${kitchen}</div>
                </div>
            </div>
        </a>
    `;

    cardsRestaurants.insertAdjacentHTML('beforeend', card);
}

function createCardGood({ description, id, image, name, price }) {
    const card = document.createElement('div');
    card.className = 'card';
    card.id = id;
    card.innerHTML = `
        <img src="${image}" alt="${name}" class="card-image" />
        <div class="card-text">
            <div class="card-heading">
                <h3 class="card-title card-title-reg">${name}</h3>
            </div>
            <div class="card-info">
                <div class="ingredients">${description}</div>
            </div>
            <div class="card-buttons">
                <button class="button button-primary button-add-cart">
                    <span class="button-card-text">У кошик</span>
                    <span class="button-cart-svg"></span>
                </button>
                <strong class="card-price-bold">${price} ₴</strong>
            </div>
        </div>
    `;

    cardsMenu.insertAdjacentElement('beforeend', card);
}

function openGoods(event) {
    const target = event.target;
    const restaurant = target.closest('.card-restaurant');

    if (!restaurant) {
        return;
    }

    if (login) {
        cardsMenu.textContent = '';
        containerPromo.classList.add('hide');
        restaurants.classList.add('hide');
        menu.classList.remove('hide');

        restaurantTitle.textContent = restaurant.dataset.name;
        restaurantRating.textContent = restaurant.dataset.stars;
        restaurantPrice.textContent = `від ${restaurant.dataset.price} ₴`;
        restaurantCategory.textContent = restaurant.dataset.kitchen;

        getData(`./db/${restaurant.dataset.products}`).then(function (data) {
            data.forEach(createCardGood);
        });
    } else {
        toggleModalAuth();
    }
}

getData('./db/partners.json').then(function (data) {
    data.forEach(createCardRestaurant);
});

cardsRestaurants.addEventListener('click', openGoods);

logo.addEventListener('click', function (event) {
    event.preventDefault();
    containerPromo.classList.remove('hide');
    restaurants.classList.remove('hide');
    menu.classList.add('hide');
});

inputSearch.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        const value = event.target.value.trim();

        if (!value) {
            event.target.style.backgroundColor = RED_COLOR;
            event.target.value = '';
            setTimeout(function () {
                event.target.style.backgroundColor = '';
            }, 1500);
            return;
        }

        getData('./db/partners.json')
            .then(function (data) {
                return data.map(function (partner) {
                    return partner.products;
                });
            })
            .then(function (linksProduct) {
                cardsMenu.textContent = '';

                containerPromo.classList.add('hide');
                restaurants.classList.add('hide');
                menu.classList.remove('hide');

                restaurantTitle.textContent = 'Результат пошуку';
                restaurantRating.textContent = '';
                restaurantPrice.textContent = '';
                restaurantCategory.textContent = 'різна кухня';

                linksProduct.forEach(function (link) {
                    getData(`./db/${link}`).then(function (data) {
                        const resultSearch = data.filter(function (item) {
                            const name = item.name.toLowerCase();
                            return name.includes(value.toLowerCase());
                        });

                        resultSearch.forEach(createCardGood);
                    });
                });
            });
    }
});
