// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchIcon = document.querySelector('.search-icon');
    
    searchIcon.addEventListener('click', function() {
        performSearch();
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
    
    function performSearch() {
        const searchTerm = searchInput.value.trim();
        if (searchTerm) {
            console.log('Searching for:', searchTerm);
            // Add your search logic here
            alert('Searching for: ' + searchTerm);
        }
    }
    
    // Wishlist icon functionality
    const wishlistIcon = document.getElementById('wishlistIcon');
    wishlistIcon.addEventListener('click', function() {
        console.log('Wishlist clicked');
        // Add your wishlist logic here
        alert('Opening Wishlist');
    });
    
    // Account icon functionality
    const accountIcon = document.getElementById('accountIcon');
    accountIcon.addEventListener('click', function() {
        console.log('Account clicked');
        // Add your account logic here
        alert('Opening Account');
    });
    
    // Cart icon functionality
    const cartIcon = document.getElementById('cartIcon');
    cartIcon.addEventListener('click', function() {
        console.log('Cart clicked');
        // Add your cart logic here
        alert('Opening Cart');
    });
    
    // Logo click - go to home
    const logo = document.querySelector('.logo');
    logo.addEventListener('click', function() {
        console.log('Logo clicked - going home');
        // Navigate to home page
        window.location.href = '#home';
    });
    
    // Navigation menu active state
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            console.log('Navigating to:', this.textContent);
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
});

// Add this JavaScript to your existing script.js file

// Hero button click
const heroButton = document.querySelector('.hero-button');
if (heroButton) {
    heroButton.addEventListener('click', function() {
        console.log('Explore button clicked');
        // Navigate to products page or scroll to products section
        window.location.href = '#all';
    });
}

// Feature items hover effect (optional)
const featureItems = document.querySelectorAll('.feature-item');
featureItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Add this JavaScript to your existing script.js file

// Category Filter Buttons
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        
        // Add active class to clicked button
        this.classList.add('active');
        
        console.log('Filter selected:', this.textContent);
        // Add your filter logic here
    });
});

// Shop Bestsellers Button
const shopBestsellersBtn = document.querySelector('.shop-bestsellers-btn');
if (shopBestsellersBtn) {
    shopBestsellersBtn.addEventListener('click', function() {
        console.log('Shop Bestsellers clicked');
        // Navigate to bestsellers page
        window.location.href = '#bestsellers';
    });
}

// Product Card Click
const productCards = document.querySelectorAll('.product-card, .product-card-small');
productCards.forEach(card => {
    card.addEventListener('click', function() {
        console.log('Product clicked');
        // Navigate to product detail page
        // window.location.href = 'product-detail.html';
    });
    
    // Add cursor pointer
    card.style.cursor = 'pointer';
});

// Color Dot Selection
const colorDots = document.querySelectorAll('.color-dot');
colorDots.forEach(dot => {
    dot.addEventListener('click', function(e) {
        e.stopPropagation(); // Prevent card click
        
        // Remove active state from siblings
        const siblings = this.parentElement.querySelectorAll('.color-dot');
        siblings.forEach(sibling => {
            sibling.style.border = '1px solid #ddd';
        });
        
        // Add active state to clicked dot
        this.style.border = '2px solid #2d5f5d';
        
        console.log('Color selected');
    });
});

// Add this JavaScript to your existing script.js file

// Price Tag Buttons
const priceTagButtons = document.querySelectorAll('.price-tag-btn');
priceTagButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.stopPropagation();
        const priceRange = this.textContent;
        console.log('Navigating to:', priceRange);
        // Add your navigation logic here
        // window.location.href = '/products?price=' + priceRange;
    });
});

// E-Gift Card Button
const egiftButton = document.querySelector('.egift-btn');
if (egiftButton) {
    egiftButton.addEventListener('click', function(e) {
        e.stopPropagation();
        console.log('Opening E-Gift Cards');
        // Navigate to e-gift cards page
        // window.location.href = '/gift-cards';
    });
}

// Collection Buttons
const collectionButtons = document.querySelectorAll('.collection-btn');
collectionButtons.forEach(button => {
    button.addEventListener('click', function() {
        const buttonText = this.textContent.trim();
        console.log('Collection button clicked:', buttonText);
        
        if (buttonText.includes('New Arrivals')) {
            // Navigate to new arrivals
            // window.location.href = '/new-arrivals';
        } else if (buttonText.includes('Gold and Silver')) {
            // Navigate to lab grown collection
            // window.location.href = '/lab-grown';
        }
    });
});

