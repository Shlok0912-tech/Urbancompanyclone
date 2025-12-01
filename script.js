// Urban Company Clone - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('Urban Company Clone - Initializing...');
    
    // Hero Banner Slider
    initBannerSlider();
    
    // Carousel Navigation
    initCarousels();
    
    // Smooth Scroll
    initSmoothScroll();
    
    // Header Scroll Effect
    initHeaderScroll();
    
    // Category Card Interactions
    initCardInteractions();
    
    // Price Calculator
    initCalculator();
    
    console.log('All features initialized successfully!');
});

// Banner Slider
function initBannerSlider() {
    const slides = document.querySelectorAll('.banner-slide');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const slideInterval = 4000; // 4 seconds

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.remove('active');
            dots[i].classList.remove('active');
        });
        
        slides[index].classList.add('active');
        dots[index].classList.add('active');
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    // Auto-play slider
    let sliderTimer = setInterval(nextSlide, slideInterval);

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            // Reset timer on manual navigation
            clearInterval(sliderTimer);
            sliderTimer = setInterval(nextSlide, slideInterval);
        });
    });

    // Pause on hover
    const heroBanner = document.querySelector('.hero-banner');
    if (heroBanner) {
        heroBanner.addEventListener('mouseenter', () => {
            clearInterval(sliderTimer);
        });

        heroBanner.addEventListener('mouseleave', () => {
            sliderTimer = setInterval(nextSlide, slideInterval);
        });
    }
}

// Carousel Navigation
function initCarousels() {
    const carouselContainers = document.querySelectorAll('.carousel-container');

    carouselContainers.forEach(container => {
        const carousel = container.querySelector('.carousel');
        const prevBtn = container.querySelector('.carousel-btn.prev');
        const nextBtn = container.querySelector('.carousel-btn.next');

        if (!carousel || !prevBtn || !nextBtn) return;

        const scrollAmount = 220; // Scroll by one card width + gap

        prevBtn.addEventListener('click', () => {
            carousel.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });

        nextBtn.addEventListener('click', () => {
            carousel.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        // Hide/show buttons based on scroll position
        function updateButtonVisibility() {
            const isAtStart = carousel.scrollLeft <= 0;
            const isAtEnd = carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 10;

            prevBtn.style.opacity = isAtStart ? '0.3' : '1';
            prevBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
            
            nextBtn.style.opacity = isAtEnd ? '0.3' : '1';
            nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
        }

        carousel.addEventListener('scroll', updateButtonVisibility);
        updateButtonVisibility();

        // Touch/swipe support for mobile
        let isDown = false;
        let startX;
        let scrollLeft;

        carousel.addEventListener('mousedown', (e) => {
            isDown = true;
            carousel.style.cursor = 'grabbing';
            startX = e.pageX - carousel.offsetLeft;
            scrollLeft = carousel.scrollLeft;
        });

        carousel.addEventListener('mouseleave', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mouseup', () => {
            isDown = false;
            carousel.style.cursor = 'grab';
        });

        carousel.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - carousel.offsetLeft;
            const walk = (x - startX) * 2;
            carousel.scrollLeft = scrollLeft - walk;
        });
    });
}

// Smooth Scroll for Navigation
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
}

// Header Scroll Effect
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            header.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });
}

// Card Interactions
function initCardInteractions() {
    // Category cards with scroll to section
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            const serviceName = this.querySelector('span').textContent;
            
            // Scroll to relevant section if it exists
            if (category) {
                const sectionMap = {
                    'salon-women': '.salon-women',
                    'salon-men': '.salon-men',
                    'cleaning': '.cleaning-pest',
                    'repair': '.home-repair',
                    'appliance': '.appliance-repair',
                    'spa-women': '.spa-women'
                };
                
                const targetSection = document.querySelector(sectionMap[category]);
                if (targetSection) {
                    targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    showNotification(`Showing ${serviceName} services`);
                } else {
                    showNotification(`Opening ${serviceName}...`);
                }
            } else {
                showNotification(`Opening ${serviceName}...`);
            }
        });
    });

    // Service cards - show booking modal
    const serviceCards = document.querySelectorAll('.service-card');
    console.log(`Found ${serviceCards.length} service cards`);
    serviceCards.forEach(card => {
        card.addEventListener('click', function(e) {
            console.log('Service card clicked');
            const serviceName = this.querySelector('h4') ? this.querySelector('h4').textContent : 'Service';
            const priceElement = this.querySelector('.price');
            const price = priceElement ? priceElement.textContent : '₹999';
            console.log('Opening booking modal for:', serviceName, price);
            showBookingModal(serviceName, price);
        });
    });

    // Grid items
    const gridItems = document.querySelectorAll('.grid-item');
    gridItems.forEach(item => {
        item.addEventListener('click', function() {
            const serviceName = this.querySelector('span');
            if (serviceName) {
                showNotification(`Opening ${serviceName.textContent}...`);
            }
        });
    });

    // Carousel items
    const carouselItems = document.querySelectorAll('.carousel-item');
    carouselItems.forEach(item => {
        item.addEventListener('click', function() {
            const serviceName = this.querySelector('span').textContent;
            showNotification(`Opening ${serviceName}...`);
        });
    });

    // Book buttons
    const bookButtons = document.querySelectorAll('.book-btn');
    bookButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const packageCard = this.closest('.package-card');
            const packageName = packageCard.querySelector('h3').textContent;
            const price = packageCard.querySelector('.package-price').textContent;
            showBookingModal(packageName, price);
        });
    });
}

