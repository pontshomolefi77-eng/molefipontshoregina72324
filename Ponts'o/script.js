// script.js - Unified functionality for Molefi Online Magazine

document.addEventListener('DOMContentLoaded', () => {
    // ==================== LOADER ====================
    window.addEventListener('load', () => {
        const loader = document.querySelector('.loader-wrapper');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        }
    });

    // ==================== MOBILE MENU ====================
    const menuIcon = document.querySelector('.menu-icon');
    const navUl = document.querySelector('.hyper-nav ul');
    if (menuIcon && navUl) {
        menuIcon.addEventListener('click', () => {
            navUl.classList.toggle('show-mobile');
        });
    }

    // ==================== CUSTOM CURSOR ====================
    const cursorGlow = document.querySelector('.cursor-glow');
    const cursorDot = document.querySelector('.cursor-dot');
    if (cursorGlow && cursorDot) {
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
            cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
        });
    }

    // ==================== PARALLAX EFFECT ====================
    const parallaxElements = document.querySelectorAll('[data-speed]');
    if (parallaxElements.length) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            parallaxElements.forEach(el => {
                const speed = parseFloat(el.getAttribute('data-speed')) || 0;
                el.style.transform = `translateY(${scrolled * speed * 0.1}px)`;
            });
        });
    }

    // ==================== HOVER VIDEO (Home page) ====================
    const hoverVideos = document.querySelectorAll('.hover-video');
    hoverVideos.forEach(video => {
        video.addEventListener('mouseenter', () => video.play());
        video.addEventListener('mouseleave', () => video.pause());
    });

    // ==================== MAGNETIC BUTTONS ====================
    const magneticBtns = document.querySelectorAll('.magnetic');
    magneticBtns.forEach(btn => {
        btn.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(0, 0)';
        });
    });

    // ==================== TILT CARDS ====================
    const tiltCards = document.querySelectorAll('.tilt-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ==================== VIDEO GALLERY (multimedia.html) ====================
    const playBtns = document.querySelectorAll('.play-btn');
    playBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const videoUrl = btn.getAttribute('data-video');
            const videoEl = btn.parentElement.querySelector('.hidden-vid');
            if (videoEl && videoUrl) {
                videoEl.src = videoUrl;
                videoEl.style.display = 'block';
                videoEl.play();
                btn.style.display = 'none';
            }
        });
    });

    // ==================== LIGHTBOX GALLERY (multimedia.html) ====================
    const galleryItems = document.querySelectorAll('.gallery-item[data-lightbox]');
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.style.backgroundImage.slice(5, -2).replace(/"/g, '');
            const lightbox = document.createElement('div');
            lightbox.className = 'lightbox';
            lightbox.innerHTML = `
                <div class="lightbox-content">
                    <img src="${imgSrc}" alt="Enlarged view">
                    <span class="close-lightbox">&times;</span>
                </div>
            `;
            document.body.appendChild(lightbox);
            lightbox.addEventListener('click', (e) => {
                if (e.target === lightbox || e.target.classList.contains('close-lightbox')) {
                    lightbox.remove();
                }
            });
        });
    });

    // ==================== LAZY LOAD BACKGROUND IMAGES ====================
    const lazyBackgrounds = document.querySelectorAll('[data-bg]');
    if ('IntersectionObserver' in window) {
        const bgObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const bgUrl = el.getAttribute('data-bg');
                    if (bgUrl) {
                        el.style.backgroundImage = `url(${bgUrl})`;
                        bgObserver.unobserve(el);
                    }
                }
            });
        });
        lazyBackgrounds.forEach(el => bgObserver.observe(el));
    } else {
        // Fallback: load all
        lazyBackgrounds.forEach(el => {
            const bgUrl = el.getAttribute('data-bg');
            if (bgUrl) el.style.backgroundImage = `url(${bgUrl})`;
        });
    }

    // ==================== DARK/LIGHT MODE TOGGLE ====================
    const themeToggle = document.querySelector('.theme-toggle');
    if (themeToggle) {
        const currentTheme = localStorage.getItem('theme') || 'dark';
        if (currentTheme === 'light') {
            document.body.classList.add('light-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            localStorage.setItem('theme', isLight ? 'light' : 'dark');
            themeToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        });
    }

    // ==================== SCROLL TO TOP BUTTON ====================
    const scrollBtn = document.getElementById('scrollTopBtn');
    if (scrollBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollBtn.classList.add('show');
            } else {
                scrollBtn.classList.remove('show');
            }
        });
        scrollBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==================== SEARCH AND FILTER (home.html) ====================
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const articles = document.querySelectorAll('.article-grid .card, .ent-grid .card');
    if (searchInput && filterBtns.length) {
        function filterArticles() {
            const searchTerm = searchInput.value.toLowerCase();
            const activeCat = document.querySelector('.filter-btn.active')?.dataset.cat || 'all';
            articles.forEach(article => {
                const title = article.querySelector('h4')?.innerText.toLowerCase() || '';
                const desc = article.querySelector('p')?.innerText.toLowerCase() || '';
                const category = article.dataset.category || '';
                const matchesSearch = title.includes(searchTerm) || desc.includes(searchTerm);
                const matchesCat = activeCat === 'all' || category === activeCat;
                if (matchesSearch && matchesCat) {
                    article.style.display = '';
                } else {
                    article.style.display = 'none';
                }
            });
        }
        searchInput.addEventListener('input', filterArticles);
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                filterArticles();
            });
        });
    }

    // ==================== SHARE BUTTON (feature.html) ====================
    const shareBtn = document.querySelector('.share-btn');
    if (shareBtn && navigator.share) {
        shareBtn.addEventListener('click', () => {
            navigator.share({
                title: document.title,
                text: document.querySelector('meta[name="description"]')?.content || 'Check this out!',
                url: window.location.href
            }).catch(console.error);
        });
    }
});

// ==================== SERVICE WORKER REGISTRATION ====================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('Service Worker registered', reg))
            .catch(err => console.log('Service Worker registration failed', err));
    });
}