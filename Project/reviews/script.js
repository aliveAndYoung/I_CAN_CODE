const hamburger = document.getElementById("hamburger");
const linksContainer = document.getElementById("links-container");

hamburger.addEventListener("click", function () {
    hamburger.classList.toggle("active");
    linksContainer.classList.toggle("active");
});

const slider = document.querySelector('.review-slider');

    // --- AUTO SLIDE FOR RTL (Every 5 seconds) ---
    setInterval(() => {
      // In RTL, scrollLeft is negative in modern browsers, or moves towards negative bounds
      const maxScroll = slider.scrollWidth - slider.clientWidth;
      const currentScroll = Math.abs(slider.scrollLeft);

      if (currentScroll >= maxScroll - 5) {
        slider.scrollLeft = 0; // Reset to start
      } else {
        // Move to the next card in RTL direction
        slider.scrollBy({ left: -slider.clientWidth, behavior: 'smooth' });
      }
    }, 5000);

    // --- MOUSE DRAG / SWIPE LOGIC FOR RTL ---
    let isDown = false, startX, scrollLeft;

    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => isDown = false);
    slider.addEventListener('mouseup', () => isDown = false);

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      // Invert direction adjustment for RTL mouse dragging
      const walk = (x - startX) * 1.5;
      slider.scrollLeft = scrollLeft + walk;
    });