// Notification Toast
function showNotification(message) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification-toast');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification-toast';
    notification.innerHTML = `
        <i class="fas fa-check-circle"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        bottom: 24px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: linear-gradient(135deg, #7c3aed, #a855f7);
        color: white;
        padding: 12px 24px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        font-weight: 500;
        box-shadow: 0 4px 20px rgba(168, 85, 247, 0.4);
        z-index: 9999;
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(0)';
    }, 10);

    // Remove after 2 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(-50%) translateY(100px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// Search functionality
const searchIcon = document.querySelector('.header-icons .fa-search');
if (searchIcon) {
    searchIcon.addEventListener('click', () => {
        showSearchModal();
    });
}

function showSearchModal() {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'search-modal';
    modal.innerHTML = `
        <div class="search-modal-content">
            <div class="search-input-wrapper">
                <i class="fas fa-search"></i>
                <input type="text" placeholder="Search for services..." autofocus>
                <button class="close-search"><i class="fas fa-times"></i></button>
            </div>
            <div class="search-suggestions">
                <h4>Popular Services</h4>
                <div class="suggestion-tags">
                    <span>AC Repair</span>
                    <span>Salon at Home</span>
                    <span>Cleaning</span>
                    <span>Plumber</span>
                    <span>Electrician</span>
                    <span>Painting</span>
                </div>
            </div>
        </div>
    `;

    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 10000;
        display: flex;
        justify-content: center;
        padding-top: 100px;
        opacity: 0;
        transition: opacity 0.3s;
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    // Animate in
    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);

    // Style modal content
    const content = modal.querySelector('.search-modal-content');
    content.style.cssText = `
        width: 100%;
        max-width: 600px;
        padding: 0 24px;
    `;

    const inputWrapper = modal.querySelector('.search-input-wrapper');
    inputWrapper.style.cssText = `
        display: flex;
        align-items: center;
        background: #1a1a1a;
        border-radius: 12px;
        padding: 16px 20px;
        gap: 12px;
        border: 2px solid #2a2a2a;
    `;

    const input = modal.querySelector('input');
    input.style.cssText = `
        flex: 1;
        background: none;
        border: none;
        outline: none;
        color: white;
        font-size: 18px;
    `;

    const closeBtn = modal.querySelector('.close-search');
    closeBtn.style.cssText = `
        background: none;
        border: none;
        color: #9ca3af;
        cursor: pointer;
        font-size: 18px;
    `;

    const suggestions = modal.querySelector('.search-suggestions');
    suggestions.style.cssText = `
        margin-top: 24px;
        color: #9ca3af;
    `;

    suggestions.querySelector('h4').style.cssText = `
        font-size: 14px;
        margin-bottom: 16px;
    `;

    const tags = modal.querySelector('.suggestion-tags');
    tags.style.cssText = `
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
    `;

    modal.querySelectorAll('.suggestion-tags span').forEach(tag => {
        tag.style.cssText = `
            background: #2a2a2a;
            padding: 8px 16px;
            border-radius: 20px;
            font-size: 14px;
            cursor: pointer;
            transition: background 0.3s;
        `;

        tag.addEventListener('click', () => {
            input.value = tag.textContent;
            showNotification(`Searching for ${tag.textContent}...`);
            closeModal();
        });

        tag.addEventListener('mouseenter', () => {
            tag.style.background = '#3a3a3a';
        });

        tag.addEventListener('mouseleave', () => {
            tag.style.background = '#2a2a2a';
        });
    });

    // Close handlers
    function closeModal() {
        modal.style.opacity = '0';
        document.body.style.overflow = '';
        setTimeout(() => modal.remove(), 300);
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Escape key to close
    document.addEventListener('keydown', function escHandler(e) {
        if (e.key === 'Escape') {
            closeModal();
            document.removeEventListener('keydown', escHandler);
        }
    });

    // Handle search
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && input.value.trim()) {
            showNotification(`Searching for ${input.value}...`);
            closeModal();
        }
    });
}

// Location selector
const locationElement = document.querySelector('.location');
if (locationElement) {
    locationElement.addEventListener('click', () => {
        showLocationModal();
    });
}

function showLocationModal() {
    const modal = document.createElement('div');
    modal.className = 'location-modal';
    modal.innerHTML = `
        <div class="location-modal-content">
            <h3>Select your city</h3>
            <div class="city-grid">
                <div class="city-item active">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Ahmedabad</span>
                </div>
                <div class="city-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Mumbai</span>
                </div>
                <div class="city-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Delhi</span>
                </div>
                <div class="city-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Bangalore</span>
                </div>
                <div class="city-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Hyderabad</span>
                </div>
                <div class="city-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Chennai</span>
                </div>
                <div class="city-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Pune</span>
                </div>
                <div class="city-item">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>Kolkata</span>
                </div>
            </div>
            <button class="close-location"><i class="fas fa-times"></i></button>
        </div>
    `;

    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 10000;
        display: flex;
        justify-content: center;
        align-items: center;
        opacity: 0;
        transition: opacity 0.3s;
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);

    const content = modal.querySelector('.location-modal-content');
    content.style.cssText = `
        background: #1a1a1a;
        padding: 32px;
        border-radius: 16px;
        position: relative;
        max-width: 500px;
        width: 90%;
    `;

    content.querySelector('h3').style.cssText = `
        font-size: 20px;
        margin-bottom: 24px;
        color: white;
    `;

    const cityGrid = modal.querySelector('.city-grid');
    cityGrid.style.cssText = `
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 16px;
    `;

    modal.querySelectorAll('.city-item').forEach(city => {
        city.style.cssText = `
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            padding: 16px;
            background: #2a2a2a;
            border-radius: 12px;
            cursor: pointer;
            transition: all 0.3s;
            color: #9ca3af;
        `;

        if (city.classList.contains('active')) {
            city.style.background = 'linear-gradient(135deg, #7c3aed, #a855f7)';
            city.style.color = 'white';
        }

        city.addEventListener('click', () => {
            const cityName = city.querySelector('span').textContent;
            document.querySelector('.location span').textContent = cityName;
            showNotification(`Location changed to ${cityName}`);
            closeModal();
        });

        city.addEventListener('mouseenter', () => {
            if (!city.classList.contains('active')) {
                city.style.background = '#3a3a3a';
            }
        });

        city.addEventListener('mouseleave', () => {
            if (!city.classList.contains('active')) {
                city.style.background = '#2a2a2a';
            }
        });
    });

    const closeBtn = modal.querySelector('.close-location');
    closeBtn.style.cssText = `
        position: absolute;
        top: 16px;
        right: 16px;
        background: none;
        border: none;
        color: #9ca3af;
        cursor: pointer;
        font-size: 18px;
    `;

    function closeModal() {
        modal.style.opacity = '0';
        document.body.style.overflow = '';
        setTimeout(() => modal.remove(), 300);
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });
}

// Cart functionality
const cartIcon = document.querySelector('.header-icons .fa-shopping-cart');
if (cartIcon) {
    cartIcon.addEventListener('click', () => {
        showNotification('Cart is empty');
    });
}

// User profile
const userIcon = document.querySelector('.header-icons .fa-user');
if (userIcon) {
    userIcon.addEventListener('click', () => {
        showNotification('Please login to continue');
    });
}

// Rewards badge click
const rewardsBadge = document.querySelector('.rewards-badge');
if (rewardsBadge) {
    rewardsBadge.addEventListener('click', () => {
        showRewardsModal();
    });
}

// Rewards Modal
function showRewardsModal() {
    const modal = document.createElement('div');
    modal.className = 'rewards-modal';
    modal.innerHTML = `
        <div class="rewards-modal-content">
            <button class="close-rewards"><i class="fas fa-times"></i></button>
            <h2>🏆 Your Rewards</h2>
            
            <div class="tier-progress">
                <div class="current-tier">
                    <span class="tier-badge-large gold">Gold Member</span>
                    <p>You're in the top 10% of our customers!</p>
                </div>
                <div class="points-display-large">
                    <span class="points-number-large">2,450</span>
                    <span class="points-label">Reward Points</span>
                </div>
                <div class="tier-progress-bar">
                    <div class="progress-fill" style="width: 73%"></div>
                </div>
                <p class="next-tier">550 points to Platinum tier (3,000 pts)</p>
            </div>

            <div class="benefits-section">
                <h3>Your Benefits</h3>
                <div class="benefits-grid">
                    <div class="benefit-card">
                        <div class="benefit-icon">💰</div>
                        <h4>10% Off All Services</h4>
                        <p>Exclusive Gold member discount</p>
                    </div>
                    <div class="benefit-card">
                        <div class="benefit-icon">⚡</div>
                        <h4>Priority Booking</h4>
                        <p>Get preferred time slots</p>
                    </div>
                    <div class="benefit-card">
                        <div class="benefit-icon">🎁</div>
                        <h4>Free Services</h4>
                        <p>1 free service per month</p>
                    </div>
                    <div class="benefit-card">
                        <div class="benefit-icon">📞</div>
                        <h4>24/7 Support</h4>
                        <p>Dedicated support line</p>
                    </div>
                </div>
            </div>

            <div class="coupons-section">
                <h3>Available Coupons</h3>
                <div class="coupon-list">
                    <div class="coupon-item">
                        <div class="coupon-details">
                            <h4>GOLD100</h4>
                            <p>₹100 off on services above ₹500</p>
                            <span class="expiry">Valid till Dec 31, 2025</span>
                        </div>
                        <button class="apply-coupon-btn">Apply</button>
                    </div>
                    <div class="coupon-item">
                        <div class="coupon-details">
                            <h4>WELCOME20</h4>
                            <p>20% off on first booking</p>
                            <span class="expiry">Valid till Dec 31, 2025</span>
                        </div>
                        <button class="apply-coupon-btn">Apply</button>
                    </div>
                    <div class="coupon-item">
                        <div class="coupon-details">
                            <h4>FREESHIP</h4>
                            <p>Free convenience fee waiver</p>
                            <span class="expiry">Valid till Dec 31, 2025</span>
                        </div>
                        <button class="apply-coupon-btn">Apply</button>
                    </div>
                </div>
            </div>

            <div class="earn-points-section">
                <h3>Ways to Earn More Points</h3>
                <div class="earn-ways">
                    <div class="earn-item">
                        <span>📱 Refer a friend</span>
                        <span class="earn-points">+500 pts</span>
                    </div>
                    <div class="earn-item">
                        <span>⭐ Write a review</span>
                        <span class="earn-points">+50 pts</span>
                    </div>
                    <div class="earn-item">
                        <span>🛒 Book a service</span>
                        <span class="earn-points">+1 pt per ₹10</span>
                    </div>
                    <div class="earn-item">
                        <span>🎂 Birthday bonus</span>
                        <span class="earn-points">+200 pts</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 10000;
        display: flex;
        justify-content: center;
        align-items: center;
        opacity: 0;
        transition: opacity 0.3s;
        overflow-y: auto;
        padding: 20px;
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);

    const content = modal.querySelector('.rewards-modal-content');
    content.style.cssText = `
        background: #1a1a1a;
        padding: 40px;
        border-radius: 16px;
        position: relative;
        max-width: 700px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
    `;

    content.querySelector('h2').style.cssText = `
        font-size: 28px;
        margin-bottom: 32px;
        color: white;
        text-align: center;
    `;

    const tierProgress = modal.querySelector('.tier-progress');
    tierProgress.style.cssText = `
        background: linear-gradient(135deg, #1e293b, #334155);
        padding: 24px;
        border-radius: 12px;
        margin-bottom: 32px;
        text-align: center;
    `;

    const tierBadgeLarge = modal.querySelector('.tier-badge-large');
    tierBadgeLarge.style.cssText = `
        display: inline-block;
        background: linear-gradient(135deg, #f59e0b, #eab308);
        padding: 8px 24px;
        border-radius: 24px;
        font-size: 16px;
        font-weight: 700;
        color: #1a1a1a;
        margin-bottom: 12px;
    `;

    const pointsDisplayLarge = modal.querySelector('.points-display-large');
    pointsDisplayLarge.style.cssText = `
        margin: 24px 0;
    `;

    const pointsNumberLarge = modal.querySelector('.points-number-large');
    pointsNumberLarge.style.cssText = `
        display: block;
        font-size: 48px;
        font-weight: 700;
        color: #fbbf24;
        margin-bottom: 4px;
    `;

    const progressBar = modal.querySelector('.tier-progress-bar');
    progressBar.style.cssText = `
        width: 100%;
        height: 8px;
        background: #2a2a2a;
        border-radius: 4px;
        margin: 20px 0;
        overflow: hidden;
    `;

    const progressFill = modal.querySelector('.progress-fill');
    progressFill.style.cssText = `
        height: 100%;
        background: linear-gradient(90deg, #f59e0b, #eab308);
        border-radius: 4px;
        transition: width 1s ease;
    `;

    modal.querySelectorAll('h3').forEach(h3 => {
        h3.style.cssText = `
            font-size: 18px;
            margin-bottom: 20px;
            color: white;
        `;
    });

    const benefitsGrid = modal.querySelector('.benefits-grid');
    benefitsGrid.style.cssText = `
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
        margin-bottom: 32px;
    `;

    modal.querySelectorAll('.benefit-card').forEach(card => {
        card.style.cssText = `
            background: #2a2a2a;
            padding: 20px;
            border-radius: 12px;
            text-align: center;
        `;
    });

    modal.querySelectorAll('.benefit-icon').forEach(icon => {
        icon.style.cssText = `
            font-size: 32px;
            margin-bottom: 12px;
        `;
    });

    modal.querySelectorAll('.benefit-card h4').forEach(h4 => {
        h4.style.cssText = `
            color: white;
            font-size: 14px;
            margin-bottom: 8px;
        `;
    });

    modal.querySelectorAll('.benefit-card p').forEach(p => {
        p.style.cssText = `
            color: #9ca3af;
            font-size: 12px;
        `;
    });

    modal.querySelectorAll('.coupon-item').forEach(item => {
        item.style.cssText = `
            background: #2a2a2a;
            padding: 16px;
            border-radius: 12px;
            margin-bottom: 12px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border: 2px dashed #3a3a3a;
        `;
    });

    modal.querySelectorAll('.coupon-details h4').forEach(h4 => {
        h4.style.cssText = `
            color: #a855f7;
            font-size: 16px;
            font-weight: 700;
            margin-bottom: 4px;
        `;
    });

    modal.querySelectorAll('.coupon-details p').forEach(p => {
        p.style.cssText = `
            color: white;
            font-size: 13px;
            margin-bottom: 4px;
        `;
    });

    modal.querySelectorAll('.expiry').forEach(exp => {
        exp.style.cssText = `
            color: #9ca3af;
            font-size: 11px;
        `;
    });

    modal.querySelectorAll('.apply-coupon-btn').forEach(btn => {
        btn.style.cssText = `
            padding: 8px 20px;
            background: linear-gradient(135deg, #7c3aed, #a855f7);
            border: none;
            border-radius: 6px;
            color: white;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
        `;

        btn.addEventListener('click', () => {
            const code = btn.parentElement.querySelector('h4').textContent;
            navigator.clipboard.writeText(code);
            showNotification(`Coupon ${code} copied!`);
        });

        btn.addEventListener('mouseenter', () => {
            btn.style.transform = 'scale(1.05)';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'scale(1)';
        });
    });

    modal.querySelectorAll('.earn-item').forEach(item => {
        item.style.cssText = `
            display: flex;
            justify-content: space-between;
            padding: 12px;
            background: #2a2a2a;
            border-radius: 8px;
            margin-bottom: 8px;
        `;
    });

    modal.querySelectorAll('.earn-points').forEach(pts => {
        pts.style.cssText = `
            color: #10b981;
            font-weight: 600;
        `;
    });

    const closeBtn = modal.querySelector('.close-rewards');
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: #2a2a2a;
        border: none;
        color: #9ca3af;
        cursor: pointer;
        font-size: 18px;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    closeBtn.addEventListener('click', () => {
        modal.style.opacity = '0';
        document.body.style.overflow = '';
        setTimeout(() => modal.remove(), 300);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.opacity = '0';
            document.body.style.overflow = '';
            setTimeout(() => modal.remove(), 300);
        }
    });
}