// Gift Item Hover Effect
const giftItems = document.querySelectorAll('.gift-small-item');
giftItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.02)';
        this.style.transition = 'transform 0.3s ease';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Collection Sections JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // Collection Items Click Handlers
    // ==========================================
    const collectionItems = document.querySelectorAll('.collection-item');
    
    collectionItems.forEach(item => {
        item.addEventListener('click', function() {
            const category = this.querySelector('.collection-label').textContent.trim();
            console.log('Navigate to collection:', category);
            
            // CUSTOMIZE THIS: Add your navigation logic here
            // Example: window.location.href = `/collections/${category.toLowerCase()}`;
            // Or use your routing system:
            // router.push(`/collections/${category.toLowerCase()}`);
        });
    });

    // ==========================================
    // Gift Buttons Click Handlers
    // ==========================================
    const giftButtons = document.querySelectorAll('.gift-btn');
    
    giftButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const category = this.getAttribute('data-category');
            console.log('Shop for gift category:', category);
            
            // CUSTOMIZE THIS: Add your navigation logic here
            // Example: window.location.href = `/gifts/${category}`;
            // Or use your routing system:
            // router.push(`/gifts/${category}`);
        });
    });

    // ==========================================
    // Explore More Button Click Handler
    // ==========================================
    const exploreMoreBtn = document.querySelector('.explore-more-btn');
    
    if (exploreMoreBtn) {
        exploreMoreBtn.addEventListener('click', function() {
            console.log('Explore more collections');
            
            // CUSTOMIZE THIS: Add your navigation logic here
            // Example: window.location.href = '/collections';
            // Or use your routing system:
            // router.push('/collections');
        });
    }

    // ==========================================
    // Smooth Scroll for Anchor Links (Optional)
    // ==========================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ==========================================
    // Scroll Animation for Gift Cards (Optional)
    // ==========================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply fade-in animation to gift cards
    const giftCards = document.querySelectorAll('.gift-card');
    
    giftCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.2}s, transform 0.6s ease ${index * 0.2}s`;
        observer.observe(card);
    });

    // ==========================================
    // Add Active State to Collection Items (Optional)
    // ==========================================
    collectionItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
    });

    // ==========================================
    // Console Log for Debugging
    // ==========================================
    console.log('Collection sections initialized');
    console.log('Collection items found:', collectionItems.length);
    console.log('Gift buttons found:', giftButtons.length);
});
// Ethos Sections JavaScript

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ==========================================
    // Know More Button Click Handler
    // ==========================================
    const ethosButtons = document.querySelectorAll('.ethos-btn');
    
    ethosButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            console.log('Know More clicked');
            
            // CUSTOMIZE THIS: Add your navigation logic here
            // Example: window.location.href = '/about-us';
            // Or use your routing system:
            // router.push('/about-us');
        });
    });

    // ==========================================
    // Feature Items Hover Animation
    // ==========================================
    const featureItems = document.querySelectorAll('.feature-item');
    
    featureItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1.15) rotate(5deg)';
            }
        });
        
        item.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.feature-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // ==========================================
    // Scroll Animation for Ethos Sections (Optional)
    // ==========================================
    const observerOptions = {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                
                // Animate content elements
                const content = entry.target.querySelector('.ethos-content');
                if (content) {
                    content.style.opacity = '1';
                    content.style.transform = 'translateY(0)';
                }
                
                // Animate image
                const image = entry.target.querySelector('.ethos-image');
                if (image) {
                    image.style.opacity = '1';
                    image.style.transform = 'scale(1)';
                }
            }
        });
    }, observerOptions);

    // Apply fade-in animation to ethos sections
    const ethosSections = document.querySelectorAll('.ethos-section');
    
    ethosSections.forEach(section => {
        // Initial state for content
        const content = section.querySelector('.ethos-content');
        if (content) {
            content.style.opacity = '0';
            content.style.transform = 'translateY(30px)';
            content.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        
        // Initial state for image
        const image = section.querySelector('.ethos-image');
        if (image) {
            image.style.opacity = '0';
            image.style.transform = 'scale(1.1)';
            image.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        }
        
        observer.observe(section);
    });

    // ==========================================
    // Animate Features Grid Items (Staggered)
    // ==========================================
    const featuresObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const features = entry.target.querySelectorAll('.feature-item');
                
                features.forEach((feature, index) => {
                    setTimeout(() => {
                        feature.style.opacity = '1';
                        feature.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);

    // Apply staggered animation to feature items
    const featuresGrids = document.querySelectorAll('.features-grid');
    
    featuresGrids.forEach(grid => {
        const features = grid.querySelectorAll('.feature-item');
        
        features.forEach(feature => {
            feature.style.opacity = '0';
            feature.style.transform = 'translateY(20px)';
            feature.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        });
        
        featuresObserver.observe(grid);
    });

    // ==========================================
    // Parallax Effect on Scroll (Optional)
    // ==========================================
    let ticking = false;
    
    function updateParallax() {
        const scrolled = window.pageYOffset;
        const ethosImages = document.querySelectorAll('.ethos-image');
        
        ethosImages.forEach(image => {
            const rect = image.getBoundingClientRect();
            const imageTop = rect.top + scrolled;
            const imageHeight = rect.height;
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                const parallaxSpeed = 0.3;
                const yPos = -(scrolled - imageTop) * parallaxSpeed;
                image.style.transform = `translateY(${yPos}px)`;
            }
        });
        
        ticking = false;
    }

    // Uncomment below to enable parallax effect
    /*
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateParallax);
            ticking = true;
        }
    });
    */

    // ==========================================
    // Add Click Handler to Feature Items (Optional)
    // ==========================================
    featureItems.forEach(item => {
        item.addEventListener('click', function() {
            const featureName = this.querySelector('.feature-text').textContent.trim();
            console.log('Feature clicked:', featureName);
            
            // CUSTOMIZE THIS: Add your click logic here
            // Example: Show a modal with more details
            // showFeatureModal(featureName);
        });
    });

    // ==========================================
    // Console Log for Debugging
    // ==========================================
    console.log('Ethos sections initialized');
    console.log('Ethos buttons found:', ethosButtons.length);
    console.log('Feature items found:', featureItems.length);
});
// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe testimonial cards
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.testimonial-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe feature items
    const features = document.querySelectorAll('.feature-item');
    features.forEach((feature, index) => {
        feature.style.opacity = '0';
        feature.style.transform = 'translateY(30px)';
        feature.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
        observer.observe(feature);
    });
});

// Button click handler
document.querySelector('.btn-primary')?.addEventListener('click', () => {
    alert('Redirecting to reviews page...');
    // Add your navigation logic here
    // window.location.href = '/reviews';
});