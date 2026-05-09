document.addEventListener('DOMContentLoaded', function () {

    var productGrid = document.getElementById('productGrid');
    var skeletonGrid = document.getElementById('skeletonGrid');
    var loadingAnimals = document.getElementById('loadingAnimals');
    var filterButtons = document.querySelectorAll('.filter-btn');
    var searchBar = document.getElementById('searchBar');
    var modal = document.getElementById('productModal');
    var modalClose = document.getElementById('modalClose');
    var modalAddBtn = document.getElementById('modalAddBtn');
    var currentFilter = 'all';
    var currentSearch = '';
    var currentProduct = null;

    if (skeletonGrid) skeletonGrid.style.display = 'grid';
    if (loadingAnimals) loadingAnimals.style.display = 'flex';
    if (productGrid) productGrid.style.display = 'none';

    setTimeout(function () {
        if (skeletonGrid) skeletonGrid.style.display = 'none';
        if (loadingAnimals) loadingAnimals.style.display = 'none';
        if (productGrid) productGrid.style.display = 'grid';
        renderProducts(currentFilter, currentSearch);
    }, 3000);

    function renderProducts(category, searchTerm) {
        productGrid.innerHTML = '';
        var filtered = products.filter(function (p) {
            var catMatch = (category === 'all' || p.category === category);
            var search = searchTerm.toLowerCase().trim();
            return catMatch && (search === '' || p.name.toLowerCase().indexOf(search) !== -1 || p.description.toLowerCase().indexOf(search) !== -1);
        });

        if (filtered.length === 0) {
            productGrid.innerHTML = '<p class="no-results">No products found. Try another search.</p>';
            return;
        }

        filtered.forEach(function (product) {
            var card = document.createElement('div');
            card.className = 'product-card';

            // Random stars (3-5)
            var starsCount = Math.floor(Math.random() * 3) + 3;
            var starsHTML = '';
            for (var i = 0; i < 5; i++) {
                starsHTML += (i < starsCount) ? '⭐' : '☆';
            }
            // Random sale badge (20% chance)
            var saleBadgeHTML = Math.random() < 0.2 ? '<span class="sale-badge">Sale</span>' : '';

            card.innerHTML =
                saleBadgeHTML +
                '<img src="' + product.image + '" alt="' + product.name + '">' +
                '<h3>' + product.name + '</h3>' +
                '<div class="stars">' + starsHTML + '</div>' +
                '<p class="price">$' + product.price.toFixed(2) + '</p>' +
                '<button class="btn btn-add add-to-cart-btn" data-id="' + product.id + '">Add to Cart</button>';

            card.addEventListener('click', function (e) {
                if (e.target.tagName !== 'BUTTON') openModal(product);
            });
            productGrid.appendChild(card);
        });

        var addButtons = document.querySelectorAll('.add-to-cart-btn');
        addButtons.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                var productId = parseInt(btn.getAttribute('data-id'));
                var product = products.find(function (p) { return p.id === productId; });
                if (product) {
                    addToCart(product);
                    showCartAnimation();
                    shakeCartIcon();
                }
            });
        });
    }

    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            currentFilter = btn.getAttribute('data-category');
            renderProducts(currentFilter, currentSearch);
        });
    });

    if (searchBar) {
        searchBar.addEventListener('input', function () {
            currentSearch = searchBar.value;
            renderProducts(currentFilter, currentSearch);
        });
    }

    function openModal(product) {
        currentProduct = product;
        document.getElementById('modalImg').src = product.image;
        document.getElementById('modalName').textContent = product.name;
        document.getElementById('modalPrice').textContent = '$' + product.price.toFixed(2);
        document.getElementById('modalDesc').textContent = product.description;
        modal.classList.add('active');
    }
    function closeModal() { modal.classList.remove('active'); }
    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });

    if (modalAddBtn) {
        modalAddBtn.addEventListener('click', function () {
            if (currentProduct) {
                addToCart(currentProduct);
                showCartAnimation();
                shakeCartIcon();
                closeModal();
            }
        });
    }

    var urlParams = new URLSearchParams(window.location.search);
    var urlCategory = urlParams.get('category');
    if (urlCategory) {
        var initialBtn = document.querySelector('.filter-btn[data-category="' + urlCategory + '"]');
        if (initialBtn) {
            filterButtons.forEach(function (b) { b.classList.remove('active'); });
            initialBtn.classList.add('active');
            currentFilter = urlCategory;
        }
    }
});