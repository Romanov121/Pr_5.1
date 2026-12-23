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
const modal = document.querySelector('.modal-cart');
const close = document.querySelector('.close');
const modalBody = document.querySelector('.modal-body');
const modalPrice = document.querySelector('.modal-pricetag');
const buttonClearCart = document.querySelector('.clear-cart');
const inputPhone = document.querySelector('.input-phone');
const buttonOrder = document.querySelector('.button-order');
const inputAddress = document.querySelector('.input-address');
const RED_COLOR = '#ff0000';
const cart = [];

const firebaseConfig = {
  apiKey: "AIzaSyAjGAj5yXD-Eho9eeFOdsqhVvS1KdMFOtQ",
  authDomain: "pr5-8-8e987.firebaseapp.com",
  databaseURL: "https://pr5-8-8e987-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "pr5-8-8e987",
  storageBucket: "pr5-8-8e987.firebasestorage.app",
  messagingSenderId: "177896649960",
  appId: "1:177896649960:web:713790b06a511b9be0055d"
};

firebase.initializeApp(firebaseConfig);
const database = firebase.database();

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
                <button class="button button-primary button-add-cart" id="${id}">
                    <span class="button-card-text">У кошик</span>
                    <span class="button-cart-svg"></span>
                </button>
                <strong class="card-price-bold card-price">${price} ₴</strong>
            </div>
        </div>
    `;

    cardsMenu.insertAdjacentElement('beforeend', card);
}

function toggleModal() {
    modal.classList.toggle('is-open');
}

function addToCart(event) {
    const target = event.target;
    const buttonAddToCart = target.closest('.button-add-cart');

    if (buttonAddToCart) {
        const card = target.closest('.card');
        const title = card.querySelector('.card-title-reg').textContent;
        const cost = card.querySelector('.card-price').textContent;
        const id = buttonAddToCart.id;

        const food = cart.find(function (item) {
            return item.id === id;
        });

        if (food) {
            food.count += 1;
        } else {
            cart.push({
                id,
                title,
                cost,
                count: 1
            });
        }
    }
}

function renderCart() {
    modalBody.textContent = '';

    cart.forEach(function ({ id, title, cost, count }) {
        const itemCart = `
            <div class="food-row">
                <span class="food-name">${title}</span>
                <strong class="food-price">${cost}</strong>
                <div class="food-counter">
                    <button class="counter-button counter-minus" data-id="${id}">-</button>
                    <span class="counter">${count}</span>
                    <button class="counter-button counter-plus" data-id="${id}">+</button>
                </div>
            </div>
        `;

        modalBody.insertAdjacentHTML('beforeend', itemCart);
    });

    const totalPrice = cart.reduce(function (result, item) {
        return result + (parseFloat(item.cost) * item.count);
    }, 0);

    modalPrice.textContent = `${totalPrice} ₴`;
}

function changeCount(event) {
    const target = event.target;

    if (target.classList.contains('counter-button')) {
        const food = cart.find(function (item) {
            return item.id === target.dataset.id;
        });

        if (target.classList.contains('counter-minus')) {
            food.count--;
            if (food.count === 0) {
                cart.splice(cart.indexOf(food), 1);
            }
        }

        if (target.classList.contains('counter-plus')) {
            food.count++;
        }

        renderCart();
    }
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
cardsMenu.addEventListener('click', addToCart);
modalBody.addEventListener('click', changeCount);

buttonCart.addEventListener('click', function () {
    renderCart();
    toggleModal();
});

close.addEventListener('click', toggleModal);

function placeOrder() {
    const phone = inputPhone.value.trim();

    if (cart.length === 0) {
        alert('Кошик порожній');
        return;
    }

    if (!phone || !/^[0-9+\-\s()]{7,20}$/.test(phone)) {
        inputPhone.classList.add('error');
        inputPhone.focus();
        return;
    }

    const totalPrice = cart.reduce(function (result, item) {
        return result + (parseFloat(item.cost) * item.count);
    }, 0);

    const order = {
        user: login,
        phone,
        address: inputAddress.value.trim(),
        items: cart,
        totalPrice,
        date: new Date().toISOString()
    };

    database.ref('orders').push(order)
        .then(function () {
            alert('Замовлення оформлено');
            cart.length = 0;
            inputPhone.value = '';
            inputPhone.classList.remove('error');
            renderCart();
            toggleModal();
        })
        .catch(function (error) {
            alert('Помилка відправки замовлення: ' + error.message);
        });
}

buttonClearCart.addEventListener('click', function () {
    cart.length = 0;
    renderCart();
});

buttonOrder.addEventListener('click', placeOrder);

inputPhone.addEventListener('input', function () {
    inputPhone.classList.remove('error');
});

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
