/* ==========================================================================
   PRODUCT DATABASE (TRADITIONAL SAREES & DESIGNER KURTIS)
   ========================================================================== */
const products = [
    {
        id: 1,
        title: "Saffron Georgette Sari",
        category: "Sarees",
        fabric: "Georgette",
        price: 3499,
        rating: 4.8,
        reviewsCount: 142,
        image: "https://images.unsplash.com/photo-1610030470202-b2583e550d61?q=80&w=600&auto=format&fit=crop",
        imageHover: "https://images.unsplash.com/photo-1610030469668-93535c17b6b3?q=80&w=600&auto=format&fit=crop",
        description: "A gorgeous flowing Georgette saree in vibrant saffron color. Features elegant floral printed designs and a delicate golden thread border. Comes with a matching unstitched georgette blouse piece.",
        colors: [
            { name: "Saffron Rust", hex: "#E2583E" },
            { name: "Teal Green", hex: "#008080" }
        ],
        sizes: ["One Size"],
        badge: "Best Seller"
    },
    {
        id: 2,
        title: "Crimson Zari Silk Saree",
        category: "Sarees",
        fabric: "Silk",
        price: 5899,
        rating: 4.9,
        reviewsCount: 96,
        image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
        imageHover: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop",
        description: "Drape yourself in absolute luxury. Crafted from premium Banarasi Silk, this crimson red saree displays heavy golden zari borders and classic bootis woven across the body. Exquisite festive wear.",
        colors: [
            { name: "Crimson Red", hex: "#900C3F" },
            { name: "Emerald Green", hex: "#046307" }
        ],
        sizes: ["One Size"],
        badge: "Artisan Edit"
    },
    {
        id: 3,
        title: "Peach Floral Chiffon Sari",
        category: "Sarees",
        fabric: "Chiffon",
        price: 2999,
        rating: 4.7,
        reviewsCount: 68,
        image: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=600&auto=format&fit=crop",
        imageHover: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
        description: "Extremely lightweight and easy to carry. This chiffon saree has beautiful watercolor-style pastel floral prints, completed with a thin piping border. Perfect for summer days and daytime functions.",
        colors: [
            { name: "Peach Sorbet", hex: "#FFC0CB" },
            { name: "Sky Blue", hex: "#87CEEB" }
        ],
        sizes: ["One Size"],
        badge: "New"
    },
    {
        id: 4,
        title: "Indigo Block-Print Kurta",
        category: "Kurtis",
        fabric: "Cotton",
        price: 1899,
        rating: 4.6,
        reviewsCount: 52,
        image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=600&auto=format&fit=crop",
        imageHover: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
        description: "Classic straight-cut kurta printed using hand-block indigo dyes. Decorated with elegant loop buttons on the collar and side pockets. Breathable pure cotton comfort.",
        colors: [
            { name: "Indigo Blue", hex: "#2C3E50" },
            { name: "Ivory", hex: "#F5EAD4" }
        ],
        sizes: ["S", "M", "L", "XL"],
        badge: ""
    },
    {
        id: 5,
        title: "Mint Sage Fusion Lehenga",
        category: "Lehengas",
        fabric: "Georgette",
        price: 4299,
        rating: 4.8,
        reviewsCount: 110,
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
        imageHover: "https://images.unsplash.com/photo-1596783074918-c84cb06531ca?q=80&w=600&auto=format&fit=crop",
        description: "Contemporary Indo-western lehenga set featuring a flared printed skirt, a matching designer crop top, and a lightweight georgette dupatta. Ideal for weddings and sangeet parties.",
        colors: [
            { name: "Mint Sage", hex: "#a2b997" },
            { name: "Creamy Gold", hex: "#d4af37" }
        ],
        sizes: ["S", "M", "L"],
        badge: "Trending"
    },
    {
        id: 6,
        title: "Sandalwood Tunic & Pants",
        category: "Fusion",
        fabric: "Linen",
        price: 2799,
        rating: 4.6,
        reviewsCount: 41,
        image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=600&auto=format&fit=crop",
        imageHover: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop",
        description: "An elegant asymmetrical tunic and straight trouser pants set. Spun from premium lightweight linen and cotton fabric, with shell button details.",
        colors: [
            { name: "Sandalwood", hex: "#c5a687" },
            { name: "Ivory White", hex: "#ffffff" }
        ],
        sizes: ["S", "M", "L", "XL"],
        badge: ""
    },
    {
        id: 7,
        title: "Earthy Ochre Lounge Set",
        category: "Lounge",
        fabric: "Linen",
        price: 2499,
        rating: 4.7,
        reviewsCount: 24,
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop",
        imageHover: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?q=80&w=600&auto=format&fit=crop",
        description: "Relaxed linen loungewear. Highly breathable linen layout with loose elasticated pants and a stylish cowl-neck top.",
        colors: [
            { name: "Ochre Orange", hex: "#d4a373" },
            { name: "Olive Green", hex: "#ccd5ae" }
        ],
        sizes: ["S", "M", "L"],
        badge: "Eco-Luxe"
    },
    {
        id: 8,
        title: "Ruby Red Designer Saree",
        category: "Sarees",
        fabric: "Georgette",
        price: 4999,
        rating: 5.0,
        reviewsCount: 35,
        image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop",
        imageHover: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop",
        description: "A premium georgette saree featuring intricate stone and bead embellishments. Heavy embroidery border makes it a striking choice for receptions and festivals.",
        colors: [
            { name: "Ruby Red", hex: "#C70039" },
            { name: "Royal Wine", hex: "#581845" }
        ],
        sizes: ["One Size"],
        badge: "Special Edition"
    }
];

