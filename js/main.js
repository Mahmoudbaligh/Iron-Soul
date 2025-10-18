// Main JavaScript functionality for Iron Soul

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeNavigation();
    initializeScrollEffects();
    initializeAnimations();
    initializeSearch();
    initializeNewsletter();
    initializeProductInteractions();
});

// Navigation functionality
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Close menu when clicking on nav links
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }

    // Sticky header
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Active nav link highlighting
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Scroll effects and animations
function initializeScrollEffects() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll to top button
    createScrollToTopButton();

    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
}

// Create scroll to top button
function createScrollToTopButton() {
    const scrollBtn = document.createElement('button');
    scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.setAttribute('aria-label', 'Scroll to top');
    
    // Add styles
    scrollBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #ff6b35;
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        font-size: 18px;
        box-shadow: 0 4px 12px rgba(255, 107, 53, 0.3);
        transition: all 0.3s ease;
        opacity: 0;
        visibility: hidden;
        z-index: 1000;
    `;

    document.body.appendChild(scrollBtn);

    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.style.opacity = '1';
            scrollBtn.style.visibility = 'visible';
        } else {
            scrollBtn.style.opacity = '0';
            scrollBtn.style.visibility = 'hidden';
        }
    });

    // Scroll to top functionality
    scrollBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Hover effects
    scrollBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px)';
        this.style.boxShadow = '0 6px 16px rgba(255, 107, 53, 0.4)';
    });

    scrollBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
        this.style.boxShadow = '0 4px 12px rgba(255, 107, 53, 0.3)';
    });
}

// Initialize animations
function initializeAnimations() {
    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.category-card, .product-card, .about-text, .newsletter-content');
    animateElements.forEach(el => {
        observer.observe(el);
    });

    // Counter animation for stats (if any)
    animateCounters();
}

// Animate counters
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        // Start animation when element is visible
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(counter);
    });
}

// Search functionality
function initializeSearch() {
    const searchIcon = document.querySelector('.search-icon');
    const searchModal = createSearchModal();

    if (searchIcon) {
        searchIcon.addEventListener('click', function(e) {
            e.preventDefault();
            showSearchModal();
        });
    }

    // Keyboard shortcut for search (Ctrl/Cmd + K)
    document.addEventListener('keydown', function(e) {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            showSearchModal();
        }
    });
}

// Create search modal
function createSearchModal() {
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.innerHTML = `
        <div class="search-modal-content">
            <div class="search-header">
                <input type="text" class="search-input" placeholder="Search products..." autocomplete="off">
                <button class="search-close">&times;</button>
            </div>
            <div class="search-results"></div>
        </div>
    `;

    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: none;
        align-items: flex-start;
        justify-content: center;
        padding-top: 100px;
    `;

    document.body.appendChild(modal);

    // Search functionality
    const searchInput = modal.querySelector('.search-input');
    const searchResults = modal.querySelector('.search-results');
    const closeBtn = modal.querySelector('.search-close');

    searchInput.addEventListener('input', function() {
        const query = this.value.trim();
        if (query.length > 2) {
            performSearch(query, searchResults);
        } else {
            searchResults.innerHTML = '';
        }
    });

    closeBtn.addEventListener('click', hideSearchModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            hideSearchModal();
        }
    });

    return modal;
}

// Show search modal
function showSearchModal() {
    const modal = document.querySelector('.search-modal');
    if (modal) {
        modal.style.display = 'flex';
        modal.querySelector('.search-input').focus();
        document.body.style.overflow = 'hidden';
    }
}

// Hide search modal
function hideSearchModal() {
    const modal = document.querySelector('.search-modal');
    if (modal) {
        modal.style.display = 'none';
        modal.querySelector('.search-input').value = '';
        modal.querySelector('.search-results').innerHTML = '';
        document.body.style.overflow = '';
    }
}

// Perform search
function performSearch(query, resultsContainer) {
    if (typeof searchProducts === 'function') {
        const results = searchProducts(query);
        
        if (results.length > 0) {
            resultsContainer.innerHTML = `
                <div class="search-results-header">
                    <h4>Found ${results.length} result(s)</h4>
                </div>
                <div class="search-results-list">
                    ${results.slice(0, 6).map(product => `
                        <div class="search-result-item" onclick="goToProduct(${product.id})">
                            <img src="${product.image}" alt="${product.name}" onerror="this.src='images/placeholder.jpg'">
                            <div class="result-info">
                                <h5>${product.name}</h5>
                                <p class="result-price">$${product.price.toFixed(2)}</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
                ${results.length > 6 ? `<div class="search-see-all"><a href="products.html?search=${encodeURIComponent(query)}">See all results</a></div>` : ''}
            `;
        } else {
            resultsContainer.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search"></i>
                    <h4>No products found</h4>
                    <p>Try searching with different keywords</p>
                </div>
            `;
        }
    }
}

