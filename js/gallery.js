document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.gallery-img').forEach(img => {
    img.addEventListener('click', function(){

      const src = this.src || this.getAttribute('data-bs-img');
      const modalImg = document.getElementById('modalImage');
      if (modalImg) modalImg.src = src;
    });
  });
});