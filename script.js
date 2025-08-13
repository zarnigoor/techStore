// E-commerce JavaScript Functionality
class ECommerceApp {
    constructor() {
        this.cart = JSON.parse(localStorage.getItem('cart')) || [];
        this.products = [];
        this.currentTestimonial = 0;
        this.currentFilter = 'all';
        
        this.init();
    }

    init() {
        this.loadProducts();
        this.updateCartCount();
        this.setupEventListeners();
        this.renderProducts();
        this.startTestimonialSlider();
        this.setupScrollEffects();
        this.startHeroSlideshow();
    }

    // Sample product data
    loadProducts() {
        this.products = [
            {
                id: 1,
                name: "iPhone 15 Pro",
                category: "smartphones",
                price: 15000000,
                oldPrice: 17000000,
                image: "images/Photo.png",
                rating: 5,
                reviews: 124,
                badge: "Yangi",
                description: "Eng yangi iPhone 15 Pro titanium korpus bilan"
            },
            {
                id: 2,
                name: "MacBook Air M2",
                category: "laptops",
                price: 18000000,
                oldPrice: 20000000,
                image: "images/image F.jpg",
                rating: 5,
                reviews: 89,
                badge: "Chegirma",
                description: "M2 chip bilan yangi MacBook Air"
            },
            {
                id: 3,
                name: "AirPods Pro",
                category: "headphones",
                price: 3500000,
                oldPrice: 4000000,
                image: "images/image S.jpg",
                rating: 4,
                reviews: 256,
                badge: "Hit",
                description: "Noise cancellation bilan AirPods Pro"
            },
            {
                id: 4,
                name: "Canon EOS R6",
                category: "cameras",
                price: 25000000,
                oldPrice: null,
                image: "images/image Q.jpg",
                rating: 5,
                reviews: 67,
                badge: null,
                description: "Professional fotograf kamerasi"
            },
            {
                id: 5,
                name: "PlayStation 5",
                category: "gaming",
                price: 8500000,
                oldPrice: 9000000,
                image: "images/b1.jpg",
                rating: 5,
                reviews: 342,
                badge: "Mashhur",
                description: "Sony PlayStation 5 gaming console"
            },
            {
                id: 6,
                name: "Samsung Galaxy S24",
                category: "smartphones",
                price: 12000000,
                oldPrice: 13500000,
                image: "images/b2.jpg",
                rating: 4,
                reviews: 198,
                badge: "Yangi",
                description: "Samsung flagman smartfoni"
            },
            {
                id: 7,
                name: "Dell XPS 13",
                category: "laptops",
                price: 16000000,
                oldPrice: null,
                image: "images/b3.jpg",
                rating: 4,
                reviews: 156,
                badge: null,
                description: "Ultra-portable laptop"
            },
            {
                id: 8,
                name: "Sony WH-1000XM5",
                category: "headphones",
                price: 4200000,
                oldPrice: 4800000,
                image: "images/background.png",
                rating: 5,
                reviews: 289,
                badge: "Eng yaxshi",
                description: "Wireless noise canceling headphones"
            }
        ];
    }