/* ==========================================================================
   APP STATE
   ========================================================================== */
let cart = JSON.parse(localStorage.getItem("khushi_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("khushi_wishlist")) || [];
let activeFilters = {
    category: "all",
    fabric: "all",
    maxPrice: 8000,
    search: ""
};
let activeSort = "featured";
let currentProductInModal = null;
let currentModalOptions = {
    size: "",
    color: ""
};

// Announcement bar list
const announcements = [
    "✨ FREE SHIPPING ACROSS INDIA ON ALL ORDERS ABOVE ₹999 ✨",
    "🛍️ GET 10% OFF ON YOUR FIRST PURCHASE - USE CODE: KHUSHI10 🛍️",
    "💫 NEW FESTIVE SAREE & KURTI COLLECTIONS JUST LAUNCHED 💫"
];
let currentAnnIdx = 0;

/* ==========================================================================
   FALLBACK IMAGE GENERATION (FOR OFFLINE / BLOCKED NETWORKS)
   ========================================================================== */
function getFallbackImage(title, category, colorHex) {
    const bgColor = colorHex || "#7e1518";
    const textColor = "#ffffff";
    const catText = category ? category.toUpperCase() : "OUTFIT";
    const cleanTitle = title ? title.replace(/'/g, "") : "Designer Collection";
    
    const svg = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="100%" height="100%">
            <defs>
                <linearGradient id="grad_${cleanTitle.replace(/\s+/g, '_')}" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style="stop-color:${bgColor};stop-opacity:0.9" />
                    <stop offset="100%" style="stop-color:#1c1c1c;stop-opacity:0.95" />
                </linearGradient>
            </defs>
            <rect width="300" height="400" fill="url(#grad_${cleanTitle.replace(/\s+/g, '_')})" />
            
            <circle cx="150" cy="150" r="45" fill="none" stroke="${textColor}" stroke-width="1.5" opacity="0.3"/>
            <path d="M150 115 L150 185 M115 150 L185 150" stroke="${textColor}" stroke-width="1" opacity="0.2"/>
            <path d="M130 140 C135 125 165 125 170 140 C165 155 135 155 130 140" fill="none" stroke="${textColor}" stroke-width="1.5" opacity="0.4" />
            
            <text x="50%" y="45" font-family="'Jost', sans-serif" font-size="10" font-weight="700" letter-spacing="4" fill="${textColor}" opacity="0.6" text-anchor="middle">KHUSHI CLOTHING</text>
            <line x1="120" y1="55" x2="180" y2="55" stroke="${textColor}" stroke-width="1" opacity="0.3" />
            
            <text x="50%" y="250" font-family="'Jost', sans-serif" font-size="15" font-weight="500" letter-spacing="1" fill="${textColor}" text-anchor="middle">${cleanTitle}</text>
            <text x="50%" y="275" font-family="'Jost', sans-serif" font-size="10" font-weight="700" letter-spacing="2" fill="${textColor}" opacity="0.7" text-anchor="middle">${catText}</text>
        </svg>
    `;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/* ==========================================================================
   DOM SELECTORS
   ========================================================================== */
// Header
const header = document.getElementById("main-header");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const themeIcon = document.getElementById("theme-icon");
const mobileToggle = document.getElementById("mobile-toggle");
const navbar = document.getElementById("navbar");
const searchToggleBtn = document.getElementById("search-toggle-btn");
const searchOverlay = document.getElementById("search-overlay");
const searchCloseBtn = document.getElementById("search-close-btn");
const headerSearchInput = document.getElementById("search-input-header");
const announcementTicker = document.getElementById("announcement-ticker");

// Products Grid
const productsGrid = document.getElementById("products-grid");
const emptyProducts = document.getElementById("empty-products");
const emptyResetBtn = document.getElementById("empty-reset-btn");
const sortSelect = document.getElementById("sort-select");
const priceSlider = document.getElementById("price-slider");
const priceValLabel = document.getElementById("price-val-label");
const sidebarSearch = document.getElementById("sidebar-search");
const resetFiltersBtn = document.getElementById("reset-filters-btn");
const categoryFilters = document.querySelectorAll(".filter-btn");
const fabricFilters = document.querySelectorAll(".fabric-filter-btn");

// Cart Drawer
const cartToggleBtn = document.getElementById("cart-toggle-btn");
const cartOverlay = document.getElementById("cart-overlay");
const cartDrawer = document.getElementById("cart-drawer");
const closeCartBtn = document.getElementById("close-cart-btn");
const cartBadge = document.getElementById("cart-badge");
const cartCountLabel = document.getElementById("cart-count");
const cartItemsList = document.getElementById("cart-items-list");
const emptyCartView = document.getElementById("empty-cart-view");
const cartSubtotal = document.getElementById("cart-subtotal");
const cartTotal = document.getElementById("cart-total");
const cartFooterPanel = document.getElementById("cart-footer");
const cartStartShopping = document.getElementById("cart-start-shopping");

// Wishlist Drawer
const wishlistToggleBtn = document.getElementById("wishlist-toggle-btn");
const wishlistOverlay = document.getElementById("wishlist-overlay");
const wishlistDrawer = document.getElementById("wishlist-drawer");
const closeWishlistBtn = document.getElementById("close-wishlist-btn");
const wishlistBadge = document.getElementById("wishlist-badge");
const wishlistCountLabel = document.getElementById("wishlist-count-label");
const wishlistItemsList = document.getElementById("wishlist-items-list");
const emptyWishlistView = document.getElementById("empty-wishlist-view");
const wishlistStartShopping = document.getElementById("wishlist-start-shopping");

// Detail Modal
const productModal = document.getElementById("product-modal");
const productModalClose = document.getElementById("product-modal-close");
const productModalContent = document.getElementById("product-modal-content");

// Checkout Modal
const checkoutBtn = document.getElementById("checkout-btn");
const checkoutModal = document.getElementById("checkout-modal");
const checkoutModalCloseBtn = document.getElementById("checkout-modal-close-btn");
const checkoutPaymentForm = document.getElementById("checkout-payment-form");
const checkoutFormContent = document.getElementById("checkout-form-content");
const checkoutSuccessContent = document.getElementById("checkout-success-content");
const checkoutSummaryItems = document.getElementById("checkout-summary-items");
const checkoutTotalPrice = document.getElementById("checkout-total-price");
const checkoutBtnPrice = document.getElementById("checkout-btn-price");
const successOrderID = document.getElementById("success-order-id");
const successEmailAddr = document.getElementById("success-email-addr");
const successCloseBtn = document.getElementById("success-close-btn");

// Toast Notifications
const toastNotification = document.getElementById("toast-notification");
const toastMessage = document.getElementById("toast-message");

// Reviews Rotator
const reviewSlides = document.querySelectorAll(".review-slide");
const sliderDots = document.querySelectorAll("#slider-dots .dot");

// Newsletter Form
const newsletterForm = document.getElementById("newsletter-form");
const newsletterEmail = document.getElementById("newsletter-email");
const newsletterFeedback = document.getElementById("newsletter-feedback");

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    // Theme configuration
    setupTheme();
    
    // Render Products Grid
    renderProducts();
    
    // Update Cart UI
    updateCartUI();
    
    // Update Wishlist UI
    updateWishlistUI();
    
    // Setup Ticker & Slider
    startAnnouncementRotator();
    startReviewSlider();
    
    // Event listeners
    bindEvents();
});

/* ==========================================================================
   THEME CONFIGURATION
   ========================================================================== */
function setupTheme() {
    const savedTheme = localStorage.getItem("khushi_theme") || "light"; // default to light
    document.documentElement.setAttribute("data-theme", savedTheme);
    updateThemeIcon(savedTheme);
    if (announcementTicker) {
        announcementTicker.style.transition = "opacity 0.3s ease-in-out";
    }
}

function updateThemeIcon(theme) {
    if (theme === "light") {
        themeIcon.className = "fa-solid fa-sun";
    } else {
        themeIcon.className = "fa-solid fa-moon";
    }
}

function toggleTheme() {
    let currentTheme = document.documentElement.getAttribute("data-theme");
    let targetTheme = currentTheme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", targetTheme);
    localStorage.setItem("khushi_theme", targetTheme);
    updateThemeIcon(targetTheme);
    showToast("Theme switched successfully!", "fa-circle-check");
}

/* ==========================================================================
   ANNOUNCEMENT TICKER LOOPS
   ========================================================================== */
function startAnnouncementRotator() {
    setInterval(() => {
        if (!announcementTicker) return;
        currentAnnIdx = (currentAnnIdx + 1) % announcements.length;
        announcementTicker.style.opacity = "0";
        setTimeout(() => {
            announcementTicker.textContent = announcements[currentAnnIdx];
            announcementTicker.style.opacity = "1";
        }, 300);
    }, 5000);
}

/* ==========================================================================
   EVENT INTEGRATIONS
   ========================================================================== */
function bindEvents() {
    // Scroll header resizing
    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });

    // Theme toggle
    themeToggleBtn.addEventListener("click", toggleTheme);

    // Mobile nav drawer
    mobileToggle.addEventListener("click", () => {
        mobileToggle.classList.toggle("open");
        navbar.classList.toggle("active");
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
            link.classList.add("active");
            mobileToggle.classList.remove("open");
            navbar.classList.remove("active");
        });
    });

    // Header Search Input drawer
    searchToggleBtn.addEventListener("click", () => {
        searchOverlay.classList.toggle("active");
        if (searchOverlay.classList.contains("active")) {
            headerSearchInput.focus();
        }
    });

    searchCloseBtn.addEventListener("click", () => {
        searchOverlay.classList.remove("active");
        headerSearchInput.value = "";
    });

    headerSearchInput.addEventListener("input", (e) => {
        const val = e.target.value;
        sidebarSearch.value = val;
        activeFilters.search = val;
        renderProducts();
    });

    // Circular bubble collections triggers
    document.querySelectorAll(".bubble-card").forEach(card => {
        card.addEventListener("click", () => {
            const cat = card.getAttribute("data-category");
            updateCategoryFilter(cat);
            // Scroll to shop
            document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
        });
    });

    // Footer link category filters
    document.querySelectorAll(".category-footer-link").forEach(link => {
        link.addEventListener("click", () => {
            const cat = link.getAttribute("data-cat");
            updateCategoryFilter(cat);
        });
    });

    // Category button filters
    categoryFilters.forEach(btn => {
        btn.addEventListener("click", () => {
            categoryFilters.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const category = btn.getAttribute("data-filter");
            activeFilters.category = category;
            renderProducts();
        });
    });

    // Fabric filter triggers
    fabricFilters.forEach(btn => {
        btn.addEventListener("click", () => {
            fabricFilters.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const fabric = btn.getAttribute("data-fabric");
            activeFilters.fabric = fabric;
            renderProducts();
        });
    });

    // Sidebar price slider
    priceSlider.addEventListener("input", (e) => {
        const val = parseInt(e.target.value);
        priceValLabel.textContent = `₹${val.toLocaleString("en-IN")}`;
        activeFilters.maxPrice = val;
        renderProducts();
    });

    // Text search inputs
    sidebarSearch.addEventListener("input", (e) => {
        const val = e.target.value;
        headerSearchInput.value = val;
        activeFilters.search = val;
        renderProducts();
    });

    // Sort selection dropdown
    sortSelect.addEventListener("change", (e) => {
        activeSort = e.target.value;
        renderProducts();
    });

    // Reset filters
    resetFiltersBtn.addEventListener("click", resetAllFilters);
    emptyResetBtn.addEventListener("click", resetAllFilters);

    // Shopping Bag Toggle drawers
    cartToggleBtn.addEventListener("click", openCart);
    closeCartBtn.addEventListener("click", closeCart);
    cartOverlay.addEventListener("click", closeCart);
    cartStartShopping.addEventListener("click", closeCart);

    // Wishlist Toggle drawers
    wishlistToggleBtn.addEventListener("click", openWishlist);
    closeWishlistBtn.addEventListener("click", closeWishlist);
    wishlistOverlay.addEventListener("click", closeWishlist);
    wishlistStartShopping.addEventListener("click", closeWishlist);

    // Event Delegation inside Products grid (Quick views, Add to Bag, Heart Wishlists)
    productsGrid.addEventListener("click", (e) => {
        const target = e.target;
        
        // Wishlist heart button
        const wishBtn = target.closest(".wishlist-btn-card");
        if (wishBtn) {
            e.stopPropagation();
            const prodId = parseInt(wishBtn.getAttribute("data-id"));
            toggleWishlist(prodId);
            return;
        }

        // Quick add bag button
        const quickAddBtn = target.closest(".quick-add-btn");
        if (quickAddBtn) {
            e.stopPropagation();
            const prodId = parseInt(quickAddBtn.getAttribute("data-id"));
            const product = products.find(p => p.id === prodId);
            if (product) {
                const defSize = product.sizes[0];
                const defColor = product.colors[0].name;
                addToCart(product.id, 1, defSize, defColor);
            }
            return;
        }

        // Quick view overlay buttons / Card images / Titles opens Modal
        const quickViewBtn = target.closest(".quick-view-btn");
        const cardImg = target.closest(".product-img-container");
        const cardTitle = target.closest(".product-title");
        
        if (quickViewBtn || cardImg || cardTitle) {
            const element = quickViewBtn || cardImg || cardTitle;
            const prodId = parseInt(element.getAttribute("data-id"));
            openProductModal(prodId);
        }
    });

    // Product detail modal triggers
    productModalClose.addEventListener("click", closeProductModal);
    productModal.addEventListener("click", (e) => {
        if (e.target === productModal) {
            closeProductModal();
        }
    });

    // Checkout modal triggers
    checkoutBtn.addEventListener("click", openCheckout);
    checkoutModalCloseBtn.addEventListener("click", closeCheckout);
    checkoutModal.addEventListener("click", (e) => {
        if (e.target === checkoutModal) {
            closeCheckout();
        }
    });

    checkoutPaymentForm.addEventListener("submit", handleCheckoutSubmit);
    successCloseBtn.addEventListener("click", () => {
        closeCheckout();
        closeCart();
    });

    // Review slider manual navigation dots
    sliderDots.forEach(dot => {
        dot.addEventListener("click", () => {
            const index = parseInt(dot.getAttribute("data-index"));
            setActiveReview(index);
        });
    });

    // Newsletter email submit
    newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        newsletterEmail.value = "";
        newsletterFeedback.style.display = "block";
        showToast("Subscribed successfully!", "fa-circle-check");
        setTimeout(() => {
            newsletterFeedback.style.display = "none";
        }, 5000);
    });
}

/* ==========================================================================
   PRODUCTS CATALOG LOGIC (FILTERING, SORTING, RENDERING)
   ========================================================================== */
function renderProducts() {
    let filtered = products.filter(product => {
        // Category Filter
        const matchesCategory = activeFilters.category === "all" || product.category === activeFilters.category;
        
        // Fabric Filter
        const matchesFabric = activeFilters.fabric === "all" || product.fabric === activeFilters.fabric;
        
        // Price Filter
        const matchesPrice = product.price <= activeFilters.maxPrice;
        
        // Keyword Search Filter
        const query = activeFilters.search.toLowerCase().trim();
        const matchesSearch = query === "" || 
            product.title.toLowerCase().includes(query) || 
            product.category.toLowerCase().includes(query) || 
            product.fabric.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query);
            
        return matchesCategory && matchesFabric && matchesPrice && matchesSearch;
    });

    // Sorting Engine
    if (activeSort === "price-low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (activeSort === "price-high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (activeSort === "rating") {
        filtered.sort((a, b) => b.rating - a.rating);
    }

    // Populate Grid DOM
    productsGrid.innerHTML = "";
    
    if (filtered.length === 0) {
        productsGrid.style.display = "none";
        emptyProducts.style.display = "flex";
    } else {
        productsGrid.style.display = "grid";
        emptyProducts.style.display = "none";
        
        filtered.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card";
            
            // Check if item is in wishlist
            const inWishlist = wishlist.some(item => item.id === product.id);
            const heartIconClass = inWishlist ? "fa-solid fa-heart" : "fa-regular fa-heart";
            const wishActive = inWishlist ? "active" : "";
            
            // Badge HTML
            const badgeHTML = product.badge 
                ? `<div class="product-badge">${product.badge}</div>` 
                : "";

            // Stars HTML
            let starsHTML = "";
            const floorRating = Math.floor(product.rating);
            for (let i = 1; i <= 5; i++) {
                if (i <= floorRating) {
                    starsHTML += `<i class="fa-solid fa-star"></i>`;
                } else if (i - 0.5 === product.rating) {
                    starsHTML += `<i class="fa-solid fa-star-half-stroke"></i>`;
                } else {
                    starsHTML += `<i class="fa-regular fa-star"></i>`;
                }
            }

            const cleanTitle = product.title.replace(/'/g, "\\'");

            card.innerHTML = `
                ${badgeHTML}
                <button class="wishlist-btn-card ${wishActive}" data-id="${product.id}" aria-label="Add to Wishlist">
                    <i class="${heartIconClass}"></i>
                </button>
                <div class="product-img-container" data-id="${product.id}">
                    <img src="${product.image}" alt="${product.title}" onerror="this.onerror=null; this.src=getFallbackImage('${cleanTitle}', '${product.category}', '${product.colors[0].hex}');">
                    <img src="${product.imageHover}" alt="${product.title} Details" class="product-img-hover" onerror="this.onerror=null; this.src=getFallbackImage('${cleanTitle} Details', '${product.category}', '${product.colors[0].hex}');">
                    <div class="product-action-overlay">
                        <button class="quick-view-btn" data-id="${product.id}" aria-label="Quick View"><i class="fa-regular fa-eye"></i> View</button>
                        <button class="quick-add-btn" data-id="${product.id}" aria-label="Quick Add to Bag"><i class="fa-solid fa-bag-shopping"></i> Add</button>
                    </div>
                </div>
                <div class="product-info">
                    <span class="product-category">${product.category} • ${product.fabric}</span>
                    <h3 class="product-title" data-id="${product.id}">${product.title}</h3>
                    <div class="product-rating">
                        ${starsHTML}
                        <span class="rating-count">(${product.reviewsCount})</span>
                    </div>
                    <div class="product-price">₹${product.price.toLocaleString("en-IN")}</div>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }
}

function updateCategoryFilter(cat) {
    activeFilters.category = cat;
    categoryFilters.forEach(btn => {
        if (btn.getAttribute("data-filter") === cat) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    renderProducts();
}

function resetAllFilters() {
    activeFilters.category = "all";
    activeFilters.fabric = "all";
    activeFilters.maxPrice = 8000;
    activeFilters.search = "";
    activeSort = "featured";
    
    // Reset controls
    sidebarSearch.value = "";
    headerSearchInput.value = "";
    priceSlider.value = 8000;
    priceValLabel.textContent = "₹8,000";
    sortSelect.value = "featured";
    
    // Active class state updates
    categoryFilters.forEach(btn => {
        if (btn.getAttribute("data-filter") === "all") btn.classList.add("active");
        else btn.classList.remove("active");
    });
    
    fabricFilters.forEach(btn => {
        if (btn.getAttribute("data-fabric") === "all") btn.classList.add("active");
        else btn.classList.remove("active");
    });
    
    renderProducts();
    showToast("Filters reset successfully.", "fa-circle-check");
}

/* ==========================================================================
   CART OPERATIONS & STATE RETENTIONS
   ========================================================================== */
function openCart() {
    cartOverlay.classList.add("active");
    cartDrawer.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartOverlay.classList.remove("active");
    cartDrawer.classList.remove("active");
    
    // Re-enable scroll if other overlay windows are closed
    if (!wishlistDrawer.classList.contains("active") && !productModal.classList.contains("active") && !checkoutModal.classList.contains("active")) {
        document.body.style.overflow = "";
    }
}

function addToCart(productId, qty = 1, size = "One Size", color = "") {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const chosenColor = color || product.colors[0].name;

    const existingIndex = cart.findIndex(item => 
        item.id === productId && 
        item.selectedSize === size && 
        item.selectedColor === chosenColor
    );

    if (existingIndex > -1) {
        cart[existingIndex].quantity += qty;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            selectedSize: size,
            selectedColor: chosenColor,
            quantity: qty
        });
    }

    saveCart();
    updateCartUI();
    showToast(`Added ${product.title} (${size}) to bag.`, "fa-circle-check");
}

function changeQuantity(index, delta) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        removeFromCart(index);
    } else {
        saveCart();
        updateCartUI();
    }
}

