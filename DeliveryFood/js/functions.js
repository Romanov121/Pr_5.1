'use strict';

function disableScroll() {
    const scrollY = window.scrollY;
    document.body.dataset.scrollY = scrollY;
    document.body.style.top = `-${scrollY}px`;
    document.body.classList.add('disable-scroll');
}

function enableScroll() {
    const scrollY = Number(document.body.dataset.scrollY) || 0;
    document.body.classList.remove('disable-scroll');
    document.body.style.top = '';
    window.scroll(0, scrollY);
}