    // Render products
    renderProducts() {
        const productsGrid = document.getElementById('productsGrid');
        if (!productsGrid) return;

        let filteredProducts = this.products;
        if (this.currentFilter !== 'all') {
            filteredProducts = this.products.filter(product => 
                product.category === this.currentFilter
            );
        }

        productsGrid.innerHTML = filteredProducts.map(product => `
            <div class="product-card fade-in" data-category="${product.category}">
                <div class="product-card__image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='images/Logo.jpg'">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                </div>
                <div class="product-card__content">
                    <span class="product-category">${this.getCategoryName(product.category)}</span>
                    <h3>${product.name}</h3>
                    <div class="product-rating">
                        ${this.generateStars(product.rating)}
                        <span>(${product.reviews})</span>
                    </div>
                    <div class="product-price">
                        <span class="price-current">${this.formatPrice(product.price)}</span>
                        ${product.oldPrice ? `<span class="price-old">${this.formatPrice(product.oldPrice)}</span>` : ''}
                    </div>
                    <div class="product-card__actions">
                        <button class="btn btn--primary" onclick="ecommerce.addToCart(${product.id})" style="flex: 1;">
                            <i class="fas fa-shopping-cart"></i> Savatga
                        </button>
                        <button class="btn-icon" onclick="ecommerce.viewProduct(${product.id})" title="Ko'rish">
                            <i class="fas fa-eye"></i>
                        </button>
                        <button class="btn-icon" onclick="ecommerce.toggleWishlist(${product.id})" title="Sevimlilar">
                            <i class="fas fa-heart"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Utility functions
    getCategoryName(category) {
        const categories = {
            smartphones: 'Smartfonlar',
            laptops: 'Noutbuklar',
            headphones: 'Audio',
            cameras: 'Kameralar',
            gaming: 'Gaming',
            accessories: 'Aksessuarlar'
        };
        return categories[category] || category;
    }

    generateStars(rating) {
        let stars = '';
        for (let i = 1; i <= 5; i++) {
            stars += `<i class="fas fa-star${i <= rating ? '' : ' text-muted'}"></i>`;
        }
        return stars;
    }

    formatPrice(price) {
        return new Intl.NumberFormat('uz-UZ').format(price) + " so'm";
    }

    // Cart functionality
    addToCart(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = this.cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            this.cart.push({
                ...product,
                quantity: 1
            });
        }

        this.updateCartCount();
        this.saveCart();
        this.showCartNotification(product);
        this.renderCart();
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.updateCartCount();
        this.saveCart();
        this.renderCart();
    }

    updateQuantity(productId, newQuantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item && newQuantity > 0) {
            item.quantity = newQuantity;
            this.updateCartCount();
            this.saveCart();
            this.renderCart();
        }
    }

    updateCartCount() {
        const cartCount = document.querySelector('.cart-count');
        if (cartCount) {
            const totalItems = this.cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;
            cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
        }
    }

    renderCart() {
        const cartItems = document.getElementById('cartItems');
        const cartTotal = document.getElementById('cartTotal');
        
        if (!cartItems || !cartTotal) return;

        if (this.cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align: center; color: var(--text-muted);">Savat bo\'sh</p>';
            cartTotal.textContent = '0';
            return;
        }

        cartItems.innerHTML = this.cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" onerror="this.src='images/Logo.jpg'">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p class="cart-item-price">${this.formatPrice(item.price)}</p>
                </div>
                <div class="quantity-controls">
                    <button class="quantity-btn" onclick="ecommerce.updateQuantity(${item.id}, ${item.quantity - 1})">
                        <i class="fas fa-minus"></i>
                    </button>
                    <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button class="quantity-btn" onclick="ecommerce.updateQuantity(${item.id}, ${item.quantity + 1})">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <button class="btn-icon" onclick="ecommerce.removeFromCart(${item.id})" title="O'chirish">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.textContent = this.formatPrice(total);
    }

    clearCart() {
        this.cart = [];
        this.updateCartCount();
        this.saveCart();
        this.renderCart();
        this.showNotification('Savat tozalandi', 'info');
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
    }

    // Modal functionality
    toggleCart() {
        const cartModal = document.getElementById('cartModal');
        if (cartModal) {
            if (cartModal.style.display === 'block') {
                cartModal.style.display = 'none';
            } else {
                this.renderCart();
                cartModal.style.display = 'block';
            }
        }
    }

    viewProduct(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        const productModal = document.getElementById('productModal');
        const productModalContent = document.getElementById('productModalContent');
        
        if (productModal && productModalContent) {
            productModalContent.innerHTML = `
                <div class="product-detail">
                    <div class="product-detail__image">
                        <img src="${product.image}" alt="${product.name}" onerror="this.src='images/Logo.jpg'">
                    </div>
                    <div class="product-detail__info">
                        <span class="product-category">${this.getCategoryName(product.category)}</span>
                        <h2>${product.name}</h2>
                        <div class="product-rating">
                            ${this.generateStars(product.rating)}
                            <span>(${product.reviews} sharh)</span>
                        </div>
                        <div class="product-price" style="margin: 20px 0;">
                            <span class="price-current" style="font-size: 1.5rem;">${this.formatPrice(product.price)}</span>
                            ${product.oldPrice ? `<span class="price-old" style="font-size: 1.2rem;">${this.formatPrice(product.oldPrice)}</span>` : ''}
                        </div>
                        <p>${product.description}</p>
                        <div class="product-actions" style="margin-top: 30px;">
                            <button class="btn btn--primary" onclick="ecommerce.addToCart(${product.id})" style="margin-right: 10px;">
                                <i class="fas fa-shopping-cart"></i> Savatga qo'shish
                            </button>
                            <button class="btn btn--secondary" onclick="ecommerce.buyNow(${product.id})">
                                <i class="fas fa-bolt"></i> Darhol xarid qilish
                            </button>
                        </div>
                    </div>
                </div>
            `;
            productModal.style.display = 'block';
        }
    }

    closeProductModal() {
        const productModal = document.getElementById('productModal');
        if (productModal) {
            productModal.style.display = 'none';
        }
    }

    buyNow(productId) {
        this.addToCart(productId);
        this.closeProductModal();
        this.checkout();
    }

    checkout() {
        if (this.cart.length === 0) {
            this.showNotification('Savat bo\'sh!', 'warning');
            return;
        }

        const total = this.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const orderSummary = this.cart.map(item => `${item.name} x${item.quantity}`).join('\n');
        
        alert(`Buyurtma berish:\n\n${orderSummary}\n\nJami: ${this.formatPrice(total)}\n\nTo'lov sahifasiga yo'naltirilmoqda...`);
        
        // Here you would integrate with a payment gateway
        this.showNotification('Buyurtma muvaffaqiyatli yuborildi!', 'success');
        this.clearCart();
        this.toggleCart();
    }

    // Filter functionality
    filterProducts(category) {
        this.currentFilter = category;
        
        // Update filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
        
        this.renderProducts();
    }

    // Search functionality
    searchProducts(query) {
        const searchResults = this.products.filter(product => 
            product.name.toLowerCase().includes(query.toLowerCase()) ||
            product.description.toLowerCase().includes(query.toLowerCase())
        );
        
        const productsGrid = document.getElementById('productsGrid');
        if (productsGrid) {
            productsGrid.innerHTML = searchResults.map(product => `
                <div class="product-card fade-in" data-category="${product.category}">
                    <div class="product-card__image">
                        <img src="${product.image}" alt="${product.name}" onerror="this.src='images/Logo.jpg'">
                        ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    </div>
                    <div class="product-card__content">
                        <span class="product-category">${this.getCategoryName(product.category)}</span>
                        <h3>${product.name}</h3>
                        <div class="product-rating">
                            ${this.generateStars(product.rating)}
                            <span>(${product.reviews})</span>
                        </div>
                        <div class="product-price">
                            <span class="price-current">${this.formatPrice(product.price)}</span>
                            ${product.oldPrice ? `<span class="price-old">${this.formatPrice(product.oldPrice)}</span>` : ''}
                        </div>
                        <div class="product-card__actions">
                            <button class="btn btn--primary" onclick="ecommerce.addToCart(${product.id})" style="flex: 1;">
                                <i class="fas fa-shopping-cart"></i> Savatga
                            </button>
                            <button class="btn-icon" onclick="ecommerce.viewProduct(${product.id})" title="Ko'rish">
                                <i class="fas fa-eye"></i>
                            </button>
                            <button class="btn-icon" onclick="ecommerce.toggleWishlist(${product.id})" title="Sevimlilar">
                                <i class="fas fa-heart"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    }

    // Testimonial animations
    startTestimonialSlider() {
        // Grid layout doesn't need slider functionality
        // Instead, we'll add scroll animations
        this.animateTestimonials();
    }

    animateTestimonials() {
        const testimonials = document.querySelectorAll('.testimonial-card');
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 100);
                }
            });
        }, observerOptions);

        testimonials.forEach(testimonial => {
            testimonial.style.opacity = '0';
            testimonial.style.transform = 'translateY(30px)';
            testimonial.style.transition = 'all 0.6s ease';
            observer.observe(testimonial);
        });
    }

    nextTestimonial() {
        // Keep for backward compatibility but not used in grid layout
    }

    prevTestimonial() {
        // Keep for backward compatibility but not used in grid layout
    }

    // Utility functions
    toggleWishlist(productId) {
        this.showNotification('Sevimlilar funksiyasi tez orada!', 'info');
    }

    loadMoreProducts() {
        this.showNotification('Ko\'proq mahsulotlar yuklanmoqda...', 'info');
        // Here you would load more products from API
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : type === 'warning' ? 'exclamation' : 'info'}"></i>
            <span>${message}</span>
        `;
        
        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: ${type === 'success' ? '#10b981' : type === 'warning' ? '#f59e0b' : '#2563eb'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            font-weight: 500;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }

    showCartNotification(product) {
        const cartIcon = document.querySelector('.cart-icon');
        if (!cartIcon) return;

        // Create mini product card that flies to cart
        const productCard = document.createElement('div');
        productCard.className = 'cart-notification';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onerror="this.src='images/Logo.jpg'">
            <div class="cart-notification__info">
                <h5>${product.name}</h5>
                <p>Savatga qo'shildi</p>
            </div>
            <i class="fas fa-check-circle"></i>
        `;

        // Position near cart icon
        const cartRect = cartIcon.getBoundingClientRect();
        productCard.style.cssText = `
            position: fixed;
            top: ${cartRect.bottom + 10}px;
            right: 20px;
            background: white;
            border: 1px solid var(--border-color);
            border-radius: 12px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 12px;
            width: 280px;
            transform: translateY(-20px);
            opacity: 0;
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        `;

        document.body.appendChild(productCard);

        // Animate in
        setTimeout(() => {
            productCard.style.transform = 'translateY(0)';
            productCard.style.opacity = '1';
        }, 100);

        // Animate out and remove
        setTimeout(() => {
            productCard.style.transform = 'translateY(-20px)';
            productCard.style.opacity = '0';
            setTimeout(() => {
                if (document.body.contains(productCard)) {
                    document.body.removeChild(productCard);
                }
            }, 400);
        }, 3000);

        // Add bounce animation to cart icon
        cartIcon.style.animation = 'cartBounce 0.6s ease';
        setTimeout(() => {
            cartIcon.style.animation = '';
        }, 600);
    }

    // Hero Background Slideshow with Product Info
    startHeroSlideshow() {
        const heroProducts = [
            {
                image: "images/iphone.jpg",
                badge: "Eng Mashhur",
                title: "iPhone 15 Pro",
                rating: 5,
                reviews: 124,
                description: "Eng yangi iPhone 15 Pro titanium korpus bilan. Professional kamera tizimi, A17 Pro chip va eng uzun batareya ishlash vaqti.",
                currentPrice: "15,000,000 so'm",
                oldPrice: "17,000,000 so'm",
                discount: "12% chegirma",
                features: [
                    { icon: "fas fa-camera", text: "Pro kamera tizimi" },
                    { icon: "fas fa-microchip", text: "A17 Pro chip" },
                    { icon: "fas fa-battery-full", text: "29 soat video" }
                ]
            },
            {
                image: "images/macbook.jpg",
                badge: "Yangi",
                title: "MacBook Air M2",
                rating: 5,
                reviews: 89,
                description: "M2 chip bilan yangi MacBook Air. Eng yupqa va yengil dizayn, kun bo'yi ishlash va professional ishlash quvvati.",
                currentPrice: "18,000,000 so'm",
                oldPrice: "20,000,000 so'm",
                discount: "10% chegirma",
                features: [
                    { icon: "fas fa-microchip", text: "Apple M2 chip" },
                    { icon: "fas fa-weight", text: "1.24 kg" },
                    { icon: "fas fa-clock", text: "18 soat batareya" }
                ]
            },
            {
                image: "images/naushnik.jpg",
                badge: "Hit Mahsulot",
                title: "AirPods Pro",
                rating: 4,
                reviews: 256,
                description: "Active Noise Cancellation bilan AirPods Pro. Spatial audio va Adaptive Transparency texnologiyalari.",
                currentPrice: "3,500,000 so'm",
                oldPrice: "4,000,000 so'm",
                discount: "13% chegirma",
                features: [
                    { icon: "fas fa-volume-mute", text: "Noise Cancellation" },
                    { icon: "fas fa-water", text: "Suv o'tkazmaydigan" },
                    { icon: "fas fa-music", text: "Spatial Audio" }
                ]
            }
        ];

        let currentSlide = 0;

        const updateHeroContent = () => {
            const heroSection = document.querySelector('.hero');
            const productInfo = document.querySelector('.product-showcase');
            
            if (!heroSection || !productInfo) return;

            const product = heroProducts[currentSlide];
            
            // Update background image for full screen
            heroSection.style.opacity = '0.3';
            
            setTimeout(() => {
                heroSection.style.backgroundImage = `url('${product.image}')`;
                heroSection.style.opacity = '1';
            }, 500);

            // Update product info with fade effect
            productInfo.style.opacity = '0.3';
            
            setTimeout(() => {
                // Generate stars
                const starsHtml = Array.from({length: 5}, (_, i) => 
                    `<i class="fas fa-star${i < product.rating ? '' : ' text-muted'}"></i>`
                ).join('');

                // Generate features
                const featuresHtml = product.features.map(feature => 
                    `<div class="feature">
                        <i class="${feature.icon}"></i>
                        <span>${feature.text}</span>
                    </div>`
                ).join('');

                productInfo.innerHTML = `
                    <div class="product-badge">${product.badge}</div>
                    <h1 class="product-title">${product.title}</h1>
                    <div class="product-rating">
                        <div class="stars">${starsHtml}</div>
                        <span class="rating-text">(${product.reviews} ta sharh)</span>
                    </div>
                    <p class="product-description">${product.description}</p>
                    <div class="product-price-section">
                        <div class="price-current">${product.currentPrice}</div>
                        <div class="price-old">${product.oldPrice}</div>
                        <div class="discount-badge">${product.discount}</div>
                    </div>
                    <div class="product-features">${featuresHtml}</div>
                    <div class="product-actions">
                        <button class="btn btn--primary btn--large">
                            <i class="fas fa-shopping-cart"></i> Xarid qilish
                        </button>
                        <button class="btn btn--secondary btn--large">
                            <i class="fas fa-heart"></i> Sevimlilar
                        </button>
                    </div>
                `;
                
                productInfo.style.opacity = '1';
            }, 500);

            currentSlide = (currentSlide + 1) % heroProducts.length;
        };

        // Set initial content
        updateHeroContent();

        // Start slideshow after 3 seconds
        setTimeout(() => {
            setInterval(updateHeroContent, 6000); // Change every 6 seconds
        }, 3000);
    }

    // Setup scroll effects
    setupScrollEffects() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, observerOptions);

        // Observe all sections
        const sections = document.querySelectorAll('section');
        sections.forEach(section => {
            observer.observe(section);
        });
    }

    // Setup event listeners
    setupEventListeners() {
        // Search functionality
        const searchInput = document.querySelector('.search__input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                if (e.target.value.length >= 2) {
                    this.searchProducts(e.target.value);
                } else if (e.target.value.length === 0) {
                    this.renderProducts();
                }
            });
        }

        // Close modals when clicking outside
        window.addEventListener('click', (e) => {
            const cartModal = document.getElementById('cartModal');
            const productModal = document.getElementById('productModal');
            
            if (e.target === cartModal) {
                cartModal.style.display = 'none';
            }
            if (e.target === productModal) {
                productModal.style.display = 'none';
            }
        });

        // Newsletter form
        const newsletterForm = document.querySelector('.newsletter__form');
        if (newsletterForm) {
            newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const email = e.target.querySelector('input[type="email"]').value;
                this.showNotification(`${email} muvaffaqiyatli ro'yxatga qo'shildi!`, 'success');
                e.target.reset();
            });
        }

        // Contact form
        const contactForm = document.querySelector('.contact__form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.showNotification('Xabaringiz yuborildi! Tez orada javob beramiz.', 'success');
                e.target.reset();
            });
        }

        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Mobile menu toggle
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        if (mobileMenuBtn) {
            mobileMenuBtn.addEventListener('click', () => {
                const nav = document.querySelector('.header__nav');
                nav.classList.toggle('mobile-active');
            });
        }

        // Header scroll effect
        let lastScrollY = window.scrollY;
        window.addEventListener('scroll', () => {
            const header = document.querySelector('.header');
            if (window.scrollY > lastScrollY && window.scrollY > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            lastScrollY = window.scrollY;
        });
    }
}