// Go to product (for search results)
function goToProduct(productId) {
    window.location.href = `product-detail.html?id=${productId}`;
}

// Newsletter functionality
function initializeNewsletter() {
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            
            // Simulate newsletter signup
            if (email) {
                showNotification('Thank you for subscribing to our newsletter!', 'success');
                this.reset();
            }
        });
    }
}

// Product interactions
function initializeProductInteractions() {
    // Product card hover effects
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });

        // Click to view product details
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.view-details')) {
                const productId = this.dataset.productId;
                if (productId) {
                    window.location.href = `product-detail.html?id=${productId}`;
                }
            }
        });
    });

    // Category card interactions
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.dataset.category;
            if (category) {
                window.location.href = `products.html?category=${category}`;
            }
        });
    });
}

// Utility function to show notifications
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
            <button class="close-notification">&times;</button>
        </div>
    `;

    // Add styles based on type
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#ff9800',
        info: '#2196F3'
    };

    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
    `;

    document.body.appendChild(notification);

    // Auto remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);

    // Close button functionality
    notification.querySelector('.close-notification').addEventListener('click', () => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
}

// Lazy loading for images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', initializeLazyLoading);

// Product functionality
function viewProductDetails(productId) {
    // Show product details modal
    showProductModal(productId);
}

function showProductModal(productId) {
    const products = {
        1: {
            name: "Top Weight Loss Drink Recipes",
            price: 26.99,
            description: "Are you tired of fad diets and endless workouts that don't deliver results? Say hello to a proven and sustainable way to shed those extra pounds with the Top Weight Loss Recipes eBook! Packed with expert-approved recipes, this guide is your key to unlocking natural weight loss while enjoying delicious meals.",
            features: ["Healthy recipes", "Easy to follow", "No added sugar"],
            image: "images/Wight loss.png"
        },
        2: {
            name: "31 Day Challenge",
            price: 39.89,
            description: "The 31 Day Challenge is a structured lifestyle guide designed to help people improve their daily routines, boost their energy, and reconnect with their body, mind, and spirit. Created by wellness trainer Alexandra A.",
            features: ["Challenging routine", "30 days", "No commitment", "No crash"],
            image: "images/31 Day.png"
        },
        3: {
            name: "Global Weight Loss Recipes",
            price: 49.99,
            description: "Transform Your Health with Global Weight Loss Recipes. Embark on a culinary journey around the world with our Global Weight Loss Recipes! This extensive collection offers you diverse and delicious recipes designed specifically for effective weight loss.",
            features: ["Worldwide delivery", "Healthy recipes", "Easy to follow"],
            image: "images/global loss.png"
        },
        4: {
            name: "Slimdown Home Remedy Guide",
            price: 38.99,
            description: "The Slimdown Home Remedy Guide (E-BOOK + Video) Format: PDF + Video Language: English Length: 124 Pages File Size: 15 MB.",
            features: ["Easy to read", "Easy to follow", "No ads", "Free shipping"],
            image: "images/slimdown.png"
        }
    };

    const product = products[productId];
    if (!product) return;

    const modal = document.createElement('div');
    modal.className = 'product-modal';
    modal.innerHTML = `
        <div class="product-modal-content">
            <div class="product-modal-header">
                <h3>${product.name}</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="product-modal-body">
                <div class="product-modal-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.src='images/placeholder.jpg'">
                </div>
                <div class="product-modal-info">
                    <div class="product-modal-price">$${product.price}</div>
                    <p class="product-modal-description">${product.description}</p>
                    <div class="product-modal-features">
                        <h4>Key Features:</h4>
                        <ul>
                            ${product.features.map(feature => `<li>${feature}</li>`).join('')}
                        </ul>
                    </div>
                </div>
            </div>
            <div class="product-modal-footer">
                <button class="btn-secondary" onclick="closeProductModal()">Close</button>
            </div>
        </div>
    `;

    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 20px;
    `;

    const modalContent = modal.querySelector('.product-modal-content');
    modalContent.style.cssText = `
        background: white;
        border-radius: 15px;
        max-width: 600px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        margin: 20px;
    `;

    document.body.appendChild(modal);

    // Close modal functionality
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', closeProductModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeProductModal();
        }
    });

    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    const modal = document.querySelector('.product-modal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}



// Handle page visibility changes
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Page is hidden
        console.log('Page hidden');
    } else {
        // Page is visible
        console.log('Page visible');
    }
});

// Error handling for images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.src = 'images/placeholder.jpg';
    }
}, true);

// Performance monitoring
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page load time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}
