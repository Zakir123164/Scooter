// ---------------------------- aos animation part-------------------------
AOS.init();

// ----------------------------- counter plug in part -----------------
$('.counter').counterUp({
    delay: 10,
    time: 1000
});

// ---------------------------- color slider  ------------------- 

 $('.slider-for').slick({
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: true,
  asNavFor: '.slider-nav'
});
$('.slider-nav').slick({
  slidesToShow: 4,
  asNavFor: '.slider-for',
  centerMode: true,
  focusOnSelect: true
});

// ----------------------------Testimonial slider  ----------------------------
$('.testimonial-slider').slick({
  infinite: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  prevArrow:'<i class="fa-solid myArr prr fa-arrow-left"></i>',
  nextArrow: '<i class="fa-solid myArr nrr fa-arrow-right"></i>'

});

		