// Global functions
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function toggleCart() {
    if (window.ecommerce) {
        window.ecommerce.toggleCart();
    }
}

function filterProducts(category) {
    if (window.ecommerce) {
        window.ecommerce.filterProducts(category);
    }
}

function loadMoreProducts() {
    if (window.ecommerce) {
        window.ecommerce.loadMoreProducts();
    }
}

function nextTestimonial() {
    if (window.ecommerce) {
        window.ecommerce.nextTestimonial();
    }
}

function prevTestimonial() {
    if (window.ecommerce) {
        window.ecommerce.prevTestimonial();
    }
}

function closeProductModal() {
    if (window.ecommerce) {
        window.ecommerce.closeProductModal();
    }
}

function clearCart() {
    if (window.ecommerce) {
        window.ecommerce.clearCart();
    }
}

function checkout() {
    if (window.ecommerce) {
        window.ecommerce.checkout();
    }
}

// Sidebar Functions
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
        
        // Prevent body scroll when sidebar is open
        if (sidebar.classList.contains('open')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }
}

function closeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebarOverlay');
    
    if (sidebar && overlay) {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Update sidebar active link based on scroll position
function updateSidebarActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    const sidebarLinks = document.querySelectorAll('.sidebar__link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    sidebarLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Add scroll listener for sidebar active link
window.addEventListener('scroll', updateSidebarActiveLink);

// Splash Screen Functions
function hideSplashScreen() {
    const splashScreen = document.getElementById('splashScreen');
    if (splashScreen) {
        splashScreen.classList.add('fade-out');
        setTimeout(() => {
            splashScreen.style.display = 'none';
            document.body.style.overflow = '';
        }, 800);
    }
}

function showSplashScreen() {
    // Prevent body scroll during splash
    document.body.style.overflow = 'hidden';
    
    // Hide splash after 3 seconds
    setTimeout(() => {
        hideSplashScreen();
    }, 3000);
}

// Login Modal Functions
function toggleLoginModal() {
    const loginModal = document.getElementById('loginModal');
    if (loginModal) {
        if (loginModal.style.display === 'block') {
            loginModal.style.display = 'none';
        } else {
            loginModal.style.display = 'block';
        }
    }
}

function switchTab(tabName) {
    // Remove active class from all tabs and forms
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Show corresponding form
    document.getElementById(tabName + 'Form').classList.add('active');
}

function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = event.target.querySelector('i') || event.target;
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Simulate login process
    console.log('Login attempt:', { email, password, rememberMe });
    
    // Show success message
    if (window.ecommerce) {
        window.ecommerce.showNotification('Muvaffaqiyatli kirildi!', 'success');
    }
    
    // Close modal
    toggleLoginModal();
    
    // Here you would typically send data to server
    return false;
}

function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    if (!agreeTerms) {
        if (window.ecommerce) {
            window.ecommerce.showNotification('Foydalanish shartlarini qabul qiling!', 'warning');
        }
        return false;
    }
    
    // Simulate registration process
    console.log('Registration attempt:', { name, email, password });
    
    // Show success message
    if (window.ecommerce) {
        window.ecommerce.showNotification('Ro\'yxatdan o\'tish muvaffaqiyatli!', 'success');
    }
    
    // Close modal
    toggleLoginModal();
    
    // Here you would typically send data to server
    return false;
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const loginModal = document.getElementById('loginModal');
    
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
});

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    showSplashScreen();
    window.ecommerce = new ECommerceApp();
});

