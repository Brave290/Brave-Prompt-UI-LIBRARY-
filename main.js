// main.js – shared functionality
document.addEventListener('DOMContentLoaded', function () {

    // ===== PRELOADER (reliable version) =====
    var loader = document.getElementById('pageLoader');
    var progressFill = document.getElementById('progressFill');
    var loaderText = document.getElementById('loaderText');

    // If something’s missing, just remove loading lock
    if (!loader || !progressFill || !loaderText) {
        document.body.classList.remove('loading');
    } else {
        var progress = 0;
        var simInterval;

        function updateProgress(percent) {
            percent = Math.min(100, Math.max(0, percent));
            progressFill.style.width = percent + '%';
            loaderText.textContent = 'Loading… ' + Math.floor(percent) + '%';
            progress = percent;
            if (percent >= 100) {
                clearInterval(simInterval);
                setTimeout(function () {
                    loader.classList.add('fade-out');
                    loader.addEventListener('transitionend', function handler() {
                        if (loader.parentNode) loader.parentNode.removeChild(loader);
                        document.body.classList.remove('loading');
                        loader.removeEventListener('transitionend', handler);
                    });
                }, 200);
            }
        }

        // Simulate progress
        simInterval = setInterval(function () {
            if (progress < 90) {
                updateProgress(progress + (Math.random() * 8 + 2));
            } else if (progress < 100) {
                updateProgress(progress + (Math.random() * 2 + 0.5));
            }
        }, 150);

        // Finish when page loads
        window.addEventListener('load', function () {
            updateProgress(100);
        });

        // Failsafe – force finish after 5 seconds
        setTimeout(function () {
            if (progress < 100) updateProgress(100);
        }, 5000);
    }

    // ===== PAGE TRANSITION =====
    document.querySelectorAll('a').forEach(function (link) {
        if (link.hostname === window.location.hostname && link.href.indexOf('mailto:') === -1 && link.href.indexOf('tel:') === -1) {
            link.addEventListener('click', function (e) {
                e.preventDefault();
                var href = this.href;
                var pageLoader = document.getElementById('pageLoader');
                if (pageLoader) {
                    pageLoader.style.display = 'flex';
                    pageLoader.classList.remove('fade-out');
                }
                document.body.classList.add('loading');
                setTimeout(function () { window.location.href = href; }, 300);
            });
        }
    });

    // ===== HEADER SHRINK =====
    var header = document.getElementById('siteHeader');
    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) header.classList.add('scrolled');
            else header.classList.remove('scrolled');
        });
    }

    // ===== SETTINGS DROPDOWN =====
    var settingsBtn = document.getElementById('headerSettingsBtn');
    var settingsDropdown = document.getElementById('settingsDropdown');
    if (settingsBtn && settingsDropdown) {
        settingsBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            settingsDropdown.classList.toggle('open');
        });
        document.addEventListener('click', function (e) {
            if (!settingsDropdown.contains(e.target) && !settingsBtn.contains(e.target)) {
                settingsDropdown.classList.remove('open');
            }
        });
    }

    // ===== FOOTER ACCORDION =====
    document.querySelectorAll('.accordion-header').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var item = this.parentElement;
            if (item.classList.contains('active')) {
                item.classList.remove('active');
            } else {
                document.querySelectorAll('.accordion-item').forEach(function (i) { i.classList.remove('active'); });
                item.classList.add('active');
            }
        });
    });

    // ===== WELLNESS TIP =====
    var tips = [
        "Keep fresh water available for your pets at all times.",
        "Regular vet check-ups keep your furry friend happy.",
        "A balanced diet is the key to a shiny coat.",
        "Exercise your dog daily for a healthy heart.",
        "Cats love vertical spaces – add a cat tree!"
    ];
    var tipElement = document.getElementById('dailyTip');
    if (tipElement) tipElement.textContent = tips[Math.floor(Math.random() * tips.length)];

    // ===== NEWSLETTER =====
    var newsletterForm = document.getElementById('newsletterForm');
    var newsletterMsg = document.getElementById('newsletterMsg');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            var email = document.getElementById('newsletterEmail').value.trim();
            newsletterMsg.textContent = '';
            newsletterMsg.className = 'form-message';
            if (!email || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
                newsletterMsg.textContent = 'Please enter a valid email.';
                newsletterMsg.className = 'form-message form-error';
            } else {
                newsletterMsg.textContent = 'Welcome to the pack!';
                newsletterMsg.className = 'form-message form-success';
                newsletterForm.reset();
                setTimeout(function () { newsletterMsg.textContent = ''; newsletterMsg.className = 'form-message'; }, 5000);
            }
        });
    }

    // ===== CART BADGE =====
    updateCartBadge();

    // ===== VIEW TOGGLE =====
    var viewSelect = document.getElementById('viewSelect');
    if (viewSelect) {
        viewSelect.addEventListener('change', function () {
            var view = this.value;
            document.body.classList.remove('view-mobile', 'view-tablet', 'view-desktop');
            if (view !== 'auto') document.body.classList.add('view-' + view);
        });
    }

    // ===== DARK MODE =====
    var darkToggle = document.getElementById('darkModeToggle');
    if (darkToggle) {
        if (localStorage.getItem('darkMode') === 'enabled') {
            document.body.classList.add('dark-mode');
            darkToggle.innerHTML = '<i class="ph-bold ph-sun icon-md"></i>';
        } else {
            darkToggle.innerHTML = '<i class="ph-bold ph-moon icon-md"></i>';
        }
        darkToggle.addEventListener('click', function () {
            document.body.classList.toggle('dark-mode');
            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('darkMode', 'enabled');
                darkToggle.innerHTML = '<i class="ph-bold ph-sun icon-md"></i>';
            } else {
                localStorage.setItem('darkMode', 'disabled');
                darkToggle.innerHTML = '<i class="ph-bold ph-moon icon-md"></i>';
            }
        });
    }

    // ===== BUTTON RIPPLE =====
    document.addEventListener('click', function (e) {
        var target = e.target.closest('.btn');
        if (!target) return;
        var ripple = document.createElement('span');
        ripple.className = 'ripple';
        var rect = target.getBoundingClientRect();
        var size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
        target.appendChild(ripple);
        ripple.addEventListener('animationend', function () { ripple.remove(); });
    });

    // ===== LAYERED CAROUSEL =====
    var stack = document.getElementById('carouselStack');
    if (stack && typeof products !== 'undefined') {
        var featuredIds = [5, 2, 9, 12, 1, 7];
        var featuredProducts = products.filter(function (p) { return featuredIds.indexOf(p.id) !== -1; });
        var len = featuredProducts.length;
        if (len < 3) {
            featuredProducts = products.slice(0, Math.max(3, products.length));
            len = featuredProducts.length;
        }

        var currentIndex = 0;
        var isAnimating = false;
        var leftCard = document.getElementById('card-left');
        var centerCard = document.getElementById('card-center');
        var rightCard = document.getElementById('card-right');
        var prevBtn = document.getElementById('carouselPrev');
        var nextBtn = document.getElementById('carouselNext');
        var dotsContainer = document.getElementById('carouselDots');

        function getIndex(i) { return ((i % len) + len) % len; }

        function fillCard(card, product) {
            card.innerHTML =
                '<img src="' + product.image + '" alt="' + product.name + '">' +
                '<h3>' + product.name + '</h3>' +
                '<div class="stars"><i class="ph-bold ph-star star-icon"></i><i class="ph-bold ph-star star-icon"></i><i class="ph-bold ph-star star-icon"></i><i class="ph-bold ph-star star-icon"></i><i class="ph-bold ph-star star-icon"></i></div>' +
                '<p class="price">$' + product.price.toFixed(2) + '</p>' +
                '<button class="btn btn-add add-to-cart-stack" data-id="' + product.id + '">Add to Cart</button>';
        }

        function updateCards(instant) {
            var leftIdx = getIndex(currentIndex - 1);
            var centerIdx = currentIndex;
            var rightIdx = getIndex(currentIndex + 1);

            fillCard(leftCard, featuredProducts[leftIdx]);
            fillCard(centerCard, featuredProducts[centerIdx]);
            fillCard(rightCard, featuredProducts[rightIdx]);

            if (instant) {
                leftCard.style.transition = 'none';
                centerCard.style.transition = 'none';
                rightCard.style.transition = 'none';
            } else {
                leftCard.style.transition = '';
                centerCard.style.transition = '';
                rightCard.style.transition = '';
            }

            leftCard.classList.remove('left', 'center', 'right', 'slide-hide');
            centerCard.classList.remove('left', 'center', 'right', 'slide-hide');
            rightCard.classList.remove('left', 'center', 'right', 'slide-hide');

            leftCard.classList.add('left');
            centerCard.classList.add('center');
            rightCard.classList.add('right');

            if (instant) {
                requestAnimationFrame(function () {
                    leftCard.style.transition = '';
                    centerCard.style.transition = '';
                    rightCard.style.transition = '';
                });
            }
            updateDots();
        }

        function createDots() {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            for (var i = 0; i < len; i++) {
                var dot = document.createElement('span');
                dot.className = 'carousel-dot' + (i === currentIndex ? ' active' : '');
                dot.setAttribute('data-index', i);
                dot.addEventListener('click', function () {
                    var idx = parseInt(this.getAttribute('data-index'));
                    if (idx !== currentIndex && !isAnimating) slideTo(idx);
                });
                dotsContainer.appendChild(dot);
            }
        }

        function updateDots() {
            if (!dotsContainer) return;
            var dots = dotsContainer.querySelectorAll('.carousel-dot');
            dots.forEach(function (dot, i) {
                dot.classList.toggle('active', i === currentIndex);
            });
        }

        function slideTo(newIndex) {
            if (isAnimating || newIndex === currentIndex) return;
            isAnimating = true;
            var direction = newIndex > currentIndex ? 'next' : 'prev';
            currentIndex = newIndex;

            var leavingCard = (direction === 'next') ? leftCard : rightCard;
            leavingCard.classList.add('slide-hide');

            leftCard.classList.remove('left', 'center', 'right');
            centerCard.classList.remove('left', 'center', 'right');
            rightCard.classList.remove('left', 'center', 'right');

            if (direction === 'next') {
                leftCard.classList.add('right');
                centerCard.classList.add('left');
                rightCard.classList.add('center');
            } else {
                leftCard.classList.add('center');
                centerCard.classList.add('right');
                rightCard.classList.add('left');
            }

            var onTransitionEnd = function handler(e) {
                if (e.target !== centerCard && e.target !== rightCard && e.target !== leftCard) return;
                leftCard.removeEventListener('transitionend', handler);
                centerCard.removeEventListener('transitionend', handler);
                rightCard.removeEventListener('transitionend', handler);

                leavingCard.classList.remove('slide-hide');

                var newLeftIdx = getIndex(currentIndex - 1);
                var newCenterIdx = currentIndex;
                var newRightIdx = getIndex(currentIndex + 1);

                fillCard(leftCard, featuredProducts[newLeftIdx]);
                fillCard(centerCard, featuredProducts[newCenterIdx]);
                fillCard(rightCard, featuredProducts[newRightIdx]);

                leftCard.classList.remove('left', 'center', 'right', 'slide-hide');
                centerCard.classList.remove('left', 'center', 'right', 'slide-hide');
                rightCard.classList.remove('left', 'center', 'right', 'slide-hide');
                leftCard.classList.add('left');
                centerCard.classList.add('center');
                rightCard.classList.add('right');

                isAnimating = false;
                updateDots();
            };

            leftCard.addEventListener('transitionend', onTransitionEnd);
            centerCard.addEventListener('transitionend', onTransitionEnd);
            rightCard.addEventListener('transitionend', onTransitionEnd);
        }

        if (prevBtn) prevBtn.addEventListener('click', function () { if (!isAnimating) slideTo(getIndex(currentIndex - 1)); });
        if (nextBtn) nextBtn.addEventListener('click', function () { if (!isAnimating) slideTo(getIndex(currentIndex + 1)); });

        var autoPlayInterval;
        function startAutoPlay() { stopAutoPlay(); autoPlayInterval = setInterval(function () { if (!isAnimating) slideTo(getIndex(currentIndex + 1)); }, 4000); }
        function stopAutoPlay() { clearInterval(autoPlayInterval); }
        stack.addEventListener('mouseenter', stopAutoPlay);
        stack.addEventListener('mouseleave', startAutoPlay);

        stack.addEventListener('click', function (e) {
            var btn = e.target.closest('.add-to-cart-stack');
            if (!btn) return;
            e.stopPropagation();
            var id = parseInt(btn.getAttribute('data-id'));
            var product = products.find(function (p) { return p.id === id; });
            if (product) {
                addToCart(product);
                showCartAnimation();
                shakeCartIcon();
            }
        });

        createDots();
        updateCards(true);
        startAutoPlay();
    }

    // ===== SCROLL REVEAL =====
    var revealElements = document.querySelectorAll('.reveal');
    function checkReveal() {
        var windowHeight = window.innerHeight;
        revealElements.forEach(function (el) {
            if (el.getBoundingClientRect().top < windowHeight - 50) el.classList.add('revealed');
        });
    }
    window.addEventListener('scroll', checkReveal);
    window.addEventListener('resize', checkReveal);
    checkReveal();
});

// ===== GLOBAL HELPERS =====
function updateCartBadge() {
    var cart = JSON.parse(localStorage.getItem('petCart') || '[]');
    var count = cart.reduce(function (sum, item) { return sum + item.quantity; }, 0);
    var badge = document.getElementById('cartBadge');
    if (badge) badge.textContent = count;
}

function shakeCartIcon() {
    var cartIcon = document.getElementById('cartIcon');
    if (!cartIcon) return;
    cartIcon.classList.add('shake');
    cartIcon.addEventListener('animationend', function handler() {
        cartIcon.classList.remove('shake');
        cartIcon.removeEventListener('animationend', handler);
    });
}

function showCartAnimation() {
    var overlay = document.getElementById('cartAnimation');
    if (!overlay) return;
    overlay.classList.add('active');
    setTimeout(function () { overlay.classList.remove('active'); }, 1000);
}