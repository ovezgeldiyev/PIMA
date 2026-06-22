$(function () {
  $(".hero__slider").slick({
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    dots: true,
    speed: 800,
    autoplay: true,
    autoplaySpeed: 6000,
    fade: true,
  });
});
$(function () {
  $(".appeals__inner-slider").slick({
    infinite: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    dots: false,
    speed: 800,
    responsive: [
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 650,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  });
});
$(function () {
  $(".event__inner-slider").slick({
    infinite: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    focusOnSelect: true,
    arrows: false,
    variableWidth: true,
    speed: 800,
    responsive: [
      {
        breakpoint: 930,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          variableWidth: false,
        },
      },
    ],
  });
});
$(function () {
  $(".marquee__slider").slick({
    dots: false,
    infinite: true,
    centerMode: false,
    arrows: false,
    autoplay: true,
    speed: 3000,
    autoplaySpeed: 0,
    pauseOnFocus: false,
    pauseOnHover: false,
    variableWidth: true,
    cssEase: "linear",
  });
});
