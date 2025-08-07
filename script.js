document.addEventListener('DOMContentLoaded', function () {
    const items = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    let currentIndex = 0;
    const totalItems = items.length;

    function getSafeIndex(index) {
        return (index % totalItems + totalItems) % totalItems;
    }

    function updateCarousel() {
        items.forEach((item, i) => {
            item.classList.remove('active', 'prev', 'next', 'far-prev', 'far-next');

            const prevIndex = getSafeIndex(currentIndex - 1);
            const nextIndex = getSafeIndex(currentIndex + 1);
            const farPrevIndex = getSafeIndex(currentIndex - 2);
            const farNextIndex = getSafeIndex(currentIndex + 2);

            if (i === currentIndex) {
                item.classList.add('active');
            } else if (i === prevIndex) {
                item.classList.add('prev');
            } else if (i === nextIndex) {
                item.classList.add('next');
            } else if (i === farPrevIndex) {
                item.classList.add('far-prev');
            } else if (i === farNextIndex) {
                item.classList.add('far-next');
            }
        });

        dots.forEach((dot, i) => {
            if (i === currentIndex) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    nextBtn.addEventListener('click', () => {
        currentIndex = getSafeIndex(currentIndex + 1);
        updateCarousel();
    });

    prevBtn.addEventListener('click', () => {
        currentIndex = getSafeIndex(currentIndex - 1);
        updateCarousel();
    });

    dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
            currentIndex = parseInt(e.target.dataset.index);
            updateCarousel();
        });
    });
    
    currentIndex = Math.floor(totalItems / 2);
    updateCarousel();
}); 