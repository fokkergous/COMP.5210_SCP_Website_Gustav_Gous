/* Start of Scroll Down Button */

function scrollDown() {
  var distance = Math.round(window.innerHeight * 0.88); /* scroll down 92% of the viewport height */
  window.scrollBy({ top: distance, left: 0, behavior: 'smooth' }); /* Smooth scroll effect */
}

window.addEventListener('scroll', function() { /* Show/hide scroll down button based on scroll position */
  var scrollBtn = document.getElementById('ScrollDownBtn');
  if (!scrollBtn) return;
  if (window.scrollY > 20) { 
    scrollBtn.classList.add('hide');
  } else {
    scrollBtn.classList.remove('hide');
  }
});

/* End of Scroll Down Button */