function removeFromCart(index) {
    const title = cart[index].title;
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
    showToast(`Removed ${title} from bag.`, "fa-circle-check");
}

function saveCart() {
    localStorage.setItem("khushi_cart", JSON.stringify(cart));
}

function updateCartUI() {
    const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItemsCount;
    cartCountLabel.textContent = totalItemsCount;

    if (cart.length === 0) {
        emptyCartView.style.display = "flex";
        cartItemsList.style.display = "none";
        cartFooterPanel.style.display = "none";
    } else {
        emptyCartView.style.display = "none";
        cartItemsList.style.display = "flex";
        cartFooterPanel.style.display = "block";
        
        cartItemsList.innerHTML = "";
        cart.forEach((item, index) => {
            const cleanTitle = item.title.replace(/'/g, "\\'");
            const itemNode = document.createElement("div");
            itemNode.className = "cart-item";
            itemNode.innerHTML = `
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.title}" onerror="this.onerror=null; this.src=getFallbackImage('${cleanTitle}', '', '');">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <div class="cart-item-meta">
                        <span>Size: <strong>${item.selectedSize}</strong></span>
                        <span>Color: <strong>${item.selectedColor}</strong></span>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-adjuster">
                            <button class="qty-btn" onclick="changeQuantity(${index}, -1)" aria-label="Decrease quantity"><i class="fa-solid fa-minus"></i></button>
                            <span class="qty-val">${item.quantity}</span>
                            <button class="qty-btn" onclick="changeQuantity(${index}, 1)" aria-label="Increase quantity"><i class="fa-solid fa-plus"></i></button>
                        </div>
                        <button class="remove-item-btn" onclick="removeFromCart(${index})" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i> Remove</button>
                    </div>
                </div>
                <div class="cart-item-price-side" style="padding-left: 8px;">
                    <span style="font-weight: 700; color: var(--brand-crimson);">₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
                </div>
            `;
            cartItemsList.appendChild(itemNode);
        });

        const subtotalSum = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartSubtotal.textContent = `₹${subtotalSum.toLocaleString("en-IN")}`;
        cartTotal.textContent = `₹${subtotalSum.toLocaleString("en-IN")}`;
        
        checkoutTotalPrice.textContent = `₹${subtotalSum.toLocaleString("en-IN")}`;
        checkoutBtnPrice.textContent = `${subtotalSum.toLocaleString("en-IN")}`;
    }
}

/* ==========================================================================
   WISHLIST DRAWER OPERATIONS
   ========================================================================== */
function openWishlist() {
    wishlistOverlay.classList.add("active");
    wishlistDrawer.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeWishlist() {
    wishlistOverlay.classList.remove("active");
    wishlistDrawer.classList.remove("active");
    
    // Re-enable scroll if other drawers are closed
    if (!cartDrawer.classList.contains("active") && !productModal.classList.contains("active") && !checkoutModal.classList.contains("active")) {
        document.body.style.overflow = "";
    }
}

function toggleWishlist(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingIndex = wishlist.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        showToast(`Removed ${product.title} from wishlist.`, "fa-circle-xmark");
    } else {
        wishlist.push({
            id: product.id,
            title: product.title,
            price: product.price,
            image: product.image,
            category: product.category,
            fabric: product.fabric
        });
        showToast(`Added ${product.title} to wishlist!`, "fa-heart");
    }

    saveWishlist();
    updateWishlistUI();
    renderProducts(); // Refresh heart active class in product grid
}

function removeWishlistItem(index) {
    const title = wishlist[index].title;
    wishlist.splice(index, 1);
    saveWishlist();
    updateWishlistUI();
    renderProducts();
    showToast(`Removed ${title} from wishlist.`, "fa-circle-xmark");
}

function moveWishlistToCart(index) {
    const item = wishlist[index];
    const product = products.find(p => p.id === item.id);
    if (product) {
        const defSize = product.sizes[0];
        const defColor = product.colors[0].name;
        
        addToCart(product.id, 1, defSize, defColor);
        
        wishlist.splice(index, 1);
        saveWishlist();
        updateWishlistUI();
        renderProducts();
        
        closeWishlist();
        openCart();
    }
}

function saveWishlist() {
    localStorage.setItem("khushi_wishlist", JSON.stringify(wishlist));
}

function updateWishlistUI() {
    const count = wishlist.length;
    wishlistBadge.textContent = count;
    wishlistCountLabel.textContent = count;

    if (count === 0) {
        emptyWishlistView.style.display = "flex";
        wishlistItemsList.style.display = "none";
    } else {
        emptyWishlistView.style.display = "none";
        wishlistItemsList.style.display = "flex";
        
        wishlistItemsList.innerHTML = "";
        wishlist.forEach((item, index) => {
            const itemNode = document.createElement("div");
            itemNode.className = "wishlist-item";
            const cleanTitle = item.title.replace(/'/g, "\\'");
            itemNode.innerHTML = `
                <div class="wishlist-item-img">
                    <img src="${item.image}" alt="${item.title}" onerror="this.onerror=null; this.src=getFallbackImage('${cleanTitle}', '', '');">
                </div>
                <div class="wishlist-item-info">
                    <div>
                        <h4 class="wishlist-item-title">${item.title}</h4>
                        <div class="wishlist-item-price">₹${item.price.toLocaleString("en-IN")}</div>
                    </div>
                    <div class="wishlist-item-actions">
                        <button class="wishlist-to-cart-btn" onclick="moveWishlistToCart(${index})" aria-label="Add to Bag">Add To Bag</button>
                        <button class="remove-wish-btn" onclick="removeWishlistItem(${index})" aria-label="Remove item"><i class="fa-solid fa-trash-can"></i> Remove</button>
                    </div>
                </div>
            `;
            wishlistItemsList.appendChild(itemNode);
        });
    }
}

// Bind to window globally
window.changeQuantity = changeQuantity;
window.removeFromCart = removeFromCart;
window.removeWishlistItem = removeWishlistItem;
window.moveWishlistToCart = moveWishlistToCart;

/* ==========================================================================
   PRODUCT DETAILS MODAL LOGIC
   ========================================================================== */
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    currentProductInModal = product;
    currentModalOptions.size = product.sizes[0];
    currentModalOptions.color = product.colors[0].name;

    // Colors buttons
    let colorOptionsHTML = "";
    product.colors.forEach((col, idx) => {
        const activeClass = idx === 0 ? "active" : "";
        colorOptionsHTML += `
            <button class="color-circle-btn ${activeClass}" 
                style="--color-hex: ${col.hex};" 
                data-color-name="${col.name}" 
                aria-label="Select color ${col.name}">
            </button>
        `;
    });

    // Sizes buttons
    let sizeOptionsHTML = "";
    product.sizes.forEach((sz, idx) => {
        const activeClass = idx === 0 ? "active" : "";
        sizeOptionsHTML += `
            <button class="size-chip-btn ${activeClass}" 
                data-size="${sz}">
                ${sz}
            </button>
        `;
    });

    // Stars rating
    let starsHTML = "";
    const floorRating = Math.floor(product.rating);
    for (let i = 1; i <= 5; i++) {
        if (i <= floorRating) {
            starsHTML += `<i class="fa-solid fa-star"></i>`;
        } else if (i - 0.5 === product.rating) {
            starsHTML += `<i class="fa-solid fa-star-half-stroke"></i>`;
        } else {
            starsHTML += `<i class="fa-regular fa-star"></i>`;
        }
    }

    const cleanTitle = product.title.replace(/'/g, "\\'");

    productModalContent.innerHTML = `
        <div class="modal-media-column">
            <div class="modal-main-img-box">
                <img id="modal-main-img" src="${product.image}" alt="${product.title}" onerror="this.onerror=null; this.src=getFallbackImage('${cleanTitle}', '${product.category}', '${product.colors[0].hex}');">
            </div>
            <div class="modal-thumbnails">
                <div class="modal-thumb active" data-img-url="${product.image}">
                    <img src="${product.image}" alt="Main Thumb" onerror="this.onerror=null; this.src=getFallbackImage('${cleanTitle}', '${product.category}', '${product.colors[0].hex}');">
                </div>
                <div class="modal-thumb" data-img-url="${product.imageHover}">
                    <img src="${product.imageHover}" alt="Hover Thumb" onerror="this.onerror=null; this.src=getFallbackImage('${cleanTitle} Details', '${product.category}', '${product.colors[0].hex}');">
                </div>
            </div>
        </div>
        <div class="modal-info-column">
            <span class="modal-category">${product.category} • ${product.fabric}</span>
            <h2 class="modal-title">${product.title}</h2>
            
            <div class="modal-price-rating">
                <span class="modal-price">₹${product.price.toLocaleString("en-IN")}</span>
                <div class="modal-rating">
                    ${starsHTML}
                    <span style="color: var(--text-secondary); margin-left: 6px;">(${product.reviewsCount} verified reviews)</span>
                </div>
            </div>

            <p class="modal-desc">${product.description}</p>

            <!-- Color Options -->
            <div class="option-select-widget">
                <span class="option-label">Color: <strong id="modal-color-label" style="color: var(--text-primary); font-weight: 700;">${product.colors[0].name}</strong></span>
                <div class="color-circles">
                    ${colorOptionsHTML}
                </div>
            </div>

            <!-- Size Options -->
            <div class="option-select-widget">
                <span class="option-label">Size:</span>
                <div class="size-chips">
                    ${sizeOptionsHTML}
                </div>
            </div>

            <!-- Modal CTA -->
            <div class="modal-actions">
                <button class="btn btn-primary btn-large flex-grow-1" id="modal-add-to-bag-btn">Add to Shopping Bag</button>
            </div>
        </div>
    `;

    setupModalInteractiveControls();

    productModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeProductModal() {
    productModal.classList.remove("active");
    currentProductInModal = null;
    
    if (!cartDrawer.classList.contains("active") && !wishlistDrawer.classList.contains("active")) {
        document.body.style.overflow = "";
    }
}

function setupModalInteractiveControls() {
    const mainImg = document.getElementById("modal-main-img");
    const thumbs = document.querySelectorAll(".modal-thumb");
    const colorBtns = document.querySelectorAll(".color-circle-btn");
    const colorLabel = document.getElementById("modal-color-label");
    const sizeBtns = document.querySelectorAll(".size-chip-btn");
    const addToBagBtn = document.getElementById("modal-add-to-bag-btn");

    thumbs.forEach(t => {
        t.addEventListener("click", () => {
            thumbs.forEach(other => other.classList.remove("active"));
            t.classList.add("active");
            mainImg.src = t.getAttribute("data-img-url");
        });
    });

    colorBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            colorBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const colorName = btn.getAttribute("data-color-name");
            currentModalOptions.color = colorName;
            colorLabel.textContent = colorName;
        });
    });

    sizeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            sizeBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const sz = btn.getAttribute("data-size");
            currentModalOptions.size = sz;
        });
    });

    addToBagBtn.addEventListener("click", () => {
        if (currentProductInModal) {
            addToCart(
                currentProductInModal.id, 
                1, 
                currentModalOptions.size, 
                currentModalOptions.color
            );
            closeProductModal();
            openCart();
        }
    });
}

