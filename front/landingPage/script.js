// Configuration Swiper 
const swiper = new Swiper(".swiper", {
  loop: true,
  loopAdditionalSlides: 2,
  speed: 700,
  spaceBetween: 30,
  grabCursor: true,
  centeredSlides: true,
  slideToClickedSlide: true,

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    dynamicBullets: true,
  },

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  breakpoints: {
    0: {
      slidesPerView: 1,
      centeredSlides: true,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      centeredSlides: true,
      spaceBetween: 25,
    },
    1024: {
      slidesPerView: 3,
      centeredSlides: true,
      spaceBetween: 30,
    },
  },
});

// Bouton Découvrir
const discoverBtn = document.getElementById("discover-btn");

discoverBtn.addEventListener("click", () => {
  console.log("Découvrir cliqué !");
});

// Logo GreenRoots
const logoBtn = document.getElementById("logo-btn");

logoBtn.addEventListener("click", () => {
  console.log("GreenRoots cliqué !");
});


