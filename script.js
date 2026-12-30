/* ============================================
   CARROUSEL 3D COVERFLOW - JS (12 photos locales)
   ============================================ */
(function () {
    'use strict';

    const slidesData = [
        { image: 'images/thiant32.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant22.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant23.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant16.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant36.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant37.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant42.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant35.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant34.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant44.jpeg', title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant18.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant28.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant33.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant39.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant40.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant43.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant46.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant45.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant47.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant48.jpeg',   title: 'Thiante Annuelle - Soxna Yii', desc: 'Une famille spirituelle soudée autour de valeurs communes.' },
        { image: 'images/thiant01.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant04.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant06.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant07.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant08.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant09.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant010.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant012.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant013.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant014.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant015.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant016.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant023.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant025.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant027.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant030.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant033.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant034.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant035.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant040.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant044.jpeg',  title: 'Thiante Annuelle - Soxna Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' }
    ];

    const track = document.getElementById('carousel3D');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    const dotsContainer = document.getElementById('carouselDots');
    const captionBox = document.getElementById('carouselCaption');
    const captionTitle = captionBox.querySelector('.caption-title');
    const captionDesc = captionBox.querySelector('.caption-desc');

    const total = slidesData.length;
    let currentIndex = 0;
    let autoplayTimer = null;
    let slides = [];

    // 🎨 Création des slides
    const buildSlides = () => {
        slidesData.forEach((data, i) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide-3d';
            slide.dataset.index = i;

            const img = document.createElement('img');
            img.src = data.image;
            img.alt = data.title;
            img.loading = 'lazy';

            slide.appendChild(img);
            track.appendChild(slide);
            slides.push(slide);

            slide.addEventListener('click', () => {
                if (i !== currentIndex) goTo(i);
            });
        });
    };

    // 🔘 Création des points
    const buildDots = () => {
        slidesData.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', `Aller à l'image ${i + 1}`);
            dot.addEventListener('click', () => goTo(i));
            dotsContainer.appendChild(dot);
        });
    };

    // 📐 Offset circulaire (chemin le plus court)
    const getOffset = (i, current) => {
        let diff = i - current;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        return diff;
    };

    // 🎯 Positionnement Coverflow 3D
    const layoutSlides = () => {
        if (!slides.length) return;

        const cardWidth = slides[0].offsetWidth || 360;
        const spacing = cardWidth * 0.55;
        // Nombre de cartes visibles de chaque côté (adapté au total)
        const visibleRange = Math.min(3, Math.floor(total / 2));

        slides.forEach((slide, i) => {
            const offset = getOffset(i, currentIndex);
            const absOffset = Math.abs(offset);

            if (absOffset > visibleRange) {
                // Cartes hors plage → cachées en profondeur
                slide.style.transform = `
                    translateX(${offset * spacing * 0.35}px)
                    translateZ(-900px)
                    rotateY(${offset > 0 ? -45 : 45}deg)
                `;
                slide.style.opacity = '0';
                slide.style.pointerEvents = 'none';
                slide.style.zIndex = 1;
                slide.classList.remove('active');
                return;
            }

            const translateX = offset * spacing;
            const translateZ = -absOffset * 160;
            const rotateY = offset * -28;
            const scale = 1 - absOffset * 0.08;
            const opacity = absOffset === 0 ? 1 : Math.max(0.4, 1 - absOffset * 0.2);
            const zIndex = 100 - absOffset * 10;

            slide.style.transform = `
                translateX(${translateX}px)
                translateZ(${translateZ}px)
                rotateY(${rotateY}deg)
                scale(${scale})
            `;
            slide.style.opacity = opacity;
            slide.style.pointerEvents = 'auto';
            slide.style.zIndex = zIndex;
            slide.classList.toggle('active', absOffset === 0);
        });
    };

    // 🎯 Légende + points
    const updateUI = () => {
        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });

        captionBox.classList.add('changing');
        setTimeout(() => {
            captionTitle.textContent = slidesData[currentIndex].title;
            captionDesc.textContent = slidesData[currentIndex].desc;
            captionBox.classList.remove('changing');
        }, 200);
    };

    // ➡️ Navigation
    const goTo = (index) => {
        currentIndex = (index + total) % total;
        layoutSlides();
        updateUI();
        resetAutoplay();
    };

    const next = () => goTo(currentIndex + 1);
    const prev = () => goTo(currentIndex - 1);

    // ⏯️ Autoplay
    const startAutoplay = () => {
        autoplayTimer = setInterval(next, 4000);
    };

    const resetAutoplay = () => {
        clearInterval(autoplayTimer);
        startAutoplay();
    };

    // 🎧 Événements
    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    const wrapper = document.querySelector('.carousel-3d-wrapper');
    wrapper.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
    wrapper.addEventListener('mouseleave', startAutoplay);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
    });

    // 👆 Swipe tactile
    let touchStartX = 0;
    wrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    wrapper.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? next() : prev();
        }
    }, { passive: true });

    // 🔄 Resize (debounce)
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(layoutSlides, 150);
    });

    // 🚀 Init
    const init = () => {
        buildSlides();
        buildDots();
        requestAnimationFrame(() => {
            layoutSlides();
            updateUI();
            startAutoplay();
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();


/* ============================================
   CARROUSEL 3D COVERFLOW - GARÇONS
   ============================================ */
(function () {
    'use strict';

    // 👇 Remplacez par vos images de garçons
    const slidesData = [
        { image: 'images/thiant2.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant3.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant11.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant1.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant8.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant14.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant15.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant19.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant20.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant21.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant24.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant25.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant26.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant27.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant29.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant30.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant31.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant02.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant03.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant05.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant017.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant018.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant019.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant020.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant021.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant022.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant026.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant028.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant029.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant036.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant037.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant038.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant039.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant042.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' },
        { image: 'images/thiant043.jpeg',  title: 'Thiante Annuelle - Goor Yalla Yii', desc: 'Une fraternité soudée autour de la foi et du respect.' }
    ];

    const track = document.getElementById('carouselGarcons');
    const prevBtn = document.getElementById('garconsPrev');
    const nextBtn = document.getElementById('garconsNext');
    const dotsContainer = document.getElementById('garconsDots');
    const captionBox = document.getElementById('garconsCaption');
    const captionTitle = captionBox.querySelector('.caption-title');
    const captionDesc = captionBox.querySelector('.caption-desc');

    const total = slidesData.length;
    let currentIndex = 0;
    let autoplayTimer = null;
    let slides = [];

    const buildSlides = () => {
        slidesData.forEach((data, i) => {
            const slide = document.createElement('div');
            slide.className = 'carousel-slide-3d';
            slide.dataset.index = i;

            const img = document.createElement('img');
            img.src = data.image;
            img.alt = data.title;
            img.loading = 'lazy';

            slide.appendChild(img);
            track.appendChild(slide);
            slides.push(slide);

            slide.addEventListener('click', () => {
                if (i !== currentIndex) goTo(i);
            });
        });
    };

    const buildDots = () => {
        slidesData.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', `Aller à l'image ${i + 1}`);
            dot.addEventListener('click', () => goTo(i));
            dotsContainer.appendChild(dot);
        });
    };

    const getOffset = (i, current) => {
        let diff = i - current;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        return diff;
    };

    const layoutSlides = () => {
        if (!slides.length) return;

        const cardWidth = slides[0].offsetWidth || 360;
        const spacing = cardWidth * 0.55;
        const visibleRange = Math.min(3, Math.floor(total / 2));

        slides.forEach((slide, i) => {
            const offset = getOffset(i, currentIndex);
            const absOffset = Math.abs(offset);

            if (absOffset > visibleRange) {
                slide.style.transform = `
                    translateX(${offset * spacing * 0.35}px)
                    translateZ(-900px)
                    rotateY(${offset > 0 ? -45 : 45}deg)
                `;
                slide.style.opacity = '0';
                slide.style.pointerEvents = 'none';
                slide.style.zIndex = 1;
                slide.classList.remove('active');
                return;
            }

            const translateX = offset * spacing;
            const translateZ = -absOffset * 160;
            const rotateY = offset * -28;
            const scale = 1 - absOffset * 0.08;
            const opacity = absOffset === 0 ? 1 : Math.max(0.4, 1 - absOffset * 0.2);
            const zIndex = 100 - absOffset * 10;

            slide.style.transform = `
                translateX(${translateX}px)
                translateZ(${translateZ}px)
                rotateY(${rotateY}deg)
                scale(${scale})
            `;
            slide.style.opacity = opacity;
            slide.style.pointerEvents = 'auto';
            slide.style.zIndex = zIndex;
            slide.classList.toggle('active', absOffset === 0);
        });
    };

    const updateUI = () => {
        dotsContainer.querySelectorAll('.carousel-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });

        captionBox.classList.add('changing');
        setTimeout(() => {
            captionTitle.textContent = slidesData[currentIndex].title;
            captionDesc.textContent = slidesData[currentIndex].desc;
            captionBox.classList.remove('changing');
        }, 200);
    };

    const goTo = (index) => {
        currentIndex = (index + total) % total;
        layoutSlides();
        updateUI();
        resetAutoplay();
    };

    const next = () => goTo(currentIndex + 1);
    const prev = () => goTo(currentIndex - 1);

    const startAutoplay = () => {
        autoplayTimer = setInterval(next, 4000);
    };

    const resetAutoplay = () => {
        clearInterval(autoplayTimer);
        startAutoplay();
    };

    prevBtn.addEventListener('click', prev);
    nextBtn.addEventListener('click', next);

    const wrapper = track.closest('.carousel-3d-wrapper');
    wrapper.addEventListener('mouseenter', () => clearInterval(autoplayTimer));
    wrapper.addEventListener('mouseleave', startAutoplay);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
    });

    let touchStartX = 0;
    wrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    wrapper.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
            diff > 0 ? next() : prev();
        }
    }, { passive: true });

    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(layoutSlides, 150);
    });

    const init = () => {
        buildSlides();
        buildDots();
        requestAnimationFrame(() => {
            layoutSlides();
            updateUI();
            startAutoplay();
        });
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();


/* ============================================
   COMPTEURS ANIMÉS - HERO
   ============================================ */
(function () {
    'use strict';

    const counters = document.querySelectorAll('.stat-number[data-count]');
    if (!counters.length) return;

    // Animation fluide avec easeOutExpo
    const animateCounter = (el) => {
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 2000; // 2 secondes
        const startTime = performance.now();

        const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

        const update = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = easeOutExpo(progress);
            const value = Math.round(eased * target);

            el.textContent = value + suffix;

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                el.textContent = target + suffix;
            }
        };

        requestAnimationFrame(update);
    };

    // Déclenche l'animation quand le compteur entre dans le viewport
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
})();



//Theme toggle (dark/light mode)

(function () {
    'use strict';
    const root = document.documentElement;
    const toggle = document.getElementById('themeToggle');
    if (!toggle) return;

    const STORAGE_KEY = 'd3s-theme';

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        localStorage.setItem(STORAGE_KEY, theme);
        toggle.setAttribute('title', theme === 'dark' ? 'Mode clair' : 'Mode sombre');
        toggle.setAttribute('aria-label', theme === 'dark' ? 'Activer le mode clair' : 'Activer le mode sombre');
    };

    const current = root.getAttribute('data-theme') || 'light';
    applyTheme(current);

    toggle.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next);
    });

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(STORAGE_KEY)) applyTheme(e.matches ? 'dark' : 'light');
    });
})();