// Add some additional CSS for animations and notifications
const additionalStyles = `
<style>
.notification {
    font-family: var(--font-primary);
}

.product-detail {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    padding: 2rem;
}

.product-detail__image img {
    width: 100%;
    border-radius: var(--border-radius-lg);
}

.product-detail__info {
    display: flex;
    flex-direction: column;
}

@media (max-width: 768px) {
    .product-detail {
        grid-template-columns: 1fr;
        padding: 1rem;
    }
    
    .header__nav.mobile-active {
        display: block;
        position: absolute;
        top: 100%;
        left: 0;
        width: 100%;
        background: white;
        box-shadow: var(--shadow-lg);
        padding: 1rem;
    }
    
    .header__nav.mobile-active .nav__list {
        flex-direction: column;
        gap: 1rem;
    }
}

.fade-in {
    opacity: 1;
    transform: translateY(0);
}

section {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
}
</style>
`;

// Cart notification styles
const cartNotificationStyles = `
<style>
.cart-notification {
    font-family: var(--font-primary);
}

.cart-notification img {
    width: 50px;
    height: 50px;
    object-fit: cover;
    border-radius: 8px;
    border: 1px solid var(--border-color);
}

.cart-notification__info h5 {
    margin: 0 0 4px 0;
    font-size: 0.9rem;
    font-weight: 600;
    color: var(--text-primary);
    line-height: 1.2;
}

.cart-notification__info p {
    margin: 0;
    font-size: 0.8rem;
    color: var(--success-color);
    font-weight: 500;
}

.cart-notification .fas.fa-check-circle {
    color: var(--success-color);
    font-size: 1.2rem;
}
</style>
`;

document.head.insertAdjacentHTML('beforeend', additionalStyles);
document.head.insertAdjacentHTML('beforeend', cartNotificationStyles);