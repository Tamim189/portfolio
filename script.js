document.addEventListener("DOMContentLoaded", function () {

  const { animate, stagger } = anime;

  // navbar animation
  animate('ul', {
    translateY: [-60, 0],
    opacity: [0, 1],
    duration: 800,
    ease: 'outBounce'
  });

  // cards fade in
  animate('.card, .card1, .card2', {
    translateY: [40, 0],
    opacity: [0, 1],
    duration: 800,
    delay: stagger(120),
    ease: 'outQuad'
  });

  // hover effect
  document.querySelectorAll('.card, .card1, .card2').forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      animate(card, {
        scale: 1.05,
        duration: 250,
        ease: 'outQuad'
      });
    });
    card.addEventListener('mouseleave', function () {
      animate(card, {
        scale: 1,
        duration: 250,
        ease: 'outQuad'
      });
    });
  });

});