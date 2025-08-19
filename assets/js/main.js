 var swiper = new Swiper(".mySwiper", {
      slidesPerView: 3,      // tampil 3 slide
      spaceBetween: 15,      // jarak antar slide
      grabCursor: true,      // bisa drag dengan cursor
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      breakpoints: {
        320: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
      }
    });