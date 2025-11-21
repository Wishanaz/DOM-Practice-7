let img = document.querySelector('img');
let heart = document.querySelector('.love');

img.addEventListener('dblclick', function () {
    // Reset to starting position
    heart.style.opacity = 1;
    heart.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)';

    // Float up + rotate
    setTimeout(() => {
        heart.style.transform = 'translate(-50%, -350%) scale(1) rotate(60deg)';
    }, 800); // tiny delay to trigger transition

    // Hide + reset
    setTimeout(() => {
        heart.style.opacity = 0;
        heart.style.transform = 'translate(-50%, -50%) scale(0) rotate(0deg)';
    }, 1000); // ends cleanly after animation
});

