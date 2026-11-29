/**
 * FlowerShop Portal — Modular Vanilla JavaScript (ES6+)
 * Features:
 *  - Shop by Occasion & Mood + Live Search, Category Filters & Price Sorting
 *  - Interactive "Build Your Own Bouquet" Studio with Custom Cart Support
 *  - Interactive Quick-View Modal (Size, Wrapping, Quantity, Wishlist)
 *  - Persistent Slide-Over Shopping Cart Drawer (localStorage)
 *  - Express Checkout Validation & Persistent Order History
 *  - Customer Stories & Reviews Carousel + Write-a-Review Modal (localStorage)
 *  - Flower Care Guide & Accessible FAQ Accordion
 *  - Order Status Tracker Modal, Scroll-Reveal Observer & Back-to-Top Button
 */

(() => {
    'use strict';

    /* ======================================================================
       1. CONSTANTS & BOTANICAL CATALOG DATA (Existing workspace assets)
       ====================================================================== */
    const STORAGE_KEYS = {
        CART: 'flowershop_cart_bdt_v2',
        WISHLIST: 'flowershop_wishlist_v1',
        REVIEWS: 'flowershop_reviews_bdt_v2',
        ORDERS: 'flowershop_orders_bdt_v2'
    };

    const FREE_DELIVERY_THRESHOLD = 2500;
    const STANDARD_DELIVERY_FEE = 120;

    const SIZE_OPTIONS = [
        { id: 'standard', label: 'Standard', delta: 0 },
        { id: 'deluxe', label: 'Deluxe', delta: 450 },
        { id: 'grand', label: 'Grand', delta: 900 }
    ];

    const WRAP_OPTIONS = [
        'Kraft Botanical Paper',
        'Blush Satin Ribbon',
        'Sage Linen Wrap'
    ];

    const MOOD_LABELS = {
        birthday: 'Birthday',
        anniversary: 'Anniversary',
        wedding: 'Wedding',
        sympathy: 'Sympathy',
        'just-because': 'Just Because'
    };

    const PRODUCTS = [
        {
            id: 'tulip-pink-trees',
            title: 'Velvet Pink Tulip Bunch',
            seriesTag: 'Pink flower trees',
            category: 'tulips',
            categoryLabel: 'Tulips',
            occasion: 'romantic',
            occasionLabel: 'Romantic',
            moods: ['anniversary', 'wedding', 'just-because'],
            price: 1350,
            compareAtPrice: null,
            badge: 'Featured',
            badgeTone: 'default',
            image: './images/pngwing 6.png',
            alt: 'Pink flower trees — magenta pink tulip stems',
            imageFit: 'cutout',
            surface: 'blush',
            description: 'Hand-selected magenta tulips with crisp ivory-edged petals and slender emerald stems, harvested at peak bud for long-lasting vase bloom.',
            careNote: 'Stem Care: Trim 1 cm diagonally and refresh cool water every 2 days.'
        },
        {
            id: 'bouquet-mixed-ribbon',
            title: 'Crimson & Anemone Ribbon',
            seriesTag: 'Pink flower trees',
            category: 'mixed',
            categoryLabel: 'Mixed Bouquets',
            occasion: 'celebration',
            occasionLabel: 'Celebration',
            moods: ['birthday', 'wedding', 'anniversary'],
            price: 2100,
            compareAtPrice: null,
            badge: 'Featured',
            badgeTone: 'default',
            image: './images/pngwing 5.png',
            alt: 'Pink flower trees — crimson gerberas, purple anemones, and blush satin ribbon',
            imageFit: 'cutout',
            surface: 'mist',
            description: 'A lush studio bouquet combining deep crimson gerberas, violet anemones, blush alstroemeria, and soft tulips tied in a hand-knotted satin bow.',
            careNote: 'Stem Care: Keep out of direct afternoon sun for 7+ days of vibrant color.'
        },
        {
            id: 'tulip-yellow-trees',
            title: 'Golden Sunburst Tulips',
            seriesTag: 'Pink flower trees',
            category: 'tulips',
            categoryLabel: 'Tulips',
            occasion: 'celebration',
            occasionLabel: 'Celebration',
            moods: ['birthday', 'just-because', 'sympathy'],
            price: 1200,
            compareAtPrice: null,
            badge: 'Featured',
            badgeTone: 'default',
            image: './images/pngwing 7.png',
            alt: 'Pink flower trees — sunlit yellow tulips with lush green foliage',
            imageFit: 'cutout',
            surface: 'sage',
            description: 'Radiant buttercup-yellow tulips framed by sculptural green leaves—ideal for brightening sunlit living rooms and celebratory mornings.',
            careNote: 'Stem Care: Tulips gently curve toward natural light; rotate vase daily.'
        },
        {
            id: 'tulip-coral-banner',
            title: 'Coral Reef Tulip Stems',
            seriesTag: 'Signature Studio Pick',
            category: 'tulips',
            categoryLabel: 'Tulips',
            occasion: 'romantic',
            occasionLabel: 'Romantic',
            moods: ['anniversary', 'wedding', 'sympathy'],
            price: 1500,
            compareAtPrice: null,
            badge: 'Best Seller',
            badgeTone: 'default',
            image: './images/pngwing 10.png',
            alt: 'Coral-pink and cream frosted tulip bouquet',
            imageFit: 'cutout',
            surface: 'blush',
            description: 'Our signature studio tulip bundle featuring velvety coral-rose petals brushed with delicate white rims and graceful arching stems.',
            careNote: 'Stem Care: Place in a tall cylindrical vase with flower food included.'
        },
        {
            id: 'vase-crimson-tulips',
            title: 'Scarlet Majesty Vase',
            seriesTag: 'Hot Deal • 25% Off',
            category: 'gifts',
            categoryLabel: 'Gifts & Vases',
            occasion: 'romantic',
            occasionLabel: 'Romantic',
            moods: ['anniversary', 'birthday'],
            price: 2400,
            compareAtPrice: 3200,
            badge: '25% Off',
            badgeTone: 'deal',
            image: './images/pngwing 8.png',
            alt: 'Crimson red tulips arranged in a clear glass vase with white satin ribbon',
            imageFit: 'cutout',
            surface: 'blush',
            description: 'A ready-to-display heirloom glass vase overflowing with rich scarlet tulips and finished with an ivory grosgrain ribbon.',
            careNote: 'Includes keepsake glass vase; top up water every 48 hours.'
        },
        {
            id: 'roses-blush-flatlay',
            title: 'Blush Garden Rose Box',
            seriesTag: 'Instagram Favorite',
            category: 'roses',
            categoryLabel: 'Roses',
            occasion: 'celebration',
            occasionLabel: 'Celebration',
            moods: ['wedding', 'birthday', 'sympathy'],
            price: 1850,
            compareAtPrice: null,
            badge: 'New',
            badgeTone: 'default',
            image: './images/Flower 01.png',
            alt: 'Blush pink garden roses and fresh buds with fern greenery',
            imageFit: 'photo',
            surface: 'blush',
            description: 'Fragrant English-style blush garden roses paired with tight pink rosebuds and feathery woodland fern accents.',
            careNote: 'Stem Care: Gently mist outer guard petals for lasting softness.'
        },
        {
            id: 'cosmos-meadow',
            title: 'Wild Meadow Cosmos',
            seriesTag: 'Botanical Wildflower',
            category: 'mixed',
            categoryLabel: 'Mixed Bouquets',
            occasion: 'celebration',
            occasionLabel: 'Celebration',
            moods: ['sympathy', 'just-because', 'birthday'],
            price: 950,
            compareAtPrice: null,
            badge: null,
            badgeTone: 'default',
            image: './images/Rectangle 4.png',
            alt: 'White and magenta cosmos wildflowers with delicate foliage',
            imageFit: 'photo',
            surface: 'sage',
            description: 'Airy garden-picked cosmos in crisp white, soft rose, and plum-magenta with lacy stems for an effortless wildflower aesthetic.',
            careNote: 'Stem Care: Snip stems cleanly and arrange loosely for airy movement.'
        },
        {
            id: 'mug-spring-blooms',
            title: 'Morning Blossom Mug',
            seriesTag: 'Ceramic Keepsake',
            category: 'gifts',
            categoryLabel: 'Gifts & Vases',
            occasion: 'celebration',
            occasionLabel: 'Celebration',
            moods: ['birthday', 'just-because'],
            price: 1650,
            compareAtPrice: null,
            badge: 'Gift Set',
            badgeTone: 'default',
            image: './images/Rectangle 5.png',
            alt: 'White ceramic cup arrangement with hyacinth, daisies, and daffodils',
            imageFit: 'photo',
            surface: 'blush',
            description: 'Cheerful spring hyacinth, violet asters, pink blooms, and sunny daffodils styled inside a reusable matte ceramic cup and saucer.',
            careNote: 'Keep floral foam damp with small sips of fresh water daily.'
        },
        {
            id: 'roses-crimson-duo',
            title: 'Classic Velvet Red Roses',
            seriesTag: 'Timeless Gesture',
            category: 'roses',
            categoryLabel: 'Roses',
            occasion: 'romantic',
            occasionLabel: 'Romantic',
            moods: ['anniversary', 'just-because'],
            price: 850,
            compareAtPrice: null,
            badge: null,
            badgeTone: 'default',
            image: './images/Rectangle 6.png',
            alt: 'Classic deep red velvet roses on sturdy green stems',
            imageFit: 'photo',
            surface: 'mist',
            description: 'Long-stemmed velvet crimson roses with crisp deep-green leaves—understated elegance crafted for heartfelt moments.',
            careNote: 'Stem Care: Remove lower leaves below the waterline to keep water clear.'
        }
    ];

    /* ======================================================================
       2. BUILD-YOUR-OWN BOUQUET, REVIEWS & ORDER TRACKER DATA
       ====================================================================== */
    const BUILDER_FLOWERS = [
        {
            id: 'tulip-pink-trees',
            name: 'Velvet Pink Tulips',
            image: './images/pngwing 6.png',
            imageFit: 'cutout',
            basePrice: 1150
        },
        {
            id: 'bouquet-mixed-ribbon',
            name: 'Crimson & Anemone Mix',
            image: './images/pngwing 5.png',
            imageFit: 'cutout',
            basePrice: 1650
        },
        {
            id: 'tulip-yellow-trees',
            name: 'Golden Sunburst Tulips',
            image: './images/pngwing 7.png',
            imageFit: 'cutout',
            basePrice: 1050
        },
        {
            id: 'tulip-coral-banner',
            name: 'Coral Reef Tulips',
            image: './images/pngwing 10.png',
            imageFit: 'cutout',
            basePrice: 1300
        },
        {
            id: 'roses-blush-flatlay',
            name: 'Blush Garden Roses',
            image: './images/Flower 01.png',
            imageFit: 'photo',
            basePrice: 1550
        },
        {
            id: 'roses-crimson-duo',
            name: 'Velvet Crimson Roses',
            image: './images/Rectangle 6.png',
            imageFit: 'photo',
            basePrice: 800
        }
    ];

    const BUILDER_SIZES = [
        { id: 'petite', label: 'Petite', stems: '7 Stems', delta: 0 },
        { id: 'classic', label: 'Classic', stems: '12 Stems', delta: 450 },
        { id: 'grand', label: 'Grand', stems: '20 Stems', delta: 950 }
    ];

    const BUILDER_WRAPS = [
        { label: 'Kraft Botanical Paper', bg: 'linear-gradient(180deg, #F6F0E6 0%, #EBDFCA 100%)' },
        { label: 'Blush Satin Wrap', bg: 'linear-gradient(180deg, #FAF0EE 0%, #F2D6D2 100%)' },
        { label: 'Sage Linen Wrap', bg: 'linear-gradient(180deg, #EEF3EC 0%, #D3DFCD 100%)' }
    ];

    const BUILDER_RIBBONS = [
        { label: 'Terracotta Rose', color: '#B54942' },
        { label: 'Champagne Cream', color: '#D8C29D' },
        { label: 'Forest Velvet', color: '#1C3124' },
        { label: 'Blush Silk', color: '#DE8592' }
    ];

    const DEFAULT_REVIEWS = [
        {
            id: 'rev-1',
            author: 'Rahim Chowdhury',
            bouquet: 'Velvet Pink Tulip Bunch',
            occasion: 'Anniversary',
            rating: 5,
            date: '2 days ago',
            text: 'The tulips arrived crisp and tightly budded in Dhanmondi, then opened into the richest magenta blooms over the week. Wrapping looked truly editorial.'
        },
        {
            id: 'rev-2',
            author: 'Emon Hasan',
            bouquet: 'Crimson & Anemone Ribbon',
            occasion: 'Birthday',
            rating: 5,
            date: '5 days ago',
            text: 'Same-day delivery to Banani came right on schedule before dinner. The satin ribbon bow and hand-written botanical card made my sister tear up.'
        },
        {
            id: 'rev-3',
            author: 'Zinnia Rahman',
            bouquet: 'Blush Garden Rose Box',
            occasion: 'Wedding',
            rating: 5,
            date: '1 week ago',
            text: 'Used the studio configurator for our bridal shower centerpieces in Gulshan—fragrant garden roses lasted nearly ten days without wilting.'
        },
        {
            id: 'rev-4',
            author: 'Nadim Ahmed',
            bouquet: 'Scarlet Majesty Vase',
            occasion: 'Just Because',
            rating: 5,
            date: '2 weeks ago',
            text: 'The 25% off vase bundle was effortless. No trimming panic—the flowers came nestled in a heavy glass vase with crystal-clear care instructions.'
        }
    ];

    const TRACK_STAGES = [
        'Order Confirmed',
        'Hand-Tying Bouquet',
        'Out for Delivery',
        'Delivered'
    ];

    const SAMPLE_ORDER = {
        orderRef: '#FLW-2026-1042',
        recipient: 'Farhana Kabir',
        address: 'House 24, Road 11, Banani, Dhaka 1213',
        deliveryDate: 'Today (Same-Day Dhaka Dispatch)',
        total: 2400,
        itemsSummary: '1x Scarlet Majesty Vase (Standard)',
        stageIndex: 1
    };

    /* ======================================================================
       3. APPLICATION STATE & STORAGE HELPERS
       ====================================================================== */
    const state = {
        searchQuery: '',
        activeFilter: 'all',
        activeMood: null,
        sortBy: 'featured',
        cart: [],
        wishlist: [],
        reviews: [],
        orders: [],
        activeReviewIndex: 0,
        reviewRating: 5,
        activeTrackedRef: null,
        builder: {
            flowerId: BUILDER_FLOWERS[0].id,
            sizeId: 'classic',
            wrap: BUILDER_WRAPS[0].label,
            ribbon: BUILDER_RIBBONS[0].label,
            giftNote: ''
        },
        quickView: {
            productId: null,
            sizeId: 'standard',
            wrap: WRAP_OPTIONS[0],
            quantity: 1
        },
        lastFocusedEl: null
    };

    function readStorage(key, fallback) {
        try {
            const raw = window.localStorage.getItem(key);
            if (!raw) return fallback;
            const parsed = JSON.parse(raw);
            return Array.isArray(parsed) ? parsed : fallback;
        } catch {
            return fallback;
        }
    }

    function writeStorage(key, value) {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Silently ignore if storage quota or private browsing blocks writes
        }
    }

    function loadPersistedState() {
        const validIds = new Set(PRODUCTS.map((p) => p.id));

        const savedWishlist = readStorage(STORAGE_KEYS.WISHLIST, []);
        state.wishlist = savedWishlist.filter((id) => validIds.has(id));

        const savedCart = readStorage(STORAGE_KEYS.CART, []);
        state.cart = savedCart.filter((item) => {
            if (!item || !Number.isInteger(item.quantity) || item.quantity <= 0) return false;
            if (item.isCustom) {
                return (
                    typeof item.title === 'string' &&
                    typeof item.image === 'string' &&
                    typeof item.unitPrice === 'number' &&
                    item.unitPrice > 0
                );
            }
            return validIds.has(item.productId);
        });

        const savedReviews = readStorage(STORAGE_KEYS.REVIEWS, null);
        state.reviews =
            Array.isArray(savedReviews) && savedReviews.length > 0
                ? savedReviews
                : [...DEFAULT_REVIEWS];

        const savedOrders = readStorage(STORAGE_KEYS.ORDERS, null);
        state.orders =
            Array.isArray(savedOrders) && savedOrders.length > 0
                ? savedOrders
                : [SAMPLE_ORDER];
    }

    /* ======================================================================
       4. DOM REFERENCES & UTILITIES
       ====================================================================== */
    const dom = {
        siteHeader: document.getElementById('site-header'),
        mobileMenuBtn: document.getElementById('mobile-menu-btn'),
        mobileNav: document.getElementById('mobile-nav'),
        navTrackBtn: document.getElementById('nav-track-btn'),
        mobileTrackBtn: document.getElementById('mobile-track-btn'),
        footerTrackBtn: document.getElementById('footer-track-btn'),
        navWishlistBtn: document.getElementById('nav-wishlist-btn'),
        wishlistCount: document.getElementById('wishlist-count'),
        navCartBtn: document.getElementById('nav-cart-btn'),
        cartCount: document.getElementById('cart-count'),

        occasionsGrid: document.getElementById('occasions-grid'),
        activeMoodBar: document.getElementById('active-mood-bar'),
        activeMoodName: document.getElementById('active-mood-name'),
        clearMoodBtn: document.getElementById('clear-mood-btn'),

        shopSearch: document.getElementById('shop-search'),
        clearSearchBtn: document.getElementById('clear-search-btn'),
        priceSort: document.getElementById('price-sort'),
        categoryFilters: document.getElementById('category-filters'),
        favoritesFilterCount: document.getElementById('favorites-filter-count'),
        catalogCount: document.getElementById('catalog-count'),
        productGrid: document.getElementById('product-grid'),
        emptyState: document.getElementById('empty-state'),
        emptyStateMsg: document.getElementById('empty-state-message'),
        resetFiltersBtn: document.getElementById('reset-filters-btn'),

        builderStage: document.getElementById('builder-stage'),
        builderStageSize: document.getElementById('builder-stage-size'),
        builderFlowerVisual: document.getElementById('builder-flower-visual'),
        builderPreviewImg: document.getElementById('builder-preview-img'),
        builderRibbonDot: document.getElementById('builder-ribbon-dot'),
        builderWrapPreview: document.getElementById('builder-wrap-preview'),
        builderGiftPreviewCard: document.getElementById('builder-gift-preview-card'),
        builderGiftPreviewText: document.getElementById('builder-gift-preview-text'),
        builderTotalPrice: document.getElementById('builder-total-price'),
        builderSummaryMeta: document.getElementById('builder-summary-meta'),
        builderAddBtn: document.getElementById('builder-add-btn'),
        builderFlowerOptions: document.getElementById('builder-flower-options'),
        builderSizeOptions: document.getElementById('builder-size-options'),
        builderWrapOptions: document.getElementById('builder-wrap-options'),
        builderRibbonOptions: document.getElementById('builder-ribbon-options'),
        builderGiftNote: document.getElementById('builder-gift-note'),
        builderCharCount: document.getElementById('builder-char-count'),

        reviewsRatingSummary: document.getElementById('reviews-rating-summary'),
        reviewsCarousel: document.getElementById('reviews-carousel'),
        reviewsTrack: document.getElementById('reviews-track'),
        reviewsPrevBtn: document.getElementById('reviews-prev-btn'),
        reviewsNextBtn: document.getElementById('reviews-next-btn'),
        reviewsDots: document.getElementById('reviews-dots'),
        openReviewModalBtn: document.getElementById('open-review-modal-btn'),

        faqAccordion: document.getElementById('faq-accordion'),

        quickViewModal: document.getElementById('quick-view-modal'),
        qvCloseBtn: document.getElementById('qv-close-btn'),
        qvMediaBox: document.getElementById('qv-media-box'),
        qvImage: document.getElementById('qv-image'),
        qvBadge: document.getElementById('qv-badge'),
        qvCategory: document.getElementById('qv-category'),
        qvTitle: document.getElementById('qv-title'),
        qvSubtitle: document.getElementById('qv-subtitle'),
        qvPrice: document.getElementById('qv-price'),
        qvComparePrice: document.getElementById('qv-compare-price'),
        qvDescription: document.getElementById('qv-description'),
        qvCare: document.getElementById('qv-care'),
        qvSizeOptions: document.getElementById('qv-size-options'),
        qvWrapOptions: document.getElementById('qv-wrap-options'),
        qvQtyDec: document.getElementById('qv-qty-dec'),
        qvQtyValue: document.getElementById('qv-qty-value'),
        qvQtyInc: document.getElementById('qv-qty-inc'),
        qvAddCartBtn: document.getElementById('qv-add-cart-btn'),
        qvWishlistBtn: document.getElementById('qv-wishlist-btn'),

        cartBackdrop: document.getElementById('cart-backdrop'),
        cartDrawer: document.getElementById('cart-drawer'),
        cartCloseBtn: document.getElementById('cart-close-btn'),
        cartDrawerCount: document.getElementById('cart-drawer-count'),
        deliveryProgressText: document.getElementById('delivery-progress-text'),
        deliveryProgressBar: document.getElementById('delivery-progress-bar'),
        cartItemsList: document.getElementById('cart-items-list'),
        cartEmptyState: document.getElementById('cart-empty-state'),
        cartBrowseBtn: document.getElementById('cart-browse-btn'),
        cartSummary: document.getElementById('cart-summary'),
        cartSubtotal: document.getElementById('cart-subtotal'),
        cartDelivery: document.getElementById('cart-delivery'),
        cartTotal: document.getElementById('cart-total'),
        clearCartBtn: document.getElementById('clear-cart-btn'),
        checkoutOpenBtn: document.getElementById('checkout-open-btn'),

        checkoutModal: document.getElementById('checkout-modal'),
        checkoutCloseBtn: document.getElementById('checkout-close-btn'),
        checkoutFormView: document.getElementById('checkout-form-view'),
        checkoutSuccessView: document.getElementById('checkout-success-view'),
        checkoutOrderSummary: document.getElementById('checkout-order-summary'),
        checkoutForm: document.getElementById('checkout-form'),
        coName: document.getElementById('co-name'),
        coEmail: document.getElementById('co-email'),
        coPhone: document.getElementById('co-phone'),
        coAddress: document.getElementById('co-address'),
        coDate: document.getElementById('co-date'),
        coNote: document.getElementById('co-note'),
        checkoutOrderRef: document.getElementById('checkout-order-ref'),
        checkoutSuccessDetails: document.getElementById('checkout-success-details'),
        checkoutTrackOrderBtn: document.getElementById('checkout-track-order-btn'),
        checkoutDoneBtn: document.getElementById('checkout-done-btn'),

        reviewModal: document.getElementById('review-modal'),
        reviewCloseBtn: document.getElementById('review-close-btn'),
        reviewForm: document.getElementById('review-form'),
        revName: document.getElementById('rev-name'),
        revBouquet: document.getElementById('rev-bouquet'),
        revRatingGroup: document.getElementById('rev-rating-group'),
        revOccasion: document.getElementById('rev-occasion'),
        revText: document.getElementById('rev-text'),

        trackModal: document.getElementById('track-modal'),
        trackCloseBtn: document.getElementById('track-close-btn'),
        trackForm: document.getElementById('track-form'),
        trackOrderInput: document.getElementById('track-order-input'),
        trackRecentOrders: document.getElementById('track-recent-orders'),
        trackEmptyMsg: document.getElementById('track-empty-msg'),
        trackResult: document.getElementById('track-result'),
        trackResRef: document.getElementById('track-res-ref'),
        trackResRecipient: document.getElementById('track-res-recipient'),
        trackResMeta: document.getElementById('track-res-meta'),
        trackResStatus: document.getElementById('track-res-status'),
        trackStepper: document.getElementById('track-stepper'),
        trackResItems: document.getElementById('track-res-items'),
        trackAdvanceBtn: document.getElementById('track-advance-btn'),

        contactForm: document.getElementById('contact-form'),
        contactName: document.getElementById('contact-name'),
        contactEmail: document.getElementById('contact-email'),
        contactOccasion: document.getElementById('contact-occasion'),
        contactMessage: document.getElementById('contact-message'),
        contactFeedback: document.getElementById('contact-feedback'),

        newsletterForm: document.getElementById('newsletter-form'),
        newsletterEmail: document.getElementById('newsletter-email'),
        newsletterFeedback: document.getElementById('newsletter-feedback'),

        backToTopBtn: document.getElementById('back-to-top-btn'),
        toastContainer: document.getElementById('toast-container')
    };

    function formatCurrency(amount) {
        return `৳${Math.round(Number(amount)).toLocaleString('en-US')}`;
    }

    function escapeHtml(text) {
        return String(text)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getProductById(productId) {
        return PRODUCTS.find((p) => p.id === productId) || null;
    }

    function isWishlisted(productId) {
        return state.wishlist.includes(productId);
    }

    function bumpBadge(el) {
        if (!el) return;
        el.classList.remove('is-bumping');
        void el.offsetWidth;
        el.classList.add('is-bumping');
    }

    function showToast(message, variant = 'default') {
        if (!dom.toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${variant === 'rose' ? 'toast--rose' : ''}`.trim();
        toast.innerHTML = `<span>${escapeHtml(message)}</span>`;
        dom.toastContainer.appendChild(toast);

        window.setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(-6px)';
            toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
            window.setTimeout(() => toast.remove(), 200);
        }, 3200);
    }

    function syncBodyScrollLock() {
        const anyOverlayOpen =
            !dom.quickViewModal.hidden ||
            !dom.cartDrawer.hidden ||
            !dom.checkoutModal.hidden ||
            !dom.reviewModal.hidden ||
            !dom.trackModal.hidden;
        document.body.classList.toggle('no-scroll', anyOverlayOpen);
    }

    function restoreLastFocus() {
        if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
            state.lastFocusedEl.focus();
        }
    }

    /* ======================================================================
       5. CATALOG FILTERING, MOODS, SORTING & PRODUCT RENDERING
       ====================================================================== */
    function getFilteredProducts() {
        const query = state.searchQuery.trim().toLowerCase();

        const filtered = PRODUCTS.filter((product) => {
            if (state.activeFilter === 'favorites') {
                if (!isWishlisted(product.id)) return false;
            } else if (state.activeFilter !== 'all') {
                const matchesCategory = product.category === state.activeFilter;
                const matchesOccasion = product.occasion === state.activeFilter;
                if (!matchesCategory && !matchesOccasion) return false;
            }

            if (state.activeMood) {
                if (!Array.isArray(product.moods) || !product.moods.includes(state.activeMood)) {
                    return false;
                }
            }

            if (query) {
                const moodText = (product.moods || []).map((m) => MOOD_LABELS[m] || m).join(' ');
                const haystack = [
                    product.title,
                    product.seriesTag,
                    product.categoryLabel,
                    product.occasionLabel,
                    moodText,
                    product.description
                ]
                    .join(' ')
                    .toLowerCase();

                if (!haystack.includes(query)) return false;
            }

            return true;
        });

        const sorted = [...filtered];
        if (state.sortBy === 'price-asc') {
            sorted.sort((a, b) => a.price - b.price);
        } else if (state.sortBy === 'price-desc') {
            sorted.sort((a, b) => b.price - a.price);
        } else if (state.sortBy === 'name-asc') {
            sorted.sort((a, b) => a.title.localeCompare(b.title));
        }

        return sorted;
    }

    function syncOccasionCardsUI() {
        if (!dom.occasionsGrid) return;
        dom.occasionsGrid.querySelectorAll('[data-occasion-mood]').forEach((card) => {
            card.classList.toggle('is-active', card.dataset.occasionMood === state.activeMood);
        });

        if (state.activeMood) {
            dom.activeMoodBar.hidden = false;
            dom.activeMoodName.textContent = MOOD_LABELS[state.activeMood] || state.activeMood;
        } else {
            dom.activeMoodBar.hidden = true;
        }
    }

    function renderCatalog() {
        const items = getFilteredProducts();
        const totalCount = PRODUCTS.length;

        syncOccasionCardsUI();
        dom.catalogCount.textContent = `Showing ${items.length} of ${totalCount} arrangements`;

        if (items.length === 0) {
            dom.productGrid.innerHTML = '';
            dom.productGrid.hidden = true;
            dom.emptyState.hidden = false;

            if (state.activeFilter === 'favorites' && state.wishlist.length === 0) {
                dom.emptyStateMsg.textContent =
                    'You have not saved any favorite bouquets yet. Tap the heart icon on any arrangement to build your wishlist.';
            } else {
                dom.emptyStateMsg.textContent =
                    'No floral arrangements matched your search or selected filters. Try clearing a filter to see all blooms.';
            }
            return;
        }

        dom.emptyState.hidden = true;
        dom.productGrid.hidden = false;

        dom.productGrid.innerHTML = items
            .map((product) => {
                const saved = isWishlisted(product.id);
                const badgeMarkup = product.badge
                    ? `<span class="product-badge ${product.badgeTone === 'deal' ? 'product-badge--deal' : ''}">${escapeHtml(product.badge)}</span>`
                    : '';
                const compareMarkup = product.compareAtPrice
                    ? `<span class="product-compare">${formatCurrency(product.compareAtPrice)}</span>`
                    : '';

                return `
                    <article class="product-card" data-product-id="${escapeHtml(product.id)}">
                        <div class="product-media product-media--${escapeHtml(product.surface)} product-media--${escapeHtml(product.imageFit)}" data-action="quick-view" data-product-id="${escapeHtml(product.id)}">
                            ${badgeMarkup}
                            <button
                                type="button"
                                class="wishlist-card-btn ${saved ? 'is-wishlisted' : ''}"
                                data-action="toggle-wishlist"
                                data-product-id="${escapeHtml(product.id)}"
                                aria-label="${saved ? 'Remove from favorites' : 'Save to favorites'}"
                                aria-pressed="${saved ? 'true' : 'false'}"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </button>
                            <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}" loading="lazy">
                            <span class="quick-view-chip">Quick View</span>
                        </div>

                        <div class="product-body">
                            <div class="product-meta">
                                <span>${escapeHtml(product.categoryLabel)}</span>
                                <span>${escapeHtml(product.occasionLabel)}</span>
                            </div>

                            <button type="button" class="product-title-btn" data-action="quick-view" data-product-id="${escapeHtml(product.id)}">
                                ${escapeHtml(product.title)}
                            </button>

                            <span class="product-series-tag">${escapeHtml(product.seriesTag)}</span>

                            <p class="product-desc">${escapeHtml(product.description)}</p>

                            <div class="product-footer">
                                <div class="product-pricing">
                                    <span class="product-price">${formatCurrency(product.price)}</span>
                                    ${compareMarkup}
                                </div>
                                <button
                                    type="button"
                                    class="card-add-btn"
                                    data-action="add-to-cart"
                                    data-product-id="${escapeHtml(product.id)}"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join('');
    }

    function setActiveFilter(filterName) {
        state.activeFilter = filterName;

        const pills = dom.categoryFilters.querySelectorAll('.filter-pill');
        pills.forEach((pill) => {
            pill.classList.toggle('is-active', pill.dataset.filter === filterName);
        });

        dom.navWishlistBtn.classList.toggle('is-active-filter', filterName === 'favorites');
        renderCatalog();
    }

    function selectOccasionMood(moodKey) {
        state.activeMood = moodKey;
        setActiveFilter('all');
        document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        showToast(`Showing ${MOOD_LABELS[moodKey] || moodKey} arrangements`);
    }

    function resetAllFilters() {
        state.searchQuery = '';
        state.activeMood = null;
        state.sortBy = 'featured';
        dom.shopSearch.value = '';
        dom.clearSearchBtn.hidden = true;
        dom.priceSort.value = 'featured';
        setActiveFilter('all');
    }

    /* ======================================================================
       6. BUILD YOUR OWN BOUQUET STUDIO
       ====================================================================== */
    function getBuilderSelection() {
        const flower = BUILDER_FLOWERS.find((f) => f.id === state.builder.flowerId) || BUILDER_FLOWERS[0];
        const size = BUILDER_SIZES.find((s) => s.id === state.builder.sizeId) || BUILDER_SIZES[1];
        const wrap = BUILDER_WRAPS.find((w) => w.label === state.builder.wrap) || BUILDER_WRAPS[0];
        const ribbon = BUILDER_RIBBONS.find((r) => r.label === state.builder.ribbon) || BUILDER_RIBBONS[0];
        const total = flower.basePrice + size.delta;

        return { flower, size, wrap, ribbon, total };
    }

    function renderBuilder() {
        if (!dom.builderFlowerOptions) return;

        const { flower, size, wrap, ribbon, total } = getBuilderSelection();
        const note = state.builder.giftNote.trim();

        // Update Live Preview Stage
        dom.builderStage.style.background = wrap.bg;
        dom.builderStageSize.textContent = `${size.label} • ${size.stems}`;
        dom.builderFlowerVisual.classList.toggle('is-photo', flower.imageFit === 'photo');
        dom.builderPreviewImg.src = flower.image;
        dom.builderPreviewImg.alt = `Custom bouquet preview — ${flower.name}`;
        dom.builderRibbonDot.style.backgroundColor = ribbon.color;
        dom.builderWrapPreview.textContent = `${wrap.label} • ${ribbon.label} Ribbon`;

        if (note.length > 0) {
            dom.builderGiftPreviewCard.hidden = false;
            dom.builderGiftPreviewText.textContent = `"${note}"`;
        } else {
            dom.builderGiftPreviewCard.hidden = true;
        }

        dom.builderTotalPrice.textContent = formatCurrency(total);
        dom.builderSummaryMeta.textContent = `${flower.name} • ${size.label} (${size.stems})`;
        dom.builderCharCount.textContent = `${state.builder.giftNote.length} / 120`;

        // Step 1: Base Flowers
        dom.builderFlowerOptions.innerHTML = BUILDER_FLOWERS.map((opt) => {
            const selected = opt.id === flower.id;
            return `
                <button
                    type="button"
                    class="builder-flower-btn ${selected ? 'is-selected' : ''}"
                    role="radio"
                    aria-checked="${selected ? 'true' : 'false'}"
                    data-builder-flower="${escapeHtml(opt.id)}"
                >
                    <span class="builder-flower-thumb ${opt.imageFit === 'photo' ? 'is-photo' : ''}">
                        <img src="${escapeHtml(opt.image)}" alt="${escapeHtml(opt.name)}">
                    </span>
                    <span class="builder-flower-name">${escapeHtml(opt.name)}</span>
                    <span class="builder-flower-price">From ${formatCurrency(opt.basePrice)}</span>
                </button>
            `;
        }).join('');

        // Step 2: Size Options
        dom.builderSizeOptions.innerHTML = BUILDER_SIZES.map((opt) => {
            const selected = opt.id === size.id;
            const addLabel = opt.delta === 0 ? 'Base' : `+৳${opt.delta}`;
            return `
                <button
                    type="button"
                    class="builder-size-btn ${selected ? 'is-selected' : ''}"
                    role="radio"
                    aria-checked="${selected ? 'true' : 'false'}"
                    data-builder-size="${escapeHtml(opt.id)}"
                >
                    <strong>${escapeHtml(opt.label)}</strong>
                    <span>${escapeHtml(opt.stems)} &bull; ${escapeHtml(addLabel)}</span>
                </button>
            `;
        }).join('');

        // Step 3a: Wraps
        dom.builderWrapOptions.innerHTML = BUILDER_WRAPS.map((opt) => {
            const selected = opt.label === wrap.label;
            return `
                <button
                    type="button"
                    class="option-pill ${selected ? 'is-selected' : ''}"
                    role="radio"
                    aria-checked="${selected ? 'true' : 'false'}"
                    data-builder-wrap="${escapeHtml(opt.label)}"
                >
                    ${escapeHtml(opt.label)}
                </button>
            `;
        }).join('');

        // Step 3b: Ribbon Swatches
        dom.builderRibbonOptions.innerHTML = BUILDER_RIBBONS.map((opt) => {
            const selected = opt.label === ribbon.label;
            return `
                <button
                    type="button"
                    class="ribbon-swatch-btn ${selected ? 'is-selected' : ''}"
                    role="radio"
                    aria-checked="${selected ? 'true' : 'false'}"
                    data-builder-ribbon="${escapeHtml(opt.label)}"
                >
                    <span class="ribbon-swatch-circle" style="background-color: ${escapeHtml(opt.color)}"></span>
                    <span>${escapeHtml(opt.label)}</span>
                </button>
            `;
        }).join('');
    }

    function addCustomBouquetToCart() {
        const { flower, size, wrap, ribbon, total } = getBuilderSelection();
        const giftNote = state.builder.giftNote.trim();
        const wrapSummary = `${wrap.label} • ${ribbon.label} Ribbon`;
        const sizeSummary = `${size.label} (${size.stems})`;
        const customKey = `custom__${flower.id}__${size.id}__${wrap.label}__${ribbon.label}__${giftNote}`;

        const existing = state.cart.find((item) => item.key === customKey);
        if (existing) {
            existing.quantity += 1;
        } else {
            state.cart.push({
                key: customKey,
                productId: `custom-${flower.id}`,
                baseProductId: flower.id,
                isCustom: true,
                title: `Custom: ${flower.name}`,
                image: flower.image,
                imageFit: flower.imageFit,
                sizeId: size.id,
                sizeLabel: sizeSummary,
                wrap: wrapSummary,
                giftNote,
                unitPrice: total,
                quantity: 1
            });
        }

        writeStorage(STORAGE_KEYS.CART, state.cart);
        renderCart();
        bumpBadge(dom.cartCount);
        showToast(`Added custom "${flower.name}" bouquet to cart!`, 'rose');
        openCartDrawer();
    }

    /* ======================================================================
       7. WISHLIST / FAVORITES MANAGEMENT
       ====================================================================== */
    function updateWishlistBadges() {
        const count = state.wishlist.length;
        dom.wishlistCount.textContent = String(count);
        dom.favoritesFilterCount.textContent = String(count);
    }

    function toggleWishlist(productId) {
        const product = getProductById(productId);
        if (!product) return;

        const index = state.wishlist.indexOf(productId);
        if (index >= 0) {
            state.wishlist.splice(index, 1);
            showToast(`Removed "${product.title}" from favorites.`);
        } else {
            state.wishlist.push(productId);
            showToast(`Saved "${product.title}" to favorites!`, 'rose');
        }

        writeStorage(STORAGE_KEYS.WISHLIST, state.wishlist);
        updateWishlistBadges();
        bumpBadge(dom.wishlistCount);
        renderCatalog();

        if (!dom.quickViewModal.hidden && state.quickView.productId === productId) {
            syncQuickViewWishlistBtn(productId);
        }
    }

    /* ======================================================================
       8. SHOPPING CART STATE, DRAWER & CALCULATIONS
       ====================================================================== */
    function getCartItemKey(productId, sizeId, wrap) {
        return `${productId}__${sizeId}__${wrap}`;
    }

    function computeCartTotals() {
        const subtotal = state.cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
        const totalQty = state.cart.reduce((sum, item) => sum + item.quantity, 0);
        const delivery = subtotal === 0 ? 0 : subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
        const total = subtotal + delivery;

        return { subtotal, totalQty, delivery, total };
    }

    function addToCart(productId, sizeId = 'standard', wrap = WRAP_OPTIONS[0], quantity = 1) {
        const product = getProductById(productId);
        if (!product) return;

        const sizeObj = SIZE_OPTIONS.find((s) => s.id === sizeId) || SIZE_OPTIONS[0];
        const unitPrice = product.price + sizeObj.delta;
        const key = getCartItemKey(product.id, sizeObj.id, wrap);

        const existing = state.cart.find((item) => item.key === key);
        if (existing) {
            existing.quantity += quantity;
        } else {
            state.cart.push({
                key,
                productId: product.id,
                title: product.title,
                image: product.image,
                imageFit: product.imageFit,
                sizeId: sizeObj.id,
                sizeLabel: sizeObj.label,
                wrap,
                unitPrice,
                quantity
            });
        }

        writeStorage(STORAGE_KEYS.CART, state.cart);
        renderCart();
        bumpBadge(dom.cartCount);
        showToast(`Added ${quantity} × "${product.title}" (${sizeObj.label}) to cart.`, 'rose');
    }

    function updateCartItemQuantity(itemKey, delta) {
        const index = state.cart.findIndex((item) => item.key === itemKey);
        if (index === -1) return;

        state.cart[index].quantity += delta;
        if (state.cart[index].quantity <= 0) {
            const removed = state.cart.splice(index, 1)[0];
            showToast(`Removed "${removed.title}" from cart.`);
        }

        writeStorage(STORAGE_KEYS.CART, state.cart);
        renderCart();
        bumpBadge(dom.cartCount);
    }

    function removeCartItem(itemKey) {
        const index = state.cart.findIndex((item) => item.key === itemKey);
        if (index === -1) return;

        const removed = state.cart.splice(index, 1)[0];
        writeStorage(STORAGE_KEYS.CART, state.cart);
        renderCart();
        showToast(`Removed "${removed.title}" from cart.`);
    }

    function clearCart() {
        state.cart = [];
        writeStorage(STORAGE_KEYS.CART, state.cart);
        renderCart();
        showToast('Shopping cart cleared.');
    }

    function renderCart() {
        const { subtotal, totalQty, delivery, total } = computeCartTotals();

        dom.cartCount.textContent = String(totalQty);
        dom.cartDrawerCount.textContent = String(totalQty);

        const remaining = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
        const progressPercent = Math.min(100, (subtotal / FREE_DELIVERY_THRESHOLD) * 100);
        dom.deliveryProgressBar.style.width = `${progressPercent}%`;

        if (subtotal === 0) {
            dom.deliveryProgressText.textContent = `Complimentary delivery on orders over ${formatCurrency(FREE_DELIVERY_THRESHOLD)}`;
        } else if (remaining > 0) {
            dom.deliveryProgressText.textContent = `Add ${formatCurrency(remaining)} more for complimentary botanical delivery`;
        } else {
            dom.deliveryProgressText.textContent = 'Unlocked: Complimentary botanical delivery!';
        }

        if (state.cart.length === 0) {
            dom.cartItemsList.innerHTML = '';
            dom.cartEmptyState.hidden = false;
            dom.cartSummary.hidden = true;
            return;
        }

        dom.cartEmptyState.hidden = true;
        dom.cartSummary.hidden = false;

        dom.cartItemsList.innerHTML = state.cart
            .map((item) => {
                const lineTotal = item.unitPrice * item.quantity;
                const noteMarkup = item.giftNote
                    ? `<p class="cart-item-note">Note: "${escapeHtml(item.giftNote)}"</p>`
                    : '';

                return `
                    <div class="cart-item" data-cart-key="${escapeHtml(item.key)}">
                        <div class="cart-item-thumb ${item.imageFit === 'photo' ? 'is-photo' : ''}">
                            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}">
                        </div>
                        <div class="cart-item-info">
                            <div class="cart-item-top">
                                <span class="cart-item-title">${escapeHtml(item.title)}</span>
                                <button type="button" class="cart-remove-btn" data-cart-action="remove" data-cart-key="${escapeHtml(item.key)}" aria-label="Remove ${escapeHtml(item.title)}">
                                    Remove
                                </button>
                            </div>
                            <p class="cart-item-options">${escapeHtml(item.sizeLabel)} &bull; ${escapeHtml(item.wrap)}</p>
                            ${noteMarkup}
                            <div class="cart-item-bottom">
                                <div class="cart-qty-control" aria-label="Quantity for ${escapeHtml(item.title)}">
                                    <button type="button" class="cart-qty-btn" data-cart-action="dec" data-cart-key="${escapeHtml(item.key)}" aria-label="Decrease quantity">&minus;</button>
                                    <span class="cart-qty-num">${item.quantity}</span>
                                    <button type="button" class="cart-qty-btn" data-cart-action="inc" data-cart-key="${escapeHtml(item.key)}" aria-label="Increase quantity">+</button>
                                </div>
                                <span class="cart-item-price">${formatCurrency(lineTotal)}</span>
                            </div>
                        </div>
                    </div>
                `;
            })
            .join('');

        dom.cartSubtotal.textContent = formatCurrency(subtotal);
        dom.cartDelivery.textContent = delivery === 0 ? 'Free' : formatCurrency(delivery);
        dom.cartTotal.textContent = formatCurrency(total);
    }

    function openCartDrawer() {
        state.lastFocusedEl = document.activeElement;
        dom.cartBackdrop.hidden = false;
        dom.cartDrawer.hidden = false;
        dom.navCartBtn.setAttribute('aria-expanded', 'true');
        syncBodyScrollLock();
        dom.cartCloseBtn.focus();
    }

    function closeCartDrawer() {
        dom.cartBackdrop.hidden = true;
        dom.cartDrawer.hidden = true;
        dom.navCartBtn.setAttribute('aria-expanded', 'false');
        syncBodyScrollLock();
        restoreLastFocus();
    }

    /* ======================================================================
       9. PRODUCT QUICK-VIEW MODAL
       ====================================================================== */
    function syncQuickViewWishlistBtn(productId) {
        const saved = isWishlisted(productId);
        dom.qvWishlistBtn.classList.toggle('is-wishlisted', saved);
        dom.qvWishlistBtn.setAttribute('aria-pressed', saved ? 'true' : 'false');
        dom.qvWishlistBtn.setAttribute('aria-label', saved ? 'Remove from favorites' : 'Save to favorites');
    }

    function renderQuickViewOptions(product) {
        const currentSize = SIZE_OPTIONS.find((s) => s.id === state.quickView.sizeId) || SIZE_OPTIONS[0];
        const calculatedPrice = product.price + currentSize.delta;

        dom.qvPrice.textContent = formatCurrency(calculatedPrice);
        if (product.compareAtPrice) {
            dom.qvComparePrice.hidden = false;
            dom.qvComparePrice.textContent = formatCurrency(product.compareAtPrice + currentSize.delta);
        } else {
            dom.qvComparePrice.hidden = true;
        }

        dom.qvQtyValue.textContent = String(state.quickView.quantity);
        dom.qvAddCartBtn.textContent = `Add to Cart — ${formatCurrency(calculatedPrice * state.quickView.quantity)}`;

        dom.qvSizeOptions.innerHTML = SIZE_OPTIONS.map((opt) => {
            const active = opt.id === state.quickView.sizeId;
            const deltaText = opt.delta > 0 ? ` (+৳${opt.delta})` : '';
            return `
                <button
                    type="button"
                    class="option-pill ${active ? 'is-selected' : ''}"
                    role="radio"
                    aria-checked="${active ? 'true' : 'false'}"
                    data-qv-size="${opt.id}"
                >
                    ${escapeHtml(opt.label)}${escapeHtml(deltaText)}
                </button>
            `;
        }).join('');

        dom.qvWrapOptions.innerHTML = WRAP_OPTIONS.map((wrapName) => {
            const active = wrapName === state.quickView.wrap;
            return `
                <button
                    type="button"
                    class="option-pill ${active ? 'is-selected' : ''}"
                    role="radio"
                    aria-checked="${active ? 'true' : 'false'}"
                    data-qv-wrap="${escapeHtml(wrapName)}"
                >
                    ${escapeHtml(wrapName)}
                </button>
            `;
        }).join('');
    }

    function openQuickView(productId) {
        const product = getProductById(productId);
        if (!product) return;

        state.lastFocusedEl = document.activeElement;
        state.quickView = {
            productId: product.id,
            sizeId: 'standard',
            wrap: WRAP_OPTIONS[0],
            quantity: 1
        };

        dom.qvMediaBox.classList.toggle('is-photo', product.imageFit === 'photo');
        dom.qvImage.src = product.image;
        dom.qvImage.alt = product.alt;

        if (product.badge) {
            dom.qvBadge.hidden = false;
            dom.qvBadge.textContent = product.badge;
        } else {
            dom.qvBadge.hidden = true;
        }

        dom.qvCategory.textContent = `${product.categoryLabel} • ${product.occasionLabel}`;
        dom.qvTitle.textContent = product.title;
        dom.qvSubtitle.textContent = product.seriesTag;
        dom.qvDescription.textContent = product.description;
        dom.qvCare.textContent = product.careNote;

        syncQuickViewWishlistBtn(product.id);
        renderQuickViewOptions(product);

        dom.quickViewModal.hidden = false;
        syncBodyScrollLock();
        dom.qvCloseBtn.focus();
    }

    function closeQuickView() {
        dom.quickViewModal.hidden = true;
        syncBodyScrollLock();
        restoreLastFocus();
    }

    /* ======================================================================
       10. EXPRESS CHECKOUT MODAL & FORM VALIDATION
       ====================================================================== */
    function setFieldError(inputEl, errorId, message) {
        const errEl = document.getElementById(errorId);
        if (inputEl) {
            inputEl.setAttribute('aria-invalid', message ? 'true' : 'false');
        }
        if (errEl) {
            errEl.textContent = message;
        }
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    }

    function getTomorrowISO() {
        const d = new Date();
        d.setDate(d.getDate() + 1);
        const yyyy = d.getFullYear();
        const mm = String(d.getMonth() + 1).padStart(2, '0');
        const dd = String(d.getDate()).padStart(2, '0');
        return `${yyyy}-${mm}-${dd}`;
    }

    function openCheckoutModal() {
        if (state.cart.length === 0) {
            showToast('Add a bouquet to your cart before checking out.');
            return;
        }

        closeCartDrawer();
        state.lastFocusedEl = document.activeElement;

        dom.checkoutFormView.hidden = false;
        dom.checkoutSuccessView.hidden = true;
        dom.checkoutForm.reset();

        const todayISO = new Date().toISOString().split('T')[0];
        dom.coDate.min = todayISO;
        dom.coDate.value = getTomorrowISO();

        ['co-name', 'co-email', 'co-phone', 'co-address', 'co-date'].forEach((id) => {
            setFieldError(document.getElementById(id), `err-${id}`, '');
        });

        const { subtotal, delivery, total } = computeCartTotals();
        const itemsHtml = state.cart
            .map(
                (item) => `
                <div class="co-line-item">
                    <span>${item.quantity}&times; ${escapeHtml(item.title)} (${escapeHtml(item.sizeLabel)})</span>
                    <strong>${formatCurrency(item.unitPrice * item.quantity)}</strong>
                </div>
            `
            )
            .join('');

        dom.checkoutOrderSummary.innerHTML = `
            ${itemsHtml}
            <div class="co-divider"></div>
            <div class="co-line-item">
                <span>Subtotal</span>
                <span>${formatCurrency(subtotal)}</span>
            </div>
            <div class="co-line-item">
                <span>Botanical Delivery</span>
                <span>${delivery === 0 ? 'Free' : formatCurrency(delivery)}</span>
            </div>
            <div class="co-divider"></div>
            <div class="co-line-item">
                <strong>Order Total</strong>
                <strong>${formatCurrency(total)}</strong>
            </div>
        `;

        dom.checkoutModal.hidden = false;
        syncBodyScrollLock();
        dom.coName.focus();
    }

    function closeCheckoutModal() {
        dom.checkoutModal.hidden = true;
        syncBodyScrollLock();
        restoreLastFocus();
    }

    function handleCheckoutSubmit(event) {
        event.preventDefault();
        let hasError = false;

        const nameVal = dom.coName.value.trim();
        const emailVal = dom.coEmail.value.trim();
        const phoneVal = dom.coPhone.value.trim();
        const addressVal = dom.coAddress.value.trim();
        const dateVal = dom.coDate.value;

        if (nameVal.length < 2) {
            setFieldError(dom.coName, 'err-co-name', 'Please enter the recipient full name.');
            hasError = true;
        } else {
            setFieldError(dom.coName, 'err-co-name', '');
        }

        if (!isValidEmail(emailVal)) {
            setFieldError(dom.coEmail, 'err-co-email', 'Please enter a valid email address.');
            hasError = true;
        } else {
            setFieldError(dom.coEmail, 'err-co-email', '');
        }

        const digitCount = phoneVal.replace(/\D/g, '').length;
        if (digitCount < 7) {
            setFieldError(dom.coPhone, 'err-co-phone', 'Please enter a valid contact phone number.');
            hasError = true;
        } else {
            setFieldError(dom.coPhone, 'err-co-phone', '');
        }

        if (addressVal.length < 6) {
            setFieldError(dom.coAddress, 'err-co-address', 'Please provide a complete delivery street address.');
            hasError = true;
        } else {
            setFieldError(dom.coAddress, 'err-co-address', '');
        }

        const todayISO = new Date().toISOString().split('T')[0];
        if (!dateVal || dateVal < todayISO) {
            setFieldError(dom.coDate, 'err-co-date', 'Choose today or an upcoming delivery date.');
            hasError = true;
        } else {
            setFieldError(dom.coDate, 'err-co-date', '');
        }

        if (hasError) return;

        const { total } = computeCartTotals();
        const randomCode = Math.floor(1000 + Math.random() * 9000);
        const orderRef = `#FLW-${new Date().getFullYear()}-${randomCode}`;
        const itemsSummary = state.cart
            .map((item) => `${item.quantity}x ${item.title} (${item.sizeLabel})`)
            .join(', ');

        // Persist placed order for the Order Status Tracker
        state.orders.unshift({
            orderRef,
            recipient: nameVal,
            address: addressVal,
            deliveryDate: dateVal,
            total,
            itemsSummary,
            stageIndex: 1
        });
        writeStorage(STORAGE_KEYS.ORDERS, state.orders);
        state.activeTrackedRef = orderRef;

        dom.checkoutOrderRef.textContent = orderRef;
        dom.checkoutSuccessDetails.textContent = `Fresh blooms totaling ${formatCurrency(total)} are scheduled for delivery to ${addressVal} on ${dateVal}. Confirmation sent to ${emailVal}.`;

        state.cart = [];
        writeStorage(STORAGE_KEYS.CART, state.cart);
        renderCart();

        dom.checkoutFormView.hidden = true;
        dom.checkoutSuccessView.hidden = false;
        showToast(`Order ${orderRef} confirmed!`, 'rose');
    }

    /* ======================================================================
       11. CUSTOMER STORIES CAROUSEL & WRITE-A-REVIEW MODAL
       ====================================================================== */
    function renderReviews() {
        if (!dom.reviewsTrack) return;

        const count = state.reviews.length;
        if (state.activeReviewIndex >= count) state.activeReviewIndex = 0;
        if (state.activeReviewIndex < 0) state.activeReviewIndex = count - 1;

        const avg = count
            ? (state.reviews.reduce((sum, r) => sum + Number(r.rating || 5), 0) / count).toFixed(1)
            : '5.0';

        dom.reviewsRatingSummary.innerHTML = `<strong>${escapeHtml(avg)} &starf;</strong> average across <span id="reviews-total-count">${count}</span> verified floral deliveries`;

        dom.reviewsTrack.innerHTML = state.reviews
            .map((review) => {
                const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
                const occasionBadge = review.occasion
                    ? `<span class="review-occasion">${escapeHtml(review.occasion)}</span>`
                    : '';
                return `
                    <article class="review-card">
                        <div class="review-card-top">
                            <span class="review-stars" aria-label="${review.rating} out of 5 stars">${stars}</span>
                            <span class="verified-badge">&#10003; Verified Buyer</span>
                        </div>
                        <blockquote class="review-quote">&ldquo;${escapeHtml(review.text)}&rdquo;</blockquote>
                        <div class="review-footer">
                            <div>
                                <strong class="review-author">${escapeHtml(review.author)}</strong>
                                <span class="review-bouquet">Ordered: ${escapeHtml(review.bouquet)} &bull; ${escapeHtml(review.date)}</span>
                            </div>
                            ${occasionBadge}
                        </div>
                    </article>
                `;
            })
            .join('');

        dom.reviewsTrack.style.transform = `translateX(-${state.activeReviewIndex * 100}%)`;

        dom.reviewsDots.innerHTML = state.reviews
            .map((_, idx) => {
                const active = idx === state.activeReviewIndex;
                return `
                    <button
                        type="button"
                        class="review-dot ${active ? 'is-active' : ''}"
                        role="tab"
                        aria-selected="${active ? 'true' : 'false'}"
                        aria-label="Go to review ${idx + 1}"
                        data-review-dot="${idx}"
                    ></button>
                `;
            })
            .join('');
    }

    function goToReview(index) {
        const count = state.reviews.length;
        if (count === 0) return;
        state.activeReviewIndex = (index + count) % count;
        renderReviews();
    }

    function populateReviewBouquetOptions() {
        if (!dom.revBouquet) return;
        const options = [...PRODUCTS.map((p) => p.title), 'Custom Studio Bouquet'];
        dom.revBouquet.innerHTML = options
            .map((title) => `<option value="${escapeHtml(title)}">${escapeHtml(title)}</option>`)
            .join('');
    }

    function syncStarPicker(rating) {
        state.reviewRating = rating;
        dom.revRatingGroup.querySelectorAll('.star-btn').forEach((btn) => {
            const val = Number(btn.dataset.rating);
            btn.classList.toggle('is-active', val <= rating);
        });
    }

    function openReviewModal() {
        state.lastFocusedEl = document.activeElement;
        dom.reviewForm.reset();
        syncStarPicker(5);
        setFieldError(dom.revName, 'err-rev-name', '');
        setFieldError(dom.revText, 'err-rev-text', '');
        dom.reviewModal.hidden = false;
        syncBodyScrollLock();
        dom.revName.focus();
    }

    function closeReviewModal() {
        dom.reviewModal.hidden = true;
        syncBodyScrollLock();
        restoreLastFocus();
    }

    function handleReviewSubmit(event) {
        event.preventDefault();
        let hasError = false;

        const author = dom.revName.value.trim();
        const bouquet = dom.revBouquet.value;
        const occasion = dom.revOccasion.value.trim();
        const text = dom.revText.value.trim();

        if (author.length < 2) {
            setFieldError(dom.revName, 'err-rev-name', 'Please enter your name.');
            hasError = true;
        } else {
            setFieldError(dom.revName, 'err-rev-name', '');
        }

        if (text.length < 10) {
            setFieldError(dom.revText, 'err-rev-text', 'Please share at least 10 characters about your flowers.');
            hasError = true;
        } else {
            setFieldError(dom.revText, 'err-rev-text', '');
        }

        if (hasError) return;

        state.reviews.push({
            id: `rev-${Date.now()}`,
            author,
            bouquet,
            occasion: occasion || 'Verified Order',
            rating: state.reviewRating,
            date: 'Just now',
            text
        });

        writeStorage(STORAGE_KEYS.REVIEWS, state.reviews);
        state.activeReviewIndex = state.reviews.length - 1;
        renderReviews();
        closeReviewModal();
        showToast('Thank you! Your review has been added to our stories.', 'rose');
    }

    /* ======================================================================
       12. ORDER STATUS TRACKER MODAL
       ====================================================================== */
    function normalizeOrderRef(raw) {
        const cleaned = raw.trim().toUpperCase();
        if (!cleaned) return '';
        return cleaned.startsWith('#') ? cleaned : `#${cleaned}`;
    }

    function renderRecentOrderChips() {
        if (!dom.trackRecentOrders) return;
        const recent = state.orders.slice(0, 4);
        dom.trackRecentOrders.innerHTML =
            '<span class="track-recent-label">Recent IDs:</span>' +
            recent
                .map(
                    (o) =>
                        `<button type="button" class="track-chip" data-track-ref="${escapeHtml(o.orderRef)}">${escapeHtml(o.orderRef)}</button>`
                )
                .join('');
    }

    function renderTrackedOrder(orderRefRaw) {
        const normalized = normalizeOrderRef(orderRefRaw);
        if (!normalized) {
            dom.trackResult.hidden = true;
            dom.trackEmptyMsg.hidden = false;
            dom.trackEmptyMsg.textContent = 'Please enter an order reference such as #FLW-2026-1042.';
            return;
        }

        const order = state.orders.find((o) => o.orderRef.toUpperCase() === normalized);
        if (!order) {
            dom.trackResult.hidden = true;
            dom.trackEmptyMsg.hidden = false;
            dom.trackEmptyMsg.textContent = `No order found matching "${normalized}". Try clicking a recent order chip above or placing a test order.`;
            return;
        }

        state.activeTrackedRef = order.orderRef;
        dom.trackEmptyMsg.hidden = true;
        dom.trackResult.hidden = false;

        dom.trackResRef.textContent = order.orderRef;
        dom.trackResRecipient.textContent = order.recipient;
        dom.trackResMeta.textContent = `${order.address} • Scheduled: ${order.deliveryDate}`;
        dom.trackResStatus.textContent = TRACK_STAGES[order.stageIndex] || TRACK_STAGES[0];
        dom.trackResItems.textContent = order.itemsSummary || `Order Total: ${formatCurrency(order.total)}`;

        dom.trackStepper.querySelectorAll('.track-step').forEach((stepEl) => {
            const idx = Number(stepEl.dataset.step);
            stepEl.classList.toggle('is-complete', idx < order.stageIndex);
            stepEl.classList.toggle('is-current', idx === order.stageIndex);
        });

        dom.trackAdvanceBtn.textContent =
            order.stageIndex >= TRACK_STAGES.length - 1 ? 'Reset Stage Preview' : 'Simulate Next Stage →';
    }

    function openTrackModal(prefillRef = null) {
        state.lastFocusedEl = document.activeElement;
        renderRecentOrderChips();

        const targetRef = prefillRef || state.activeTrackedRef || (state.orders[0] && state.orders[0].orderRef) || '#FLW-2026-1042';
        dom.trackOrderInput.value = targetRef;
        renderTrackedOrder(targetRef);

        dom.trackModal.hidden = false;
        syncBodyScrollLock();
        dom.trackOrderInput.focus();
    }

    function closeTrackModal() {
        dom.trackModal.hidden = true;
        syncBodyScrollLock();
        restoreLastFocus();
    }

    /* ======================================================================
       13. FAQ ACCORDION, SCROLL-REVEAL & FORMS VALIDATION
       ====================================================================== */
    function handleFaqToggle(buttonEl) {
        const isExpanded = buttonEl.getAttribute('aria-expanded') === 'true';
        const panelId = buttonEl.getAttribute('aria-controls');
        const panelEl = document.getElementById(panelId);
        if (!panelEl) return;

        // Close sibling panels for tidy vertical rhythm
        dom.faqAccordion.querySelectorAll('.faq-trigger').forEach((btn) => {
            const otherPanel = document.getElementById(btn.getAttribute('aria-controls'));
            btn.setAttribute('aria-expanded', 'false');
            if (otherPanel) otherPanel.hidden = true;
        });

        if (!isExpanded) {
            buttonEl.setAttribute('aria-expanded', 'true');
            panelEl.hidden = false;
        }
    }

    function initScrollReveal() {
        const targets = document.querySelectorAll('.reveal-on-scroll');
        if (!targets.length) return;

        const prefersReduced =
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced || typeof window.IntersectionObserver !== 'function') {
            targets.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
        );

        targets.forEach((el) => observer.observe(el));
    }

    function showFeedbackBanner(el, message, type) {
        el.hidden = false;
        el.textContent = message;
        el.classList.remove('is-success', 'is-error');
        el.classList.add(type === 'success' ? 'is-success' : 'is-error');
    }

    function handleNewsletterSubmit(event) {
        event.preventDefault();
        const email = dom.newsletterEmail.value.trim();

        if (!isValidEmail(email)) {
            dom.newsletterEmail.setAttribute('aria-invalid', 'true');
            showFeedbackBanner(
                dom.newsletterFeedback,
                'Please enter a valid email address to receive your $30 welcome coupon.',
                'error'
            );
            dom.newsletterEmail.focus();
            return;
        }

        dom.newsletterEmail.setAttribute('aria-invalid', 'false');
        showFeedbackBanner(
            dom.newsletterFeedback,
            `Thank you! Your $30 first-order coupon code BLOOM30 has been sent to ${email}.`,
            'success'
        );
        dom.newsletterForm.reset();
        showToast('Subscribed! Welcome coupon BLOOM30 unlocked.', 'rose');
    }

    function handleContactSubmit(event) {
        event.preventDefault();
        let hasError = false;

        const nameVal = dom.contactName.value.trim();
        const emailVal = dom.contactEmail.value.trim();
        const messageVal = dom.contactMessage.value.trim();

        if (nameVal.length < 2) {
            setFieldError(dom.contactName, 'err-contact-name', 'Please enter your name.');
            hasError = true;
        } else {
            setFieldError(dom.contactName, 'err-contact-name', '');
        }

        if (!isValidEmail(emailVal)) {
            setFieldError(dom.contactEmail, 'err-contact-email', 'Please provide a valid email address.');
            hasError = true;
        } else {
            setFieldError(dom.contactEmail, 'err-contact-email', '');
        }

        if (messageVal.length < 10) {
            setFieldError(dom.contactMessage, 'err-contact-message', 'Tell us a little more about your bouquet or inquiry (min 10 characters).');
            hasError = true;
        } else {
            setFieldError(dom.contactMessage, 'err-contact-message', '');
        }

        if (hasError) {
            dom.contactFeedback.hidden = true;
            return;
        }

        const occasion = dom.contactOccasion.value;
        showFeedbackBanner(
            dom.contactFeedback,
            `Thank you, ${nameVal}! Our studio florist received your ${occasion} inquiry and will reply to ${emailVal} shortly.`,
            'success'
        );
        dom.contactForm.reset();
        showToast('Floral inquiry sent to our studio!', 'rose');
    }

    /* ======================================================================
       14. MOBILE NAVIGATION & EVENT DELEGATION
       ====================================================================== */
    function toggleMobileMenu(forceState) {
        const isOpen = typeof forceState === 'boolean' ? forceState : dom.mobileNav.hidden;
        dom.mobileNav.hidden = !isOpen;
        dom.mobileMenuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    function bindEvents() {
        window.addEventListener(
            'scroll',
            () => {
                dom.siteHeader.classList.toggle('is-scrolled', window.scrollY > 16);
                if (dom.backToTopBtn) {
                    dom.backToTopBtn.hidden = window.scrollY < 420;
                }
            },
            { passive: true }
        );

        if (dom.backToTopBtn) {
            dom.backToTopBtn.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }

        // Mobile hamburger toggle & auto-close on nav click
        dom.mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
        dom.mobileNav.addEventListener('click', (event) => {
            if (event.target.closest('.mobile-nav-link')) {
                toggleMobileMenu(false);
            }
        });

        // Order tracker triggers
        dom.navTrackBtn.addEventListener('click', () => openTrackModal());
        dom.mobileTrackBtn.addEventListener('click', () => openTrackModal());
        dom.footerTrackBtn.addEventListener('click', () => openTrackModal());

        // Hero "Shop Now" button & Hot Deal "Sign Up" button
        document.querySelectorAll('.shop-now-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
            });
        });

        document.querySelectorAll('.sign-up-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const dealsSection = document.getElementById('deals');
                dealsSection?.scrollIntoView({ behavior: 'smooth' });
                window.setTimeout(() => dom.newsletterEmail?.focus(), 450);
                showToast('Enter your email below to claim your 25% off & $30 coupon!');
            });
        });

        // Static clickable cards (Featured arches, Hot Deal image, Instagram tiles)
        document.querySelectorAll('[data-quick-view]').forEach((el) => {
            const productId = el.getAttribute('data-quick-view');
            el.addEventListener('click', () => openQuickView(productId));
            el.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openQuickView(productId);
                }
            });
        });

        // Occasion & Mood cards -> filter shop catalog smoothly
        dom.occasionsGrid.addEventListener('click', (event) => {
            const card = event.target.closest('[data-occasion-mood]');
            if (!card) return;
            selectOccasionMood(card.dataset.occasionMood);
        });

        dom.clearMoodBtn.addEventListener('click', () => {
            state.activeMood = null;
            renderCatalog();
        });

        // Navbar Wishlist button filters by Saved Favorites & jumps to shop
        dom.navWishlistBtn.addEventListener('click', () => {
            const nextFilter = state.activeFilter === 'favorites' ? 'all' : 'favorites';
            setActiveFilter(nextFilter);
            document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        });

        // Shop Search, Clear, Filters & Sort
        dom.shopSearch.addEventListener('input', (event) => {
            state.searchQuery = event.target.value;
            dom.clearSearchBtn.hidden = state.searchQuery.length === 0;
            renderCatalog();
        });

        dom.clearSearchBtn.addEventListener('click', () => {
            state.searchQuery = '';
            dom.shopSearch.value = '';
            dom.clearSearchBtn.hidden = true;
            dom.shopSearch.focus();
            renderCatalog();
        });

        dom.priceSort.addEventListener('change', (event) => {
            state.sortBy = event.target.value;
            renderCatalog();
        });

        dom.categoryFilters.addEventListener('click', (event) => {
            const pill = event.target.closest('.filter-pill');
            if (!pill) return;
            if (pill.dataset.filter === 'all') {
                state.activeMood = null;
            }
            setActiveFilter(pill.dataset.filter);
        });

        dom.resetFiltersBtn.addEventListener('click', resetAllFilters);

        // Product Grid Event Delegation
        dom.productGrid.addEventListener('click', (event) => {
            const actionEl = event.target.closest('[data-action]');
            if (!actionEl) return;

            const action = actionEl.dataset.action;
            const productId = actionEl.dataset.productId;

            if (action === 'toggle-wishlist') {
                event.stopPropagation();
                toggleWishlist(productId);
            } else if (action === 'add-to-cart') {
                event.stopPropagation();
                addToCart(productId);
            } else if (action === 'quick-view') {
                openQuickView(productId);
            }
        });

        // Build Your Own Bouquet Studio Controls
        dom.builderFlowerOptions.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-builder-flower]');
            if (!btn) return;
            state.builder.flowerId = btn.dataset.builderFlower;
            renderBuilder();
        });

        dom.builderSizeOptions.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-builder-size]');
            if (!btn) return;
            state.builder.sizeId = btn.dataset.builderSize;
            renderBuilder();
        });

        dom.builderWrapOptions.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-builder-wrap]');
            if (!btn) return;
            state.builder.wrap = btn.dataset.builderWrap;
            renderBuilder();
        });

        dom.builderRibbonOptions.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-builder-ribbon]');
            if (!btn) return;
            state.builder.ribbon = btn.dataset.builderRibbon;
            renderBuilder();
        });

        dom.builderGiftNote.addEventListener('input', (event) => {
            state.builder.giftNote = event.target.value.slice(0, 120);
            renderBuilder();
        });

        dom.builderAddBtn.addEventListener('click', addCustomBouquetToCart);

        // Customer Reviews Carousel & Write Review Modal
        dom.reviewsPrevBtn.addEventListener('click', () => goToReview(state.activeReviewIndex - 1));
        dom.reviewsNextBtn.addEventListener('click', () => goToReview(state.activeReviewIndex + 1));

        dom.reviewsDots.addEventListener('click', (event) => {
            const dot = event.target.closest('[data-review-dot]');
            if (!dot) return;
            goToReview(Number(dot.dataset.reviewDot));
        });

        dom.reviewsCarousel.addEventListener('keydown', (event) => {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                goToReview(state.activeReviewIndex - 1);
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                goToReview(state.activeReviewIndex + 1);
            }
        });

        let touchStartX = 0;
        dom.reviewsCarousel.addEventListener(
            'touchstart',
            (event) => {
                if (event.changedTouches && event.changedTouches[0]) {
                    touchStartX = event.changedTouches[0].clientX;
                }
            },
            { passive: true }
        );

        dom.reviewsCarousel.addEventListener(
            'touchend',
            (event) => {
                if (!event.changedTouches || !event.changedTouches[0]) return;
                const deltaX = event.changedTouches[0].clientX - touchStartX;
                if (Math.abs(deltaX) > 40) {
                    goToReview(deltaX < 0 ? state.activeReviewIndex + 1 : state.activeReviewIndex - 1);
                }
            },
            { passive: true }
        );

        window.addEventListener(
            'resize',
            () => {
                if (window.innerWidth > 1180 && !dom.mobileNav.hidden) {
                    toggleMobileMenu(false);
                }
            },
            { passive: true }
        );

        dom.openReviewModalBtn.addEventListener('click', openReviewModal);
        dom.reviewCloseBtn.addEventListener('click', closeReviewModal);
        dom.reviewModal.addEventListener('click', (event) => {
            if (event.target === dom.reviewModal) closeReviewModal();
        });
        dom.revRatingGroup.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-rating]');
            if (!btn) return;
            syncStarPicker(Number(btn.dataset.rating));
        });
        dom.reviewForm.addEventListener('submit', handleReviewSubmit);

        // FAQ Accordion
        dom.faqAccordion.addEventListener('click', (event) => {
            const btn = event.target.closest('.faq-trigger');
            if (!btn) return;
            handleFaqToggle(btn);
        });

        // Quick-View Modal Controls
        dom.qvCloseBtn.addEventListener('click', closeQuickView);
        dom.quickViewModal.addEventListener('click', (event) => {
            if (event.target === dom.quickViewModal) closeQuickView();
        });

        dom.qvSizeOptions.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-qv-size]');
            if (!btn) return;
            state.quickView.sizeId = btn.dataset.qvSize;
            const product = getProductById(state.quickView.productId);
            if (product) renderQuickViewOptions(product);
        });

        dom.qvWrapOptions.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-qv-wrap]');
            if (!btn) return;
            state.quickView.wrap = btn.dataset.qvWrap;
            const product = getProductById(state.quickView.productId);
            if (product) renderQuickViewOptions(product);
        });

        dom.qvQtyDec.addEventListener('click', () => {
            if (state.quickView.quantity > 1) {
                state.quickView.quantity -= 1;
                const product = getProductById(state.quickView.productId);
                if (product) renderQuickViewOptions(product);
            }
        });

        dom.qvQtyInc.addEventListener('click', () => {
            if (state.quickView.quantity < 25) {
                state.quickView.quantity += 1;
                const product = getProductById(state.quickView.productId);
                if (product) renderQuickViewOptions(product);
            }
        });

        dom.qvWishlistBtn.addEventListener('click', () => {
            if (state.quickView.productId) toggleWishlist(state.quickView.productId);
        });

        dom.qvAddCartBtn.addEventListener('click', () => {
            const { productId, sizeId, wrap, quantity } = state.quickView;
            if (!productId) return;
            addToCart(productId, sizeId, wrap, quantity);
            closeQuickView();
        });

        // Cart Drawer Controls
        dom.navCartBtn.addEventListener('click', openCartDrawer);
        dom.cartCloseBtn.addEventListener('click', closeCartDrawer);
        dom.cartBackdrop.addEventListener('click', closeCartDrawer);

        dom.cartBrowseBtn.addEventListener('click', () => {
            closeCartDrawer();
            document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' });
        });

        dom.clearCartBtn.addEventListener('click', clearCart);
        dom.checkoutOpenBtn.addEventListener('click', openCheckoutModal);

        dom.cartItemsList.addEventListener('click', (event) => {
            const btn = event.target.closest('[data-cart-action]');
            if (!btn) return;
            const action = btn.dataset.cartAction;
            const key = btn.dataset.cartKey;

            if (action === 'inc') updateCartItemQuantity(key, 1);
            if (action === 'dec') updateCartItemQuantity(key, -1);
            if (action === 'remove') removeCartItem(key);
        });

        // Checkout Modal Controls
        dom.checkoutCloseBtn.addEventListener('click', closeCheckoutModal);
        dom.checkoutDoneBtn.addEventListener('click', closeCheckoutModal);
        dom.checkoutTrackOrderBtn.addEventListener('click', () => {
            const latestRef = dom.checkoutOrderRef.textContent;
            closeCheckoutModal();
            openTrackModal(latestRef);
        });
        dom.checkoutModal.addEventListener('click', (event) => {
            if (event.target === dom.checkoutModal) closeCheckoutModal();
        });
        dom.checkoutForm.addEventListener('submit', handleCheckoutSubmit);

        // Track Order Modal Controls
        dom.trackCloseBtn.addEventListener('click', closeTrackModal);
        dom.trackModal.addEventListener('click', (event) => {
            if (event.target === dom.trackModal) closeTrackModal();
        });
        dom.trackForm.addEventListener('submit', (event) => {
            event.preventDefault();
            renderTrackedOrder(dom.trackOrderInput.value);
        });
        dom.trackRecentOrders.addEventListener('click', (event) => {
            const chip = event.target.closest('[data-track-ref]');
            if (!chip) return;
            const ref = chip.dataset.trackRef;
            dom.trackOrderInput.value = ref;
            renderTrackedOrder(ref);
        });
        dom.trackAdvanceBtn.addEventListener('click', () => {
            const order = state.orders.find((o) => o.orderRef === state.activeTrackedRef);
            if (!order) return;
            order.stageIndex = (order.stageIndex + 1) % TRACK_STAGES.length;
            writeStorage(STORAGE_KEYS.ORDERS, state.orders);
            renderTrackedOrder(order.orderRef);
        });

        // Newsletter & Contact Forms
        dom.newsletterForm.addEventListener('submit', handleNewsletterSubmit);
        dom.contactForm.addEventListener('submit', handleContactSubmit);

        // Escape key closes topmost overlay
        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape') return;
            if (!dom.trackModal.hidden) {
                closeTrackModal();
            } else if (!dom.reviewModal.hidden) {
                closeReviewModal();
            } else if (!dom.checkoutModal.hidden) {
                closeCheckoutModal();
            } else if (!dom.quickViewModal.hidden) {
                closeQuickView();
            } else if (!dom.cartDrawer.hidden) {
                closeCartDrawer();
            } else if (!dom.mobileNav.hidden) {
                toggleMobileMenu(false);
            }
        });
    }

    /* ======================================================================
       15. INITIALIZATION
       ====================================================================== */
    function init() {
        loadPersistedState();
        updateWishlistBadges();
        renderCatalog();
        renderBuilder();
        populateReviewBouquetOptions();
        renderReviews();
        renderCart();
        initScrollReveal();
        bindEvents();
    }

    init();
})();