// Lazy loading images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading
initLazyLoading();

// Booking Modal with Advanced Features
function showBookingModal(serviceName, price) {
    console.log('showBookingModal called with:', serviceName, price);
    const basePrice = parseInt(price.replace(/[^0-9]/g, '')) || 999;
    const modal = document.createElement('div');
    modal.className = 'booking-modal';
    console.log('Modal created:', modal);
    modal.innerHTML = `
        <div class="booking-modal-content">
            <button class="close-booking"><i class="fas fa-times"></i></button>
            <div class="booking-tabs">
                <button class="booking-tab active" data-tab="details">Service Details</button>
                <button class="booking-tab" data-tab="customize">Customize</button>
                <button class="booking-tab" data-tab="professional">Choose Professional</button>
                <button class="booking-tab" data-tab="pricing">Price Breakdown</button>
            </div>
            
            <!-- Tab 1: Service Details -->
            <div class="tab-content active" data-content="details">
                <h2>Book Service</h2>
                <div class="service-detail">
                    <strong>${serviceName}</strong>
                    <span class="modal-price">${price}</span>
                </div>
                <div class="booking-form">
                    <div class="form-group">
                        <label>Select Date</label>
                        <input type="date" class="form-input date-input" min="${new Date().toISOString().split('T')[0]}">
                    </div>
                    <div class="form-group">
                        <label>Select Time</label>
                        <select class="form-input time-input">
                            <option>9:00 AM - 10:00 AM</option>
                            <option>10:00 AM - 11:00 AM</option>
                            <option>11:00 AM - 12:00 PM</option>
                            <option>12:00 PM - 1:00 PM</option>
                            <option>2:00 PM - 3:00 PM</option>
                            <option>3:00 PM - 4:00 PM</option>
                            <option>4:00 PM - 5:00 PM</option>
                            <option>5:00 PM - 6:00 PM</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Your Address</label>
                        <textarea class="form-input address-input" rows="3" placeholder="Enter your complete address"></textarea>
                    </div>
                    <div class="form-group">
                        <label>Phone Number</label>
                        <input type="tel" class="form-input phone-input" placeholder="+91 98765 43210">
                    </div>
                    <div class="form-group">
                        <label>Upload Issue Photos/Videos (Optional)</label>
                        <div class="file-upload-area">
                            <i class="fas fa-cloud-upload-alt"></i>
                            <span>Click to upload or drag and drop</span>
                            <input type="file" multiple accept="image/*,video/*" style="display:none;">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Additional Instructions</label>
                        <textarea class="form-input" rows="2" placeholder="Any specific requirements or notes for the professional"></textarea>
                    </div>
                </div>
            </div>

            <!-- Tab 2: Customize Service -->
            <div class="tab-content" data-content="customize">
                <h2>Customize Your Service</h2>
                <div class="customize-section">
                    <h3>Add/Remove Tasks</h3>
                    <div class="task-list">
                        <label class="task-item">
                            <input type="checkbox" checked>
                            <span>Basic Service (Included)</span>
                            <span class="task-price">Included</span>
                        </label>
                        <label class="task-item">
                            <input type="checkbox" class="addon-check" data-price="200">
                            <span>Deep Cleaning Add-on</span>
                            <span class="task-price">+₹200</span>
                        </label>
                        <label class="task-item">
                            <input type="checkbox" class="addon-check" data-price="150">
                            <span>Express Service (Priority)</span>
                            <span class="task-price">+₹150</span>
                        </label>
                        <label class="task-item">
                            <input type="checkbox" class="addon-check" data-price="100">
                            <span>Weekend Booking</span>
                            <span class="task-price">+₹100</span>
                        </label>
                    </div>
                    
                    <h3 style="margin-top: 24px;">Choose Materials Brand</h3>
                    <div class="brand-selection">
                        <select class="form-input brand-select">
                            <option value="0">Standard (Included)</option>
                            <option value="300">Premium Brand (+₹300)</option>
                            <option value="600">Luxury Brand (+₹600)</option>
                        </select>
                    </div>

                    <div class="warranty-option" style="margin-top: 20px;">
                        <label class="task-item">
                            <input type="checkbox" class="addon-check" data-price="250">
                            <span>Extended Warranty (6 months)</span>
                            <span class="task-price">+₹250</span>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Tab 3: Choose Professional -->
            <div class="tab-content" data-content="professional">
                <h2>Choose Your Professional</h2>
                <div class="professionals-list">
                    ${professionals.map(pro => `
                    <div class="professional-card ${pro.verified ? 'verified-pro' : ''}" data-pro-id="${pro.id}">
                        <div class="pro-header">
                            <img src="${pro.avatar}" alt="${pro.name}">
                            ${pro.verified ? '<div class="verified-badge"><i class="fas fa-check-circle"></i> Verified</div>' : '<div class="unverified-badge"><i class="fas fa-exclamation-circle"></i> Not Verified</div>'}
                        </div>
                        <div class="pro-info">
                            <h4>${pro.name}</h4>
                            <p class="pro-specialization">${pro.specialization}</p>
                            <div class="pro-rating">
                                <span class="rating-badge"><i class="fas fa-star"></i> ${pro.rating}</span>
                                <span class="pro-reviews">(${pro.reviews} reviews)</span>
                            </div>
                            <div class="pro-stats">
                                <span><i class="fas fa-briefcase"></i> ${pro.experience}</span>
                                <span><i class="fas fa-check-double"></i> ${pro.completedJobs} jobs</span>
                            </div>
                            <div class="pro-skills">
                                <span class="skill-badge">⚡ Punctuality: 4.9/5</span>
                                <span class="skill-badge">🎯 Quality: 4.8/5</span>
                                <span class="skill-badge">🤝 Behavior: 5.0/5</span>
                            </div>
                            <div class="pro-badges">
                                ${pro.badges.map(badge => `<span class="badge-tag"><i class="fas fa-award"></i> ${badge}</span>`).join('')}
                            </div>
                            <div class="pro-availability ${pro.availability.includes('Today') ? 'available-now' : ''}">
                                <i class="fas fa-clock"></i> ${pro.availability}
                            </div>
                            <div class="pro-actions">
                                <button class="chat-with-pro-btn" data-pro-id="${pro.id}" data-pro-name="${pro.name}">
                                    <i class="fas fa-comments"></i> Chat Now
                                </button>
                                <button class="select-pro-btn" data-pro="${pro.name}">
                                    <i class="fas fa-check"></i> Select
                                </button>
                            </div>
                        </div>
                    </div>
                    `).join('')}
                </div>
                <div class="chat-info">
                    <i class="fas fa-info-circle"></i>
                    <p>Chat with professionals before booking to discuss your requirements, clarify doubts, and get personalized quotes!</p>
                </div>
            </div>

            <!-- Tab 4: Price Breakdown -->
            <div class="tab-content" data-content="pricing">
                <h2>Price Breakdown</h2>
                <div class="price-calculator">
                    <div class="price-row">
                        <span>Base Service Price</span>
                        <span class="price-value base-price">₹${basePrice}</span>
                    </div>
                    <div class="price-row addon-prices"></div>
                    <div class="price-row">
                        <span>Platform Fee</span>
                        <span class="price-value">₹49</span>
                    </div>
                    <div class="price-row">
                        <span>GST (18%)</span>
                        <span class="price-value gst-price">₹${Math.round(basePrice * 0.18)}</span>
                    </div>
                    <div class="price-row loyalty-discount" style="display:none;">
                        <span>🎁 Loyalty Discount</span>
                        <span class="price-value discount-amount" style="color: #10b981;">-₹100</span>
                    </div>
                    <div class="price-row total-row">
                        <strong>Total Amount</strong>
                        <strong class="total-price">₹${basePrice + 49 + Math.round(basePrice * 0.18)}</strong>
                    </div>
                </div>
                
                <div class="loyalty-section">
                    <h3>Your Rewards</h3>
                    <div class="loyalty-card">
                        <div class="tier-badge gold">🏆 Gold Member</div>
                        <div class="points-info">
                            <div class="points-display">
                                <span class="points-number">2,450</span>
                                <span class="points-label">Reward Points</span>
                            </div>
                            <div class="points-earn">
                                <span>Earn ${Math.round(basePrice / 10)} points with this booking</span>
                            </div>
                        </div>
                        <div class="available-coupons">
                            <button class="coupon-btn">
                                <i class="fas fa-ticket-alt"></i> Apply Coupon (3 available)
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="modal-actions">
                <button class="confirm-booking-btn">Proceed to Payment</button>
            </div>
        </div>
    `;

    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 10000;
        display: flex;
        justify-content: center;
        align-items: center;
        opacity: 0;
        transition: opacity 0.3s;
        overflow-y: auto;
        padding: 20px;
    `;

    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
        modal.style.opacity = '1';
    }, 10);

    const content = modal.querySelector('.booking-modal-content');
    content.style.cssText = `
        background: #1a1a1a;
        padding: 32px;
        border-radius: 16px;
        position: relative;
        max-width: 700px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
    `;

    // Style booking tabs
    const tabsContainer = modal.querySelector('.booking-tabs');
    tabsContainer.style.cssText = `
        display: flex;
        gap: 8px;
        margin-bottom: 24px;
        border-bottom: 2px solid #2a2a2a;
        overflow-x: auto;
    `;

    modal.querySelectorAll('.booking-tab').forEach(tab => {
        tab.style.cssText = `
            padding: 12px 20px;
            background: none;
            border: none;
            color: #9ca3af;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            border-bottom: 2px solid transparent;
            margin-bottom: -2px;
            transition: all 0.3s;
            white-space: nowrap;
        `;
        
        if (tab.classList.contains('active')) {
            tab.style.color = '#a855f7';
            tab.style.borderBottomColor = '#a855f7';
        }
    });

    // Tab switching functionality
    modal.querySelectorAll('.booking-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            modal.querySelectorAll('.booking-tab').forEach(t => {
                t.classList.remove('active');
                t.style.color = '#9ca3af';
                t.style.borderBottomColor = 'transparent';
            });
            modal.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            tab.style.color = '#a855f7';
            tab.style.borderBottomColor = '#a855f7';
            
            const targetContent = modal.querySelector(`[data-content="${tab.dataset.tab}"]`);
            targetContent.classList.add('active');
        });
    });

    // Style tab contents
    modal.querySelectorAll('.tab-content').forEach(tc => {
        tc.style.cssText = `
            display: none;
        `;
        if (tc.classList.contains('active')) {
            tc.style.display = 'block';
        }
    });

    modal.querySelectorAll('h2').forEach(h2 => {
        h2.style.cssText = `
            font-size: 24px;
            margin-bottom: 24px;
            color: white;
        `;
    });

    modal.querySelectorAll('h3').forEach(h3 => {
        h3.style.cssText = `
            font-size: 16px;
            margin-bottom: 16px;
            color: white;
            font-weight: 600;
        `;
    });

    const bookingDetails = modal.querySelector('.booking-details');
    if (bookingDetails) {
        bookingDetails.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 24px;
        `;
    }

    // File upload area styling
    const fileUploadArea = modal.querySelector('.file-upload-area');
    if (fileUploadArea) {
        fileUploadArea.style.cssText = `
            border: 2px dashed #3a3a3a;
            border-radius: 8px;
            padding: 24px;
            text-align: center;
            cursor: pointer;
            transition: all 0.3s;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            color: #9ca3af;
        `;
        
        fileUploadArea.addEventListener('click', () => {
            fileUploadArea.querySelector('input[type="file"]').click();
        });
        
        fileUploadArea.addEventListener('mouseenter', () => {
            fileUploadArea.style.borderColor = '#a855f7';
            fileUploadArea.style.background = '#2a2a2a';
        });
        
        fileUploadArea.addEventListener('mouseleave', () => {
            fileUploadArea.style.borderColor = '#3a3a3a';
            fileUploadArea.style.background = 'transparent';
        });

        fileUploadArea.querySelector('i').style.fontSize = '32px';
    }

    // Task list styling
    modal.querySelectorAll('.task-item').forEach(item => {
        item.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 12px;
            background: #2a2a2a;
            border-radius: 8px;
            margin-bottom: 8px;
            cursor: pointer;
            transition: background 0.3s;
        `;
        
        item.addEventListener('mouseenter', () => {
            item.style.background = '#3a3a3a';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.background = '#2a2a2a';
        });
    });

    modal.querySelectorAll('.task-price').forEach(price => {
        price.style.cssText = `
            color: #a855f7;
            font-weight: 600;
            font-size: 14px;
        `;
    });

    const serviceDetail = modal.querySelector('.service-detail');
    if (serviceDetail) {
        serviceDetail.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 16px;
            background: #2a2a2a;
            border-radius: 8px;
        `;

        serviceDetail.querySelector('strong').style.cssText = `
            color: white;
            font-size: 16px;
        `;

        serviceDetail.querySelector('.modal-price').style.cssText = `
            color: #a855f7;
            font-size: 18px;
            font-weight: 600;
        `;
    }

    // Professionals list styling
    modal.querySelectorAll('.professional-card').forEach(card => {
        card.style.cssText = `
            background: #2a2a2a;
            border-radius: 12px;
            padding: 16px;
            margin-bottom: 16px;
            display: flex;
            gap: 16px;
            transition: all 0.3s;
        `;
        
        card.addEventListener('mouseenter', () => {
            card.style.background = '#3a3a3a';
            card.style.transform = 'translateX(4px)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.background = '#2a2a2a';
            card.style.transform = 'translateX(0)';
        });

        const img = card.querySelector('img');
        img.style.cssText = `
            width: 80px;
            height: 80px;
            border-radius: 50%;
            object-fit: cover;
        `;
    });

    modal.querySelectorAll('.pro-info h4').forEach(h4 => {
        h4.style.cssText = `
            color: white;
            font-size: 16px;
            margin-bottom: 8px;
        `;
    });

    modal.querySelectorAll('.pro-rating').forEach(rating => {
        rating.style.cssText = `
            display: flex;
            gap: 12px;
            margin-bottom: 12px;
            align-items: center;
        `;
    });

    modal.querySelectorAll('.rating-badge').forEach(badge => {
        badge.style.cssText = `
            background: linear-gradient(135deg, #7c3aed, #a855f7);
            padding: 4px 8px;
            border-radius: 6px;
            font-size: 12px;
            font-weight: 600;
        `;
    });

    modal.querySelectorAll('.pro-jobs').forEach(jobs => {
        jobs.style.cssText = `
            color: #9ca3af;
            font-size: 12px;
        `;
    });

    modal.querySelectorAll('.pro-skills').forEach(skills => {
        skills.style.cssText = `
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-bottom: 12px;
        `;
    });

    modal.querySelectorAll('.skill-badge').forEach(badge => {
        badge.style.cssText = `
            background: #1a1a1a;
            padding: 4px 8px;
            border-radius: 6px;
            font-size: 11px;
            color: #d1d5db;
        `;
    });

    modal.querySelectorAll('.pro-certificates').forEach(certs => {
        certs.style.cssText = `
            display: flex;
            gap: 8px;
            margin-bottom: 12px;
        `;
    });

    modal.querySelectorAll('.cert-badge').forEach(badge => {
        badge.style.cssText = `
            background: #065f46;
            color: #10b981;
            padding: 4px 8px;
            border-radius: 6px;
            font-size: 11px;
            font-weight: 500;
        `;
    });

    modal.querySelectorAll('.select-pro-btn').forEach(btn => {
        btn.style.cssText = `
            padding: 8px 16px;
            background: #2a2a2a;
            border: 1px solid #3a3a3a;
            border-radius: 6px;
            color: white;
            cursor: pointer;
            font-size: 13px;
            font-weight: 500;
            transition: all 0.3s;
        `;
        
        btn.addEventListener('click', () => {
            modal.querySelectorAll('.select-pro-btn').forEach(b => {
                b.textContent = 'Select';
                b.style.background = '#2a2a2a';
                b.style.borderColor = '#3a3a3a';
            });
            btn.textContent = 'Selected ✓';
            btn.style.background = 'linear-gradient(135deg, #7c3aed, #a855f7)';
            btn.style.borderColor = '#a855f7';
            showNotification(`${btn.dataset.pro} selected!`);
        });
        
        btn.addEventListener('mouseenter', () => {
            if (btn.textContent === 'Select') {
                btn.style.background = '#3a3a3a';
            }
        });
        
        btn.addEventListener('mouseleave', () => {
            if (btn.textContent === 'Select') {
                btn.style.background = '#2a2a2a';
            }
        });
    });

    // Chat with professional buttons
    modal.querySelectorAll('.chat-with-pro-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const proId = parseInt(btn.dataset.proId);
            const proName = btn.dataset.proName;
            showChatModal(proId, proName);
        });
    });

    // Start chat button (fallback)
    const startChatBtn = modal.querySelector('.start-chat-btn');
    if (startChatBtn) {
        startChatBtn.style.cssText = `
            width: 100%;
            padding: 14px;
            background: linear-gradient(135deg, #059669, #10b981);
            border: none;
            border-radius: 8px;
            color: white;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            margin-top: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: all 0.3s;
        `;
        
        startChatBtn.addEventListener('click', () => {
            showChatModal();
        });
        
        startChatBtn.addEventListener('mouseenter', () => {
            startChatBtn.style.transform = 'translateY(-2px)';
            startChatBtn.style.boxShadow = '0 4px 16px rgba(16, 185, 129, 0.4)';
        });
        
        startChatBtn.addEventListener('mouseleave', () => {
            startChatBtn.style.transform = 'translateY(0)';
            startChatBtn.style.boxShadow = 'none';
        });
    }

    modal.querySelectorAll('.form-group').forEach(group => {
        group.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 8px;
        `;
    });

    modal.querySelectorAll('label:not(.task-item)').forEach(label => {
        label.style.cssText = `
            color: #9ca3af;
            font-size: 14px;
            font-weight: 500;
        `;
    });

    modal.querySelectorAll('.form-input').forEach(input => {
        input.style.cssText = `
            background: #2a2a2a;
            border: 1px solid #3a3a3a;
            border-radius: 8px;
            padding: 12px;
            color: white;
            font-size: 14px;
            font-family: 'Inter', sans-serif;
        `;
    });

    // Price calculator styling
    modal.querySelectorAll('.price-row').forEach(row => {
        row.style.cssText = `
            display: flex;
            justify-content: space-between;
            padding: 12px 0;
            border-bottom: 1px solid #2a2a2a;
            color: #d1d5db;
        `;
    });

    const totalRow = modal.querySelector('.total-row');
    if (totalRow) {
        totalRow.style.cssText = `
            display: flex;
            justify-content: space-between;
            padding: 16px 0;
            border-bottom: none;
            border-top: 2px solid #a855f7;
            color: white;
            font-size: 18px;
            margin-top: 8px;
        `;
    }

    // Loyalty card styling
    const loyaltyCard = modal.querySelector('.loyalty-card');
    if (loyaltyCard) {
        loyaltyCard.style.cssText = `
            background: linear-gradient(135deg, #1e293b, #334155);
            border-radius: 12px;
            padding: 20px;
            margin-top: 16px;
        `;
    }

    const tierBadge = modal.querySelector('.tier-badge');
    if (tierBadge) {
        tierBadge.style.cssText = `
            display: inline-block;
            background: linear-gradient(135deg, #f59e0b, #eab308);
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 13px;
            font-weight: 600;
            margin-bottom: 16px;
        `;
    }

    const pointsInfo = modal.querySelector('.points-info');
    if (pointsInfo) {
        pointsInfo.style.cssText = `
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
        `;
    }

    const pointsDisplay = modal.querySelector('.points-display');
    if (pointsDisplay) {
        pointsDisplay.style.cssText = `
            display: flex;
            flex-direction: column;
        `;
    }

    const pointsNumber = modal.querySelector('.points-number');
    if (pointsNumber) {
        pointsNumber.style.cssText = `
            font-size: 32px;
            font-weight: 700;
            color: #fbbf24;
        `;
    }

    const pointsLabel = modal.querySelector('.points-label');
    if (pointsLabel) {
        pointsLabel.style.cssText = `
            font-size: 12px;
            color: #9ca3af;
        `;
    }

    const pointsEarn = modal.querySelector('.points-earn');
    if (pointsEarn) {
        pointsEarn.style.cssText = `
            color: #10b981;
            font-size: 13px;
        `;
    }

    const couponBtn = modal.querySelector('.coupon-btn');
    if (couponBtn) {
        couponBtn.style.cssText = `
            width: 100%;
            padding: 12px;
            background: #2a2a2a;
            border: 1px solid #3a3a3a;
            border-radius: 8px;
            color: white;
            cursor: pointer;
            font-size: 14px;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            transition: all 0.3s;
        `;
        
        couponBtn.addEventListener('click', () => {
            showCouponModal();
        });
        
        couponBtn.addEventListener('mouseenter', () => {
            couponBtn.style.background = '#3a3a3a';
        });
        
        couponBtn.addEventListener('mouseleave', () => {
            couponBtn.style.background = '#2a2a2a';
        });
    }

    // Dynamic price calculation
    let totalPrice = basePrice;
    
    modal.querySelectorAll('.addon-check').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            updateTotalPrice();
        });
    });

    const brandSelect = modal.querySelector('.brand-select');
    if (brandSelect) {
        brandSelect.addEventListener('change', () => {
            updateTotalPrice();
        });
    }

    function updateTotalPrice() {
        let addonTotal = 0;
        const addonPricesDiv = modal.querySelector('.addon-prices');
        addonPricesDiv.innerHTML = '';
        
        modal.querySelectorAll('.addon-check:checked').forEach(checkbox => {
            const price = parseInt(checkbox.dataset.price);
            addonTotal += price;
            const addonName = checkbox.parentElement.querySelector('span').textContent;
            const row = document.createElement('div');
            row.className = 'price-row';
            row.innerHTML = `<span>${addonName}</span><span class="price-value">₹${price}</span>`;
            row.style.cssText = `
                display: flex;
                justify-content: space-between;
                padding: 12px 0;
                border-bottom: 1px solid #2a2a2a;
                color: #d1d5db;
            `;
            addonPricesDiv.appendChild(row);
        });

        const brandPrice = parseInt(brandSelect ? brandSelect.value : 0);
        if (brandPrice > 0) {
            addonTotal += brandPrice;
            const row = document.createElement('div');
            row.className = 'price-row';
            row.innerHTML = `<span>Premium Brand</span><span class="price-value">₹${brandPrice}</span>`;
            row.style.cssText = `
                display: flex;
                justify-content: space-between;
                padding: 12px 0;
                border-bottom: 1px solid #2a2a2a;
                color: #d1d5db;
            `;
            addonPricesDiv.appendChild(row);
        }

        const subtotal = basePrice + addonTotal;
        const gst = Math.round(subtotal * 0.18);
        const total = subtotal + 49 + gst;
        
        modal.querySelector('.base-price').textContent = `₹${basePrice}`;
        modal.querySelector('.gst-price').textContent = `₹${gst}`;
        modal.querySelector('.total-price').textContent = `₹${total}`;
        
        // Update points earn
        const pointsEarnSpan = modal.querySelector('.points-earn span');
        if (pointsEarnSpan) {
            pointsEarnSpan.textContent = `Earn ${Math.round(total / 10)} points with this booking`;
        }
    }

    updateTotalPrice();

    const modalActions = modal.querySelector('.modal-actions');
    if (modalActions) {
        modalActions.style.cssText = `
            margin-top: 24px;
            padding-top: 20px;
            border-top: 1px solid #2a2a2a;
        `;
    }

    const confirmBtn = modal.querySelector('.confirm-booking-btn');
    confirmBtn.style.cssText = `
        width: 100%;
        padding: 16px 24px;
        background: linear-gradient(135deg, #7c3aed, #a855f7);
        border: none;
        border-radius: 8px;
        color: white;
        font-size: 16px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s;
    `;

    const closeBtn = modal.querySelector('.close-booking');
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 20px;
        background: #2a2a2a;
        border: none;
        color: #9ca3af;
        cursor: pointer;
        font-size: 18px;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s;
    `;

    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.background = '#3a3a3a';
        closeBtn.style.color = '#ffffff';
    });

    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.background = '#2a2a2a';
        closeBtn.style.color = '#9ca3af';
    });

    function closeModal() {
        modal.style.opacity = '0';
        document.body.style.overflow = '';
        setTimeout(() => modal.remove(), 300);
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    confirmBtn.addEventListener('click', () => {
        showNotification('Booking confirmed! Redirecting to payment...');
        setTimeout(() => {
            closeModal();
            showPaymentModal();
        }, 1500);
    });

    confirmBtn.addEventListener('mouseenter', () => {
        confirmBtn.style.transform = 'translateY(-2px)';
        confirmBtn.style.boxShadow = '0 4px 16px rgba(168, 85, 247, 0.4)';
    });

    confirmBtn.addEventListener('mouseleave', () => {
        confirmBtn.style.transform = 'translateY(0)';
        confirmBtn.style.boxShadow = 'none';
    });
}

// Chat Modal Function
function showChatModal(proId = 1, proName = 'Rajesh Kumar') {
    const pro = professionals.find(p => p.id === proId) || professionals[0];
    const chatModal = document.createElement('div');
    chatModal.className = 'chat-modal';
    chatModal.innerHTML = `
        <div class="chat-modal-content">
            <div class="chat-header">
                <div class="chat-pro-info">
                    <img src="${pro.avatar}" alt="${pro.name}">
                    <div>
                        <h4>
                            ${pro.name} 
                            ${pro.verified ? '<span class="verified-pro-badge"><i class="fas fa-shield-check"></i> Verified</span>' : '<span class="unverified-pro-badge"><i class="fas fa-exclamation-triangle"></i> Not Verified</span>'}
                        </h4>
                        <span class="status-online">● Online • ${pro.experience} experience</span>
                    </div>
                </div>
                <button class="close-chat"><i class="fas fa-times"></i></button>
            </div>
            <div class="chat-messages">
                <div class="message received">
                    <p>Hello! I'm ${pro.name}. How can I help you today?</p>
                    <span class="message-time">Just now</span>
                </div>
                <div class="message received">
                    <p>I have ${pro.experience} of experience in ${pro.specialization}. Please share photos of the area that needs service, and I'll provide you with an accurate quote.</p>
                    <span class="message-time">Just now</span>
                </div>
                <div class="pro-quick-info">
                    <div><i class="fas fa-star"></i> ${pro.rating} Rating</div>
                    <div><i class="fas fa-briefcase"></i> ${pro.completedJobs} Jobs Completed</div>
                    ${pro.verified ? '<div><i class="fas fa-shield-alt"></i> Background Verified</div>' : ''}
                </div>
            </div>
            <div class="chat-input-area">
                <button class="attach-btn" title="Attach file"><i class="fas fa-paperclip"></i></button>
                <button class="camera-btn" title="Send photo"><i class="fas fa-camera"></i></button>
                <input type="text" placeholder="Type your message..." class="chat-input">
                <button class="send-btn"><i class="fas fa-paper-plane"></i></button>
            </div>
        </div>
    `;

    chatModal.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        z-index: 10001;
        width: 380px;
        height: 500px;
        border-radius: 16px;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s;
    `;

    document.body.appendChild(chatModal);

    setTimeout(() => {
        chatModal.style.opacity = '1';
        chatModal.style.transform = 'translateY(0)';
    }, 10);

    const content = chatModal.querySelector('.chat-modal-content');
    content.style.cssText = `
        background: #1a1a1a;
        height: 100%;
        display: flex;
        flex-direction: column;
        border-radius: 16px;
        overflow: hidden;
    `;

    const header = chatModal.querySelector('.chat-header');
    header.style.cssText = `
        background: linear-gradient(135deg, #7c3aed, #a855f7);
        padding: 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    `;

    const proInfo = chatModal.querySelector('.chat-pro-info');
    proInfo.style.cssText = `
        display: flex;
        gap: 12px;
        align-items: center;
    `;

    proInfo.querySelector('img').style.cssText = `
        width: 40px;
        height: 40px;
        border-radius: 50%;
    `;

    proInfo.querySelector('h4').style.cssText = `
        color: white;
        font-size: 15px;
        margin-bottom: 2px;
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
    `;

    const verifiedBadge = chatModal.querySelector('.verified-pro-badge');
    if (verifiedBadge) {
        verifiedBadge.style.cssText = `
            background: #10b981;
            color: white;
            padding: 3px 8px;
            border-radius: 12px;
            font-size: 10px;
            font-weight: 700;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            box-shadow: 0 2px 8px rgba(16, 185, 129, 0.4);
        `;
    }

    const unverifiedBadge = chatModal.querySelector('.unverified-pro-badge');
    if (unverifiedBadge) {
        unverifiedBadge.style.cssText = `
            background: #ef4444;
            color: white;
            padding: 3px 8px;
            border-radius: 12px;
            font-size: 10px;
            font-weight: 700;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        `;
    }

    const statusOnline = chatModal.querySelector('.status-online');
    statusOnline.style.cssText = `
        color: #10b981;
        font-size: 12px;
    `;

    const closeChat = chatModal.querySelector('.close-chat');
    closeChat.style.cssText = `
        background: rgba(255, 255, 255, 0.2);
        border: none;
        color: white;
        width: 32px;
        height: 32px;
        border-radius: 50%;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
    `;

    closeChat.addEventListener('click', () => {
        chatModal.style.opacity = '0';
        chatModal.style.transform = 'translateY(20px)';
        setTimeout(() => chatModal.remove(), 300);
    });

    const messages = chatModal.querySelector('.chat-messages');
    messages.style.cssText = `
        flex: 1;
        padding: 16px;
        overflow-y: auto;
        background: #0a0a0a;
    `;

    chatModal.querySelectorAll('.message').forEach(msg => {
        msg.style.cssText = `
            max-width: 80%;
            margin-bottom: 12px;
            padding: 10px 14px;
            border-radius: 12px;
            background: #2a2a2a;
            color: white;
        `;

        if (msg.classList.contains('received')) {
            msg.style.marginRight = 'auto';
        } else {
            msg.style.marginLeft = 'auto';
            msg.style.background = 'linear-gradient(135deg, #7c3aed, #a855f7)';
        }
    });

    chatModal.querySelectorAll('.message-time').forEach(time => {
        time.style.cssText = `
            font-size: 10px;
            color: #9ca3af;
            display: block;
            margin-top: 4px;
        `;
    });

    const inputArea = chatModal.querySelector('.chat-input-area');
    inputArea.style.cssText = `
        padding: 12px;
        background: #1a1a1a;
        border-top: 1px solid #2a2a2a;
        display: flex;
        gap: 8px;
        align-items: center;
    `;

    const chatInput = chatModal.querySelector('.chat-input');
    chatInput.style.cssText = `
        flex: 1;
        background: #2a2a2a;
        border: none;
        padding: 10px 12px;
        border-radius: 20px;
        color: white;
        font-size: 14px;
    `;

    // Create hidden file input for image upload
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*,video/*';
    fileInput.multiple = true;
    fileInput.style.display = 'none';
    chatModal.appendChild(fileInput);

    // Handle image upload
    const handleImageUpload = (files) => {
        Array.from(files).forEach(file => {
            if (file.type.startsWith('image/') || file.type.startsWith('video/')) {
                const reader = new FileReader();
                reader.onload = (e) => {
                    // Show uploaded image in chat
                    const imgMsg = document.createElement('div');
                    imgMsg.className = 'message sent';
                    imgMsg.innerHTML = `
                        <div class="image-message">
                            <img src="${e.target.result}" alt="Uploaded" style="max-width: 200px; max-height: 200px; border-radius: 8px; display: block; border: 2px solid rgba(168, 85, 247, 0.5);">
                            <p style="margin-top: 8px; font-size: 13px;">Here's the issue I'm facing</p>
                        </div>
                        <span class="message-time">Just now</span>
                    `;
                    imgMsg.style.cssText = `
                        max-width: 80%;
                        margin-bottom: 12px;
                        padding: 10px 14px;
                        border-radius: 12px;
                        margin-left: auto;
                        background: linear-gradient(135deg, #7c3aed, #a855f7);
                        color: white;
                    `;
                    imgMsg.querySelector('.message-time').style.cssText = `
                        font-size: 10px;
                        color: rgba(255, 255, 255, 0.7);
                        display: block;
                        margin-top: 4px;
                    `;
                    messages.appendChild(imgMsg);
                    messages.scrollTop = messages.scrollHeight;

                    // Show typing indicator
                    setTimeout(() => {
                        const typing = document.createElement('div');
                        typing.className = 'typing-indicator';
                        typing.innerHTML = `
                            <div class="typing-dots" style="display: flex; gap: 4px;">
                                <span style="width: 8px; height: 8px; background: #9ca3af; border-radius: 50%; animation: typing 1.4s infinite;"></span>
                                <span style="width: 8px; height: 8px; background: #9ca3af; border-radius: 50%; animation: typing 1.4s infinite 0.2s;"></span>
                                <span style="width: 8px; height: 8px; background: #9ca3af; border-radius: 50%; animation: typing 1.4s infinite 0.4s;"></span>
                            </div>
                        `;
                        typing.style.cssText = `
                            max-width: 60px;
                            margin-bottom: 12px;
                            padding: 12px 16px;
                            border-radius: 12px;
                            background: #2a2a2a;
                        `;
                        messages.appendChild(typing);
                        messages.scrollTop = messages.scrollHeight;

                        // Professional's diagnosis response
                        setTimeout(() => {
                            typing.remove();
                            const diagnosis = document.createElement('div');
                            diagnosis.className = 'message received diagnosis-message';
                            diagnosis.innerHTML = `
                                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid #3a3a3a; color: #a855f7;">
                                    <i class="fas fa-search"></i>
                                    <strong>Issue Diagnosis</strong>
                                </div>
                                <p>I've analyzed the image. Based on what I see, this requires professional attention.</p>
                                <div style="background: #1a1a1a; border-radius: 8px; padding: 12px; margin: 12px 0;">
                                    <div style="display: flex; align-items: center; gap: 10px; padding: 8px 0; font-size: 13px;">
                                        <i class="fas fa-exclamation-triangle" style="color: #fbbf24;"></i>
                                        <span><strong>Issue Type:</strong> Requires professional service</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; padding: 8px 0; font-size: 13px;">
                                        <i class="fas fa-clock" style="color: #3b82f6;"></i>
                                        <span><strong>Estimated Time:</strong> 1-2 hours</span>
                                    </div>
                                    <div style="display: flex; align-items: center; gap: 10px; padding: 8px 0; font-size: 13px;">
                                        <i class="fas fa-rupee-sign" style="color: #a855f7;"></i>
                                        <span><strong>Estimated Cost:</strong> ₹${Math.floor(Math.random() * 1000) + 500} - ₹${Math.floor(Math.random() * 1500) + 1000}</span>
                                    </div>
                                </div>
                                <p style="margin-top: 12px;">I'm available today to fix this. Would you like to proceed with the booking?</p>
                                <div style="display: flex; gap: 8px; margin-top: 12px;">
                                    <button class="quick-book-btn" style="flex: 1; padding: 8px 12px; background: linear-gradient(135deg, #7c3aed, #a855f7); border: none; border-radius: 6px; color: white; font-size: 12px; cursor: pointer; font-weight: 600;">
                                        <i class="fas fa-check"></i> Book Now
                                    </button>
                                    <button class="ask-more-btn" style="flex: 1; padding: 8px 12px; background: #2a2a2a; border: 1px solid #3a3a3a; border-radius: 6px; color: white; font-size: 12px; cursor: pointer; font-weight: 600;">
                                        <i class="fas fa-question"></i> Ask More
                                    </button>
                                </div>
                                <span class="message-time">Just now</span>
                            `;
                            diagnosis.style.cssText = `
                                max-width: 85%;
                                margin-bottom: 12px;
                                padding: 14px;
                                border-radius: 12px;
                                background: #2a2a2a;
                                color: white;
                                border: 2px solid #a855f7;
                            `;
                            diagnosis.querySelector('.message-time').style.cssText = `
                                font-size: 10px;
                                color: #9ca3af;
                                display: block;
                                margin-top: 8px;
                            `;

                            const quickBook = diagnosis.querySelector('.quick-book-btn');
                            const askMore = diagnosis.querySelector('.ask-more-btn');

                            quickBook.addEventListener('click', () => {
                                showNotification('✅ Proceeding to booking...');
                                setTimeout(() => {
                                    chatModal.remove();
                                }, 500);
                            });

                            askMore.addEventListener('click', () => {
                                chatInput.focus();
                                showNotification('💬 Feel free to ask any questions!');
                            });

                            messages.appendChild(diagnosis);
                            messages.scrollTop = messages.scrollHeight;
                        }, 2500);
                    }, 1000);
                };
                reader.readAsDataURL(file);
            }
        });
    };

    chatModal.querySelectorAll('.attach-btn, .camera-btn, .send-btn').forEach(btn => {
        btn.style.cssText = `
            width: 36px;
            height: 36px;
            border-radius: 50%;
            border: none;
            background: #2a2a2a;
            color: #9ca3af;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s;
        `;

        btn.addEventListener('mouseenter', () => {
            btn.style.background = '#3a3a3a';
            btn.style.color = '#ffffff';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.background = '#2a2a2a';
            btn.style.color = '#9ca3af';
        });
    });

    // Attach button - click to select files
    const attachBtn = chatModal.querySelector('.attach-btn');
    attachBtn.addEventListener('click', () => {
        fileInput.click();
    });

    // Camera button - also opens file picker
    const cameraBtn = chatModal.querySelector('.camera-btn');
    cameraBtn.addEventListener('click', () => {
        fileInput.click();
    });

    // File input change event
    fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files.length > 0) {
            handleImageUpload(e.target.files);
            fileInput.value = ''; // Reset input
        }
    });

    const sendBtn = chatModal.querySelector('.send-btn');
    sendBtn.style.background = 'linear-gradient(135deg, #7c3aed, #a855f7)';
    sendBtn.style.color = 'white';

    sendBtn.addEventListener('click', () => {
        if (chatInput.value.trim()) {
            const newMsg = document.createElement('div');
            newMsg.className = 'message sent';
            newMsg.innerHTML = `
                <p>${chatInput.value}</p>
                <span class="message-time">Just now</span>
            `;
            newMsg.style.cssText = `
                max-width: 80%;
                margin-bottom: 12px;
                margin-left: auto;
                padding: 10px 14px;
                border-radius: 12px;
                background: linear-gradient(135deg, #7c3aed, #a855f7);
                color: white;
            `;
            newMsg.querySelector('.message-time').style.cssText = `
                font-size: 10px;
                color: rgba(255, 255, 255, 0.7);
                display: block;
                margin-top: 4px;
            `;
            messages.appendChild(newMsg);
            messages.scrollTop = messages.scrollHeight;
            chatInput.value = '';
            
            // Simulate response
            setTimeout(() => {
                const response = document.createElement('div');
                response.className = 'message received';
                response.innerHTML = `
                    <p>Thank you for sharing. I'll review and get back to you shortly.</p>
                    <span class="message-time">Just now</span>
                `;
                response.style.cssText = `
                    max-width: 80%;
                    margin-bottom: 12px;
                    padding: 10px 14px;
                    border-radius: 12px;
                    background: #2a2a2a;
                    color: white;
                `;
                response.querySelector('.message-time').style.cssText = `
                    font-size: 10px;
                    color: #9ca3af;
                    display: block;
                    margin-top: 4px;
                `;
                messages.appendChild(response);
                messages.scrollTop = messages.scrollHeight;
            }, 1000);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendBtn.click();
        }
    });
}

// Coupon Modal Function
function showCouponModal() {
    showNotification('3 coupons available! Select one to apply discount.');
}

// Payment Modal Function
function showPaymentModal() {
    showNotification('Payment gateway integration - Coming soon!');
}

// Add intersection observer for scroll animations
function initScrollAnimations() {
    const sections = document.querySelectorAll('section');
    
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'all 0.6s ease-out';
        sectionObserver.observe(section);
    });
}

// Initialize scroll animations after a short delay
setTimeout(initScrollAnimations, 100);

// Price Calculator Functionality
const serviceDatabase = {
    cleaning: [
        { 
            name: 'Bathroom Cleaning', 
            basePrice: 349, 
            description: 'Deep cleaning of 1 bathroom',
            materials: {
                'Basic': 0,
                'Premium (Eco-friendly)': 150,
                'Luxury (Disinfectant)': 250
            },
            brands: {
                'Standard Products': 0,
                'Harpic Professional': 100,
                'Dettol Premium': 180
            }
        },
        { 
            name: 'Kitchen Cleaning', 
            basePrice: 599, 
            description: 'Complete kitchen deep cleaning',
            materials: {
                'Basic': 0,
                'Premium (Organic)': 200,
                'Luxury (Anti-bacterial)': 350
            },
            brands: {
                'Standard Products': 0,
                'Vim Professional': 150,
                'Mr. Muscle Premium': 250
            }
        },
        { 
            name: 'Full Home Cleaning', 
            basePrice: 1499, 
            description: '2BHK deep cleaning',
            materials: {
                'Basic': 0,
                'Premium': 500,
                'Luxury': 800
            },
            brands: {
                'Standard': 0,
                'Premium Branded': 400,
                'Luxury Imported': 700
            }
        },
        { 
            name: 'Sofa Cleaning', 
            basePrice: 799, 
            description: '3 seater sofa cleaning',
            materials: {
                'Dry Cleaning': 0,
                'Foam Cleaning': 200,
                'Steam Cleaning': 400
            },
            brands: {
                'Basic': 0,
                'Scotchgard Protection': 300,
                'Premium Anti-stain': 500
            }
        },
        { 
            name: 'Carpet Cleaning', 
            basePrice: 499, 
            description: 'Per carpet cleaning',
            materials: {
                'Vacuum Only': 0,
                'Shampoo Wash': 150,
                'Deep Steam': 300
            },
            brands: {
                'Standard': 0,
                'Vanish Professional': 200
            }
        },
        { 
            name: 'Bathroom & Kitchen Combo', 
            basePrice: 899, 
            description: '2 bathrooms + kitchen',
            materials: {
                'Basic': 0,
                'Premium': 300,
                'Luxury': 500
            },
            brands: {
                'Standard': 0,
                'Branded Premium': 350
            }
        }
    ],
    salon: [
        { 
            name: 'Hair Cut & Styling', 
            basePrice: 299, 
            description: 'Professional haircut',
            materials: {
                'Basic Cut': 0,
                'Styling with Blow Dry': 150,
                'Premium with Treatment': 300
            },
            brands: {
                'Standard Products': 0,
                'Loreal Professional': 200,
                'Schwarzkopf Premium': 350
            }
        },
        { 
            name: 'Hair Color', 
            basePrice: 1299, 
            description: 'Root touch-up or full color',
            materials: {
                'Semi-permanent': 0,
                'Permanent': 400,
                'Ammonia-free': 700
            },
            brands: {
                'Standard': 0,
                'Loreal': 500,
                'Schwarzkopf': 700,
                'Wella Professionals': 900
            }
        },
        { 
            name: 'Facial & Cleanup', 
            basePrice: 799, 
            description: 'Glow facial with cleanup',
            materials: {
                'Basic Facial': 0,
                'Gold Facial': 400,
                'Diamond Facial': 800
            },
            brands: {
                'Standard': 0,
                'VLCC': 300,
                'Olay': 500,
                'Lakme Absolute': 700
            }
        },
        { 
            name: 'Manicure & Pedicure', 
            basePrice: 699, 
            description: 'Complete hand & foot care',
            materials: {
                'Regular': 0,
                'Gel Polish': 300,
                'Acrylic': 600
            },
            brands: {
                'Standard': 0,
                'OPI': 400,
                'Essie Premium': 600
            }
        },
        { 
            name: 'Waxing Full Body', 
            basePrice: 1499, 
            description: 'Full body waxing service',
            materials: {
                'Honey Wax': 0,
                'Chocolate Wax': 300,
                'Rica Wax': 600
            },
            brands: {
                'Standard': 0,
                'Veet': 250,
                'Rica Premium': 500
            }
        },
        { 
            name: 'Spa Therapy', 
            basePrice: 2499, 
            description: '90 min relaxation therapy',
            materials: {
                'Basic Massage': 0,
                'Aromatherapy': 500,
                'Hot Stone Therapy': 1000
            },
            brands: {
                'Standard Oils': 0,
                'Kama Ayurveda': 600,
                'Forest Essentials': 1000
            }
        }
    ],
    repair: [
        { 
            name: 'Electrician', 
            basePrice: 199, 
            description: 'Basic electrical repairs',
            materials: {
                'Basic Parts': 0,
                'ISI Certified': 150,
                'Premium Quality': 300
            },
            brands: {
                'Local': 0,
                'Anchor': 200,
                'Legrand': 350,
                'Schneider': 500
            }
        },
        { 
            name: 'Plumber', 
            basePrice: 249, 
            description: 'Plumbing repairs & installation',
            materials: {
                'Basic PVC': 0,
                'CPVC Pipes': 200,
                'Premium Copper': 500
            },
            brands: {
                'Standard': 0,
                'Astral': 250,
                'Prince': 400,
                'Jaquar': 600
            }
        },
        { 
            name: 'Carpenter', 
            basePrice: 299, 
            description: 'Furniture repair & installation',
            materials: {
                'Basic Wood': 0,
                'Plywood': 300,
                'Premium Hardwood': 600
            },
            brands: {
                'Local Materials': 0,
                'Greenply': 350,
                'Century Ply': 500
            }
        },
        { 
            name: 'Appliance Repair', 
            basePrice: 349, 
            description: 'Home appliance fixing',
            materials: {
                'Compatible Parts': 0,
                'OEM Parts': 400,
                'Premium Original': 700
            },
            brands: {
                'Generic': 0,
                'Company Approved': 500
            }
        },
        { 
            name: 'Fan Installation', 
            basePrice: 399, 
            description: 'Ceiling fan installation',
            materials: {
                'Basic Installation': 0,
                'With Regulator': 150,
                'With Remote Control': 400
            },
            brands: {
                'Standard': 0,
                'Havells': 300,
                'Crompton': 350,
                'Orient': 400
            }
        },
        { 
            name: 'Door Lock Repair', 
            basePrice: 299, 
            description: 'Lock repair or replacement',
            materials: {
                'Basic Lock': 0,
                'Premium Lock': 300,
                'Smart Lock': 1500
            },
            brands: {
                'Standard': 0,
                'Godrej': 400,
                'Yale': 800,
                'Samsung Digital': 2000
            }
        }
    ],
    appliance: [
        { 
            name: 'AC Service & Repair', 
            basePrice: 499, 
            description: 'AC gas check & service',
            materials: {
                'Basic Service': 0,
                'Gas Refill R22': 800,
                'Gas Refill R32': 1200,
                'Gas Refill R410A': 1500
            },
            brands: {
                'Generic Gas': 0,
                'Genuine Brand Gas': 500
            }
        },
        { 
            name: 'Washing Machine Repair', 
            basePrice: 399, 
            description: 'All brands repair',
            materials: {
                'Diagnosis Only': 0,
                'Compatible Parts': 300,
                'Original Parts': 800
            },
            brands: {
                'Generic': 0,
                'Samsung': 600,
                'LG': 650,
                'Bosch': 800
            }
        },
        { 
            name: 'Refrigerator Repair', 
            basePrice: 449, 
            description: 'Cooling & gas filling',
            materials: {
                'Basic Check': 0,
                'Gas Filling': 800,
                'Compressor Repair': 1500
            },
            brands: {
                'Generic Parts': 0,
                'Original Parts': 700
            }
        },
        { 
            name: 'Microwave Repair', 
            basePrice: 349, 
            description: 'Heating & door repairs',
            materials: {
                'Basic Repair': 0,
                'Magnetron Replace': 800,
                'Full Service': 1200
            },
            brands: {
                'Compatible': 0,
                'Original': 500
            }
        },
        { 
            name: 'Water Purifier Service', 
            basePrice: 599, 
            description: 'RO service & filter change',
            materials: {
                'Basic Service': 0,
                'Filter Change': 500,
                'Membrane Change': 1200,
                'Full Service Kit': 1800
            },
            brands: {
                'Compatible Filters': 0,
                'Kent Original': 600,
                'Aquaguard': 650,
                'Pureit': 600
            }
        },
        { 
            name: 'Geyser Repair', 
            basePrice: 399, 
            description: 'Element & thermostat repair',
            materials: {
                'Basic Check': 0,
                'Element Replace': 400,
                'Thermostat Replace': 500
            },
            brands: {
                'Generic': 0,
                'Original Parts': 600
            }
        }
    ],
    painting: [
        { 
            name: 'Wall Painting - 1 Room', 
            basePrice: 2999, 
            description: 'Premium paint included',
            materials: {
                'Emulsion': 0,
                'Acrylic': 800,
                'Textured': 1500,
                'Weather Proof': 2000
            },
            brands: {
                'Local Brand': 0,
                'Asian Paints': 1000,
                'Berger': 900,
                'Dulux': 1200,
                'Nerolac': 950
            }
        },
        { 
            name: 'Full Home Painting 2BHK', 
            basePrice: 12999, 
            description: 'Complete home painting',
            materials: {
                'Basic Emulsion': 0,
                'Premium Acrylic': 3000,
                'Royal Luxury': 6000
            },
            brands: {
                'Local': 0,
                'Asian Paints': 4000,
                'Berger': 3500,
                'Dulux': 4500
            }
        },
        { 
            name: 'Exterior Painting', 
            basePrice: 8999, 
            description: 'Weather-proof paint',
            materials: {
                'Basic Exterior': 0,
                'Weather Shield': 2000,
                'Premium Apex': 3500
            },
            brands: {
                'Local': 0,
                'Asian Paints Apex': 3000,
                'Berger WeatherCoat': 2800
            }
        },
        { 
            name: 'Texture Painting', 
            basePrice: 4999, 
            description: 'Designer texture wall',
            materials: {
                'Basic Texture': 0,
                'Premium Design': 1500,
                '3D Texture': 3000
            },
            brands: {
                'Standard': 0,
                'Asian Paints Royale Play': 2000,
                'Berger Silk': 1800
            }
        },
        { 
            name: 'Wood Polish', 
            basePrice: 1999, 
            description: 'Furniture polishing',
            materials: {
                'Basic Polish': 0,
                'PU Polish': 500,
                'Premium Lacquer': 1000
            },
            brands: {
                'Standard': 0,
                'Indigo Premium': 600,
                'Esdee': 700
            }
        },
        { 
            name: 'Waterproofing', 
            basePrice: 3999, 
            description: 'Terrace waterproofing',
            materials: {
                'Basic Coating': 0,
                'Chemical Treatment': 1500,
                'Premium Membrane': 3000
            },
            brands: {
                'Standard': 0,
                'Dr. Fixit': 2000,
                'Fosroc': 2500,
                'Sika': 3000
            }
        }
    ]
};

// Professional Database with verification status
const professionals = [
    {
        id: 1,
        name: 'Rajesh Kumar',
        rating: 4.9,
        reviews: 1250,
        verified: true,
        experience: '8 years',
        completedJobs: 2340,
        specialization: 'Cleaning & Home Services',
        badges: ['Top Rated', 'Verified', '500+ Jobs'],
        availability: 'Available Today',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80'
    },
    {
        id: 2,
        name: 'Amit Sharma',
        rating: 4.8,
        reviews: 980,
        verified: true,
        experience: '6 years',
        completedJobs: 1560,
        specialization: 'Salon & Beauty',
        badges: ['Verified', 'Certified Professional'],
        availability: 'Available Tomorrow',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&q=80'
    },
    {
        id: 3,
        name: 'Vijay Singh',
        rating: 4.7,
        reviews: 750,
        verified: true,
        experience: '10 years',
        completedJobs: 1890,
        specialization: 'Electrical & Plumbing',
        badges: ['Verified', 'Expert', '1000+ Jobs'],
        availability: 'Available Today',
        avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&q=80'
    },
    {
        id: 4,
        name: 'Suresh Patel',
        rating: 4.6,
        reviews: 620,
        verified: false,
        experience: '4 years',
        completedJobs: 890,
        specialization: 'Appliance Repair',
        badges: ['200+ Jobs'],
        availability: 'Available Today',
        avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&q=80'
    },
    {
        id: 5,
        name: 'Arun Mehta',
        rating: 4.9,
        reviews: 1450,
        verified: true,
        experience: '12 years',
        completedJobs: 2890,
        specialization: 'Painting & Waterproofing',
        badges: ['Top Rated', 'Verified', 'Master Craftsman'],
        availability: 'Available Tomorrow',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80'
    }
];

let selectedServices = [];
let currentCategory = 'cleaning';

function initCalculator() {
    const calcCategories = document.querySelectorAll('.calc-category');
    const serviceItems = document.getElementById('serviceItems');
    const proceedBtn = document.getElementById('proceedBooking');
    const resetBtn = document.getElementById('resetCalculator');

    if (!serviceItems) return;

    // Load initial services
    loadServices(currentCategory);

    // Category click handlers
    calcCategories.forEach(cat => {
        cat.addEventListener('click', function() {
            calcCategories.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            currentCategory = this.dataset.category;
            loadServices(currentCategory);
        });
    });

    // Proceed to booking
    if (proceedBtn) {
        proceedBtn.addEventListener('click', function() {
            if (selectedServices.length > 0) {
                const total = calculateTotal();
                const serviceNames = selectedServices.map(s => s.name).join(', ');
                showBookingModal(serviceNames, `₹${total}`);
            }
        });
    }

    // Reset calculator
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            selectedServices = [];
            updatePriceSummary();
            document.querySelectorAll('.service-item-checkbox').forEach(cb => cb.checked = false);
        });
    }
}

function loadServices(category) {
    const serviceItems = document.getElementById('serviceItems');
    const services = serviceDatabase[category] || [];
    
    serviceItems.innerHTML = services.map((service, index) => {
        const materialOptions = Object.keys(service.materials || {}).map(mat => 
            `<option value="${service.materials[mat]}">${mat} ${service.materials[mat] > 0 ? '(+₹' + service.materials[mat] + ')' : ''}</option>`
        ).join('');
        
        const brandOptions = Object.keys(service.brands || {}).map(brand => 
            `<option value="${service.brands[brand]}">${brand} ${service.brands[brand] > 0 ? '(+₹' + service.brands[brand] + ')' : ''}</option>`
        ).join('');
        
        return `
        <div class="service-item" data-index="${index}">
            <div class="service-item-info">
                <h4>${service.name}</h4>
                <p>${service.description}</p>
                <div class="service-options">
                    <div class="option-group">
                        <label><i class="fas fa-layer-group"></i> Material</label>
                        <select class="material-select" data-index="${index}">
                            ${materialOptions}
                        </select>
                    </div>
                    <div class="option-group">
                        <label><i class="fas fa-star"></i> Brand</label>
                        <select class="brand-select" data-index="${index}">
                            ${brandOptions}
                        </select>
                    </div>
                </div>
            </div>
            <div class="service-item-price">
                <span class="price" data-base="${service.basePrice}">₹${service.basePrice}</span>
                <input type="checkbox" class="service-item-checkbox" data-index="${index}">
            </div>
        </div>
    `}).join('');

    // Add checkbox listeners
    document.querySelectorAll('.service-item-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const index = parseInt(this.dataset.index);
            const service = services[index];
            const serviceItem = this.closest('.service-item');
            const materialSelect = serviceItem.querySelector('.material-select');
            const brandSelect = serviceItem.querySelector('.brand-select');
            const materialCost = parseInt(materialSelect.value);
            const brandCost = parseInt(brandSelect.value);
            const totalPrice = service.basePrice + materialCost + brandCost;
            
            if (this.checked) {
                selectedServices.push({
                    ...service,
                    selectedMaterial: materialSelect.options[materialSelect.selectedIndex].text,
                    selectedBrand: brandSelect.options[brandSelect.selectedIndex].text,
                    materialCost: materialCost,
                    brandCost: brandCost,
                    finalPrice: totalPrice
                });
            } else {
                selectedServices = selectedServices.filter(s => s.name !== service.name);
            }
            updatePriceSummary();
        });
    });
    
    // Add material/brand change listeners
    document.querySelectorAll('.material-select, .brand-select').forEach(select => {
        select.addEventListener('change', function() {
            const index = parseInt(this.dataset.index);
            const serviceItem = document.querySelector(`[data-index="${index}"]`);
            const checkbox = serviceItem.querySelector('.service-item-checkbox');
            const priceSpan = serviceItem.querySelector('.price');
            const materialSelect = serviceItem.querySelector('.material-select');
            const brandSelect = serviceItem.querySelector('.brand-select');
            const basePrice = parseInt(priceSpan.dataset.base);
            const materialCost = parseInt(materialSelect.value);
            const brandCost = parseInt(brandSelect.value);
            const totalPrice = basePrice + materialCost + brandCost;
            
            priceSpan.textContent = `₹${totalPrice}`;
            
            // Update in selectedServices if already checked
            if (checkbox.checked) {
                const service = services[index];
                selectedServices = selectedServices.filter(s => s.name !== service.name);
                selectedServices.push({
                    ...service,
                    selectedMaterial: materialSelect.options[materialSelect.selectedIndex].text,
                    selectedBrand: brandSelect.options[brandSelect.selectedIndex].text,
                    materialCost: materialCost,
                    brandCost: brandCost,
                    finalPrice: totalPrice
                });
                updatePriceSummary();
            }
        });
    });
}

function updatePriceSummary() {
    const selectedServicesDiv = document.getElementById('selectedServices');
    const proceedBtn = document.getElementById('proceedBooking');
    
    if (selectedServices.length === 0) {
        selectedServicesDiv.innerHTML = '<p class="empty-state">No services selected yet</p>';
        document.getElementById('calcSubtotal').textContent = '₹0';
        document.getElementById('calcGST').textContent = '₹0';
        document.getElementById('calcDiscount').textContent = '- ₹0';
        document.getElementById('calcTotal').textContent = '₹0';
        if (proceedBtn) proceedBtn.disabled = true;
        return;
    }

    // Show selected services
    selectedServicesDiv.innerHTML = selectedServices.map(service => `
        <div class="selected-service-item">
            <div class="service-details-calc">
                <span class="service-name">${service.name}</span>
                <div class="service-specs">
                    <small><i class="fas fa-layer-group"></i> ${service.selectedMaterial}</small>
                    <small><i class="fas fa-star"></i> ${service.selectedBrand}</small>
                </div>
            </div>
            <span class="service-price">₹${service.finalPrice}</span>
            <button class="remove-service" data-name="${service.name}">×</button>
        </div>
    `).join('');

    // Add remove listeners
    document.querySelectorAll('.remove-service').forEach(btn => {
        btn.addEventListener('click', function() {
            const name = this.dataset.name;
            selectedServices = selectedServices.filter(s => s.name !== name);
            updatePriceSummary();
            // Uncheck the checkbox
            document.querySelectorAll('.service-item-checkbox').forEach(cb => {
                const service = JSON.parse(cb.dataset.service);
                if (service.name === name) cb.checked = false;
            });
        });
    });

    // Calculate prices
    const subtotal = selectedServices.reduce((sum, s) => sum + s.finalPrice, 0);
    const gst = Math.round(subtotal * 0.18);
    const discount = subtotal > 2000 ? Math.round(subtotal * 0.1) : 0; // 10% off on orders above 2000
    const total = subtotal + gst - discount;

    document.getElementById('calcSubtotal').textContent = `₹${subtotal}`;
    document.getElementById('calcGST').textContent = `₹${gst}`;
    document.getElementById('calcDiscount').textContent = `- ₹${discount}`;
    document.getElementById('calcTotal').textContent = `₹${total}`;
    
    if (proceedBtn) proceedBtn.disabled = false;
}

function calculateTotal() {
    const subtotal = selectedServices.reduce((sum, s) => sum + s.finalPrice, 0);
    const gst = Math.round(subtotal * 0.18);
    const discount = subtotal > 2000 ? Math.round(subtotal * 0.1) : 0;
    return subtotal + gst - discount;
}

console.log('Urban Company Clone loaded successfully!');
