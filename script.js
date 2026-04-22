// массив товаров
const products = [
    {
        id: 1,
        name: "Зип-худи F1 33",
        price: 6999,
        img: "img/cart/F133.png"
    },
    {
        id: 2,
        name: "Зип-худи F1 16",
        price: 6999,
        img: "img/cart/F116.png"
    },
    {
        id: 3,
        name: "Зип-худи F1 04",
        price: 6999,
        img: "img/cart/F104.png"
    },
    {
        id: 4,
        name: "Зип-худи F1 63",
        price: 6999,
        img: "img/cart/F163.png"
    },
    {
        id: 5,
        name: "Кепка F1 33",
        price: 2999,
        img: "img/cart/CF133.png"
    },
    {
        id: 6,
        name: "Кепка F1 16",
        price: 2999,
        img: "img/cart/CF116.png"
    },
    {
        id: 7,
        name: "Кепка F1 04",
        price: 2999,
        img: "img/cart/CF104.png"
    },
    {
        id: 8,
        name: "Кепка F1 63",
        price: 2999,
        img: "img/cart/CF163.png"
    },
    {
        id: 9,
        name: "Лонгслив Glitch",
        price: 3999,
        img: "img/cart/G1.png"
    },
    {
        id: 10,
        name: "Лонгслив Glitch",
        price: 3999,
        img: "img/cart/G2.png"
    },
    {
        id: 11,
        name: "Зип-худи Glitch",
        price: 6999,
        img: "img/cart/G3.png"
    },
    {
        id: 12,
        name: "Зип-худи Glitch",
        price: 6999,
        img: "img/cart/G4.png"
    },
    {
        id: 13,
        name: "Майка Glitch",
        price: 1999,
        img: "img/cart/G5.png"
    },
    {
        id: 14,
        name: "Майка Glitch",
        price: 1999,
        img: "img/cart/G6.png"
    },
    {
        id: 15,
        name: "Футболка Glitch",
        price: 3999,
        img: "img/cart/G7.png"
    },
    {
        id: 16,
        name: "Футболка Glitch",
        price: 3999,
        img: "img/cart/G8.png"
    },
    {
        id: 17,
        name: "Рюкзак BNE",
        price: 9999,
        img: "img/cart/B1.png"
    },
    {
        id: 18,
        name: "Рюкзак BNE",
        price: 9999,
        img: "img/cart/B2.png"
    },
    {
        id: 19,
        name: "Сумка BNE",
        price: 6499,
        img: "img/cart/B3.png"
    },
    {
        id: 20,
        name: "Сумка BNE",
        price: 6499,
        img: "img/cart/B4.png"
    },
    {
        id: 21,
        name: "Паспорт BNE",
        price: 2499,
        img: "img/cart/B5.png"
    },
    {
        id: 22,
        name: "Паспорт BNE",
        price: 2499,
        img: "img/cart/B6.png"
    },
    {
        id: 23,
        name: "Кошелек BNE",
        price: 2999,
        img: "img/cart/B7.png"
    },
    {
        id: 24,
        name: "Кошелек BNE",
        price: 2999,
        img: "img/cart/B8.png"
    },
    {
        id: 25,
        name: "Рубашка Basic",
        price: 2499,
        img: "img/cart/C1.png"
    },
    {
        id: 26,
        name: "Рубашка Basic",
        price: 2499,
        img: "img/cart/C2.png"
    },
    {
        id: 27,
        name: "Рубаха D Basic",
        price: 2999,
        img: "img/cart/C3.png"
    },
    {
        id: 28,
        name: "Рубаха D Basic",
        price: 2999,
        img: "img/cart/C4.png"
    },
    {
        id: 29,
        name: "Поло Basic",
        price: 2499,
        img: "img/cart/C5.png"
    },
    {
        id: 30,
        name: "Поло Basic",
        price: 2499,
        img: "img/cart/C6.png"
    },
    {
        id: 31,
        name: "Брюки Basic",
        price: 4999,
        img: "img/cart/C7.png"
    },
    {
        id: 32,
        name: "Брюки Basic",
        price: 4999,
        img: "img/cart/C8.png"
    },
]
const neededIds = [9, 1, 2, 15];
const carti = document.querySelector('.carts');

