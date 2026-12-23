// 메인 슬라이드 
document.addEventListener("DOMContentLoaded", function () {
  if (document.querySelector(".mainSwiper")) {
    const swiper = new Swiper(".mainSwiper", {
      // cssMode: true,
      loop: true,

      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },

      speed: 1200,


      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },

      keyboard: true,
    });

    const currentEl = document.querySelector(".current");
    const totalEl = document.querySelector(".total");
    const progressEl = document.querySelector(".progress-fill");

    const total = document.querySelectorAll(
      ".mainSwiper .swiper-slide:not(.swiper-slide-duplicate)"
    ).length;

    function updatePagination() {
      const current = swiper.realIndex + 1;

      currentEl.textContent = String(current).padStart(2, "0");
      totalEl.textContent = String(total).padStart(2, "0");

      progressEl.style.width = `${(current / total) * 100}%`;
    }

    updatePagination();

    swiper.on("slideChange", updatePagination);
  }
});


// 햄버거 메뉴 아이콘 눌렀을 경우, 나오는 창 (오->왼)

document.querySelector('.mobile-menu-toggle').addEventListener('click', function() {
  document.body.classList.add('menu_active');
});

document.querySelector('#mobile-nav #close').addEventListener('click', function() {
  document.body.classList.remove('menu_active');
});

document.querySelector('.menu-overlay').addEventListener('click', function() {
  document.body.classList.remove('menu_active');
});



// Best seller 자동 슬라이드 
const bestSwiper = new Swiper(".bestSwiper", {
  slidesPerView: 4,
  spaceBetween: 40,

  
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  loop: true,
  loopAdditionalSlides: 1,
  centeredSlides: false,

  speed: 600,

  scrollbar: {
    el: ".bestSwiper-wrap .swiper-scrollbar",
    draggable: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1.2,
      spaceBetween: 10,
    },
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
  },
});


// Best sellar 원형 드래그 커서
const bestSection = document.querySelector('.bestSwiper');
const cursor = document.querySelector('.best-cursor');

bestSection.addEventListener('mouseenter', () => {
    cursor.classList.add('active');
});

bestSection.addEventListener('mouseleave', () => {
    cursor.classList.remove('active');
});

bestSection.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});






// New product 자동 슬라이드 
const newSwiper = new Swiper(".newSwiper", {
  slidesPerView: 3,
  spaceBetween: 40,

  autoplay: {
    delay: 2500,
    disableOnInteraction: true,
  },

  pagination: {
          el: '.swiper-pagination',
          type: 'fraction',
  },

  loop: true,
  loopAdditionalSlides: 1,
  centeredSlides: true,

  
  speed: 1000,

  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 40,
    },
  },
});

// 비디오 사이즈 재설정
const video = document.querySelector('.brand-video iframe');

let resizeTimer;
let lastWidth = window.innerWidth;

window.addEventListener('resize', () => {
    if (window.innerWidth === lastWidth) return;

    lastWidth = window.innerWidth;

    clearTimeout(resizeTimer);

    resizeTimer = setTimeout(() => {
        video.src = video.src;
    }, 400);
});