const swiper = new Swiper('.swiper-default', {
  // Optional parameters
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

const swiperCenter = new Swiper('.swiper-center', {
  loop: true,
  slidesPerView: "auto",
  centeredSlides: true,
  spaceBetween: 30,
});

var swiperThumbs = new Swiper(".swiper-thumbs", {
  spaceBetween: 10,
  slidesPerView: 3,
  freeMode: true,
  watchSlidesProgress: true,
});
var swiperGallery = new Swiper(".swiper-gallery", {
  loop: true,
  spaceBetween: 10,
  thumbs: {
    swiper: swiperThumbs,
  },
});
