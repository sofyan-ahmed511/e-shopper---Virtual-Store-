//Swiper JS Home

var homeSwiper = new Swiper(".home-swiper", {
    spaceBetween: 30,
    loop: 'true',

    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });

// Scroll Header

function scrollHeader(){
    const header = document.getElementById('header');
    if(this.scrollY >= 50) header.classList.add('scroll-header'); else header.classList.remove('scroll-header');
}
window.addEventListener('scroll', scrollHeader);

//Swiper JS New
var newSwiper = new Swiper(".new-swiper", {
  spaceBetween: 16,
  centeredSlides: true,
  slidesPerView: 1,
  loop: 'true',
  breakpoints: {
    576: {
      slidesPerView: 2,
    },
    776: {
      slidesPerView: 3,
    },
  }
});

// Show Cart 

const cart = document.getElementById('cart');
const cartShop = document.getElementById('cart-shop');
const cartClose = document.getElementById('cart-close');

if(cartShop){ cartShop.addEventListener("click", () => { cart.classList.add('show-cart'); }) }
if(cartClose){ cartClose.addEventListener("click", () => { cart.classList.remove('show-cart'); }) }

// Show Login

const login = document.getElementById('login');
const loginButton = document.getElementById('login-button');
const loginClose = document.getElementById('login-close');

if(loginButton){ loginButton.addEventListener("click", () => { login.classList.add('show-login'); } )}
if(loginClose){ loginClose.addEventListener("click", () => { login.classList.remove('show-login'); } )}

// Show Scroll up 

function scrollUp(){
  const scrollUp = document.getElementById('scroll-up');
  if(this.scrollY >= 350) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener("scroll", scrollUp);

// Show Menu

const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

if(navToggle) { navToggle.addEventListener("click", () => { navMenu.classList.add('show-menu'); } )}
if(navClose) { navClose.addEventListener("click", () => { navMenu.classList.remove('show-menu'); } )}
// Cart Functionality
const cartContainer = document.querySelector('.cart-container');
const cartPrices = document.querySelector('.cart-prices');

function updateCartTotal() {
    const cartCards = cartContainer.querySelectorAll('.cart-card');
    let totalItems = 0;
    let totalPrice = 0;

    cartCards.forEach(card => {
        const quantity = parseInt(card.querySelector('.cart-amount-number').textContent);
        const basePrice = parseFloat(card.querySelector('.cart-price').getAttribute('data-base-price'));
        const currentPrice = basePrice * quantity;
        card.querySelector('.cart-price').textContent = `$${currentPrice.toFixed(2)}`;
        totalItems += quantity;
        totalPrice += currentPrice;
    });

    cartPrices.querySelector('.cart-prices-item').textContent = `${totalItems} items`;
    cartPrices.querySelector('.cart-prices-total').textContent = `$${totalPrice.toFixed(2)}`;
}

cartContainer.addEventListener('click', (e) => {
    const amountBox = e.target.closest('.cart-amount-box');
    if (amountBox) {
        const amountNumber = amountBox.parentElement.querySelector('.cart-amount-number');
        let quantity = parseInt(amountNumber.textContent);

        if (amountBox.querySelector('.bx-plus')) {
            amountNumber.textContent = quantity + 1;
            updateCartTotal();
        }

        if (amountBox.querySelector('.bx-minus')) {
            if (quantity > 1) {
                amountNumber.textContent = quantity - 1;
                updateCartTotal();
            }
        }
    }

    if (e.target.classList.contains('bx-trash-alt')) {
        e.target.closest('.cart-card').remove();
        updateCartTotal();
    }
});

// Initialize base prices and update cart total
document.querySelectorAll('.cart-card').forEach(card => {
    const priceElement = card.querySelector('.cart-price');
    if (!priceElement.getAttribute('data-base-price')) {
        const price = parseFloat(priceElement.textContent.replace('$', ''));
        priceElement.setAttribute('data-base-price', price);
    }
});
updateCartTotal();