const swiperCenter = new Swiper('.swiper-center', {
  loop: true,
  slidesPerView: 'auto',
  centeredSlides: true,
  spaceBetween: 40,
  autoplay: {
    delay: 2500,            // waktu tunggu tiap slide
    disableOnInteraction: false, // tetap berjalan meski disentuh
  },
});

var swiperThumbs = new Swiper(".swiper-thumbs", {
  spaceBetween: 10,
  slidesPerView: 4,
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