function createCard(product) {
  const card = document.createElement('div');
  card.className = 'card';

  card.innerHTML = `
    <div class="card-image">
      <img class="imageC"src="${product.img}"alt="">
      <button class="fav-btn"><img src="img/icons/heart.png"alt="favorite"></button>
    </div>

    <div class="card-content">
    <p class="card-price">${product.price} <span class="ruble">₽</span></p>
      <h3 class="card-title">${product.name}</h3>
      

      <button class="cart-btn">В корзину</button>
    </div>
  `;

  carti.appendChild(card);
};
neededIds.forEach(function(id) {
  const product = products.find(function(p) {
    return p.id === id;
  });

  if (product) {
    createCard(product);
  }
});




// слайдер
var track = document.querySelector('.slider-track');
var slides = document.querySelectorAll('.slide');
var slider = document.querySelector('.slider');
    
var index = 1;
var autoplayInterval;
var isAnimating = false;
var autoplayDelay = 3000;

// клоны 
var firstSlide = slides[0].cloneNode(true);
var lastSlide = slides[slides.length - 1].cloneNode(true);

track.appendChild(firstSlide);
track.insertBefore(lastSlide, track.firstChild);

var allSlides = document.querySelectorAll('.slide');

// ширина
function getSlideWidth() {
  return allSlides[0].offsetWidth;
}

// активный слайд
function setActiveSlide() {
  for (var i = 0; i < allSlides.length; i++) {
    allSlides[i].classList.remove('active');
  }
  allSlides[index].classList.add('active');
}

// движение
function moveTo(newIndex) {
  if (isAnimating) return;
  isAnimating = true;

  index = newIndex;

  var slideWidth = getSlideWidth();
  var gap = parseFloat(getComputedStyle(track).gap) || 0;
  var sliderWidth = slider.offsetWidth;

  var offset = Math.round(
    sliderWidth / 2
    - slideWidth / 2
    - index * slideWidth
    - index * gap
  );

  track.style.transition = 'transform 0.8s cubic-bezier(0.22,1,0.36,1)';
  track.style.transform = 'translateX(' + offset + 'px)';

  setActiveSlide();

  // loop
  setTimeout(function () {
    var total = allSlides.length;

    if (index === total - 1) {
      index = 1;
    }

    if (index === 0) {
      index = total - 2;
    }

    var newOffset = Math.round(
      sliderWidth / 2
      - slideWidth / 2
      - index * slideWidth
      - index * gap
    );

    track.style.transition = 'none';
    track.style.transform = 'translateX(' + newOffset + 'px)';

    setActiveSlide();

    isAnimating = false;
  }, 800);
}

// вперёд / назад
function next() {
  moveTo(index + 1);
}

function prev() {
  moveTo(index - 1);
}

// --- автоплей ---
function startAutoplay() {
  clearInterval(autoplayInterval);
  autoplayInterval = setInterval(next, autoplayDelay);
}

function stopAutoplay() {
  clearInterval(autoplayInterval);
}

// 👇 правильный перезапуск
function restartAutoplay() {
  stopAutoplay();

  setTimeout(function () {
    startAutoplay();
  }, autoplayDelay);
}

// hover
slider.addEventListener('mouseenter', stopAutoplay);
slider.addEventListener('mouseleave', startAutoplay);

// свайп
var startX = 0;

slider.addEventListener('touchstart', function (e) {
  startX = e.touches[0].clientX;
});

slider.addEventListener('touchend', function (e) {
  var endX = e.changedTouches[0].clientX;

  if (startX - endX > 50) next();
  if (endX - startX > 50) prev();

  restartAutoplay();
});

// клавиатура
document.addEventListener('keydown', function (e) {
  if (e.key === 'ArrowRight') {
    next();
    restartAutoplay();
  }

  if (e.key === 'ArrowLeft') {
    prev();
    restartAutoplay();
  }
});

// resize
window.addEventListener('resize', function () {
  moveTo(index);
});

// старт
moveTo(index);
startAutoplay();