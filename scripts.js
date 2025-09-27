function updateSortLinks() {
  const isMobile = window.matchMedia('(max-width: 768px)').matches;
  const sortBy = document.getElementById('sort-by-option');
  const price = document.getElementById('price-option');

  if (sortBy && price) {
    if (isMobile) {
      sortBy.setAttribute('onclick', "window.location.href='filters.html?sort=true';");
      price.setAttribute('onclick', "window.location.href='filters.html?price=true';");
      sortBy.style.cursor = 'pointer';
      price.style.cursor = 'pointer';
    } else {
      sortBy.setAttribute('onclick', '');
      price.setAttribute('onclick', '');
      sortBy.style.cursor = 'default';
      price.style.cursor = 'default';
    }
  }
}

/**
 * @param {Event} event The click event object.
 */
function toggleCartModal(event) {
    const modal = document.getElementById('cart-modal');
    // Stop propagation to prevent the click from immediately triggering the document listener
    event.stopPropagation(); 
    
    // Toggle the 'visible' class
    modal.classList.toggle('visible');
}


function closeCartModal() {
    const modal = document.getElementById('cart-modal');
    modal.classList.remove('visible');
}


document.addEventListener('click', function(event) {
    const modal = document.getElementById('cart-modal');
    const container = document.getElementById('cart-dropdown-container');


    if (modal && modal.classList.contains('visible') && !container.contains(event.target)) {
        closeCartModal();
    }
});



window.addEventListener('load', updateSortLinks);
window.addEventListener('resize', updateSortLinks);