/* ==========================================================================
   CHECKOUT OVERLAY FLOW LOGIC
   ========================================================================== */
function openCheckout() {
    if (cart.length === 0) {
        showToast("Your shopping bag is empty.", "fa-circle-exclamation");
        return;
    }

    checkoutSummaryItems.innerHTML = "";
    cart.forEach(item => {
        const summaryItem = document.createElement("div");
        summaryItem.className = "summary-item-line";
        summaryItem.innerHTML = `
            <span>${item.title} (x${item.quantity}) - ${item.selectedSize}</span>
            <span>₹${(item.price * item.quantity).toLocaleString("en-IN")}</span>
        `;
        checkoutSummaryItems.appendChild(summaryItem);
    });

    checkoutFormContent.style.display = "block";
    checkoutSuccessContent.style.display = "none";

    checkoutModal.classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeCheckout() {
    checkoutModal.classList.remove("active");
    if (!cartDrawer.classList.contains("active") && !wishlistDrawer.classList.contains("active")) {
        document.body.style.overflow = "";
    }
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    const email = document.getElementById("checkout-email").value;
    const payBtn = checkoutPaymentForm.querySelector("button[type='submit']");
    
    payBtn.disabled = true;
    payBtn.textContent = "Authorizing Transaction...";
    
    setTimeout(() => {
        const randomNum1 = Math.floor(1000 + Math.random() * 9000);
        const randomNum2 = Math.floor(1000 + Math.random() * 9000);
        const orderId = `#KC-${randomNum1}-${randomNum2}`;
        
        successOrderID.textContent = orderId;
        successEmailAddr.textContent = email;
        
        checkoutFormContent.style.display = "none";
        checkoutSuccessContent.style.display = "flex";
        
        cart = [];
        saveCart();
        updateCartUI();
        
        checkoutPaymentForm.reset();
        payBtn.disabled = false;
        payBtn.textContent = "Place Order";
    }, 2000);
}

/* ==========================================================================
   REVIEWS CAROUSEL ROTATOR
   ========================================================================== */
let reviewTimer = null;
let currentReviewIdx = 0;

function startReviewSlider() {
    reviewTimer = setInterval(rotateReview, 6000);
}

function rotateReview() {
    let nextIdx = (currentReviewIdx + 1) % reviewSlides.length;
    setActiveReview(nextIdx);
}

function setActiveReview(index) {
    clearInterval(reviewTimer);
    
    reviewSlides[currentReviewIdx].classList.remove("active");
    sliderDots[currentReviewIdx].classList.remove("active");
    
    currentReviewIdx = index;
    
    reviewSlides[currentReviewIdx].classList.add("active");
    sliderDots[currentReviewIdx].classList.add("active");
    
    startReviewSlider();
}

/* ==========================================================================
   TOAST NOTIFICATION TRIGGER
   ========================================================================== */
let toastTimeout = null;

function showToast(message, iconClass = "fa-circle-check") {
    clearTimeout(toastTimeout);
    
    const iconElement = document.getElementById("toast-icon");
    if (iconClass === "fa-heart") {
        iconElement.className = "fa-solid fa-heart toast-icon";
    } else {
        iconElement.className = `fa-solid ${iconClass} toast-icon`;
    }
    toastMessage.textContent = message;
    
    toastNotification.classList.add("active");
    
    toastTimeout = setTimeout(() => {
        toastNotification.classList.remove("active");
    }, 3500);
}
