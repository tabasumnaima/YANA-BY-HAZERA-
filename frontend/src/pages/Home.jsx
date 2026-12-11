import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { currencyRates, currencySymbols } from '../utils/constants';

/**
 * Home Component
 * 
 * Converted from index.html.
 * Maintains exact design, Tailwind classes, and logic.
 * Logic for fetching products and horizontal scrolling is moved into React hooks.
 */
const Home = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [heroIndex, setHeroIndex] = useState(0);
    const [heroDirection, setHeroDirection] = useState('left');
    const [isHeroPaused, setIsHeroPaused] = useState(false);
    const [productIndex, setProductIndex] = useState(1);
    const [currentCurrency, setCurrentCurrency] = useState(localStorage.getItem('currency') || 'PKR');
    const scrollRef = useRef(null);

    const heroImages = [
        "/HERO-IMAGE-1.webp",
        "/HERO-IMAGE-2.webp",
        "/HERO-IMAGE-3.webp"
    ];

    useEffect(() => {
        const handleCurrencyUpdate = (e) => {
            setCurrentCurrency(e.detail.currency);
        };
        window.addEventListener('currencyUpdate', handleCurrencyUpdate);
        return () => window.removeEventListener('currencyUpdate', handleCurrencyUpdate);
    }, []);

    useEffect(() => {
        if (isHeroPaused) return;
        const interval = setInterval(() => {
            setHeroDirection('left');
            setHeroIndex((prev) => (prev + 1) % heroImages.length);
        }, 7000);
        return () => clearInterval(interval);
    }, [isHeroPaused]);

    useEffect(() => {
        const handleScroll = () => {
            if (scrollRef.current) {
                const scrollLeft = scrollRef.current.scrollLeft;
                const width = 256 + 24; // Card width + gap
                const index = Math.round(scrollLeft / width) + 1;
                setProductIndex(Math.min(index, products.length));
            }
        };
        const el = scrollRef.current;
        if (el) el.addEventListener('scroll', handleScroll);
        return () => { if (el) el.removeEventListener('scroll', handleScroll); };
    }, [products.length]);

    const nextHero = () => {
        setHeroDirection('left');
        setHeroIndex((prev) => (prev + 1) % heroImages.length);
    };
    const prevHero = () => {
        setHeroDirection('right');
        setHeroIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
    };

    // Fetch products from backend on mount
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/products');
                setProducts(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error loading products:', err);
                setError('Failed to load products. Ensure backend is running.');
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    // Scroll handlers for the product slider
    const scroll = (direction) => {
        if (scrollRef.current) {
            const scrollAmount = direction === 'left' ? -350 : 350;
            scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    const renderPrice = (price) => {
        const rate = currencyRates[currentCurrency] || 1;
        const symbol = currencySymbols[currentCurrency] || currentCurrency;
        const finalPrice = price * rate;
        return `${symbol} ${finalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    return (
        <div className="home-page">
            {/* Hero Section Carousel */}
            <section className="relative w-full h-[600px] md:h-[800px] overflow-hidden group">
                {/* Images */}
                <div
                    className={`absolute inset-0 bg-cover bg-center transition-all 
                        duration-700 ease-in-out ${heroDirection === 'left' ? 'animate-slide-left' : 'animate-slide-right'}`}
                    style={{ backgroundImage: `url(${heroImages[heroIndex]})` }}
                    key={heroIndex}
                >
                    <div className="absolute inset-0 bg-black/10"></div>
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-24 animate-fadeIn">
                    <Link
                        to="/premium-model"
                        className="text-white border border-white bg-transparent h-10 w-52 
                        flex items-center justify-center transition duration-300 font-serif
                         hover:translate-y-1 hover:translate-x-1 border-opacity-100 uppercase
                          tracking-widest shadow-lg"
                    >
                        PREMIUM MODALS
                    </Link>
                </div>
            </section>

            {/* Hero Controls Below Section */}
            <div className="flex items-center justify-center gap-6 py-6 border-b border-gray-100">
                <div className="flex items-center gap-4 text-gray-400">
                    <button onClick={prevHero} className="hover:text-black transition-colors">
                        <i className="fas fa-chevron-left text-xs"></i>
                    </button>
                    <span className="text-sm font-serif tracking-widest">{heroIndex + 1} / {heroImages.length}</span>
                    <button onClick={nextHero} className="hover:text-black transition-colors">
                        <i className="fas fa-chevron-right text-xs"></i>
                    </button>
                </div>
                <button
                    onClick={() => setIsHeroPaused(!isHeroPaused)}
                    className="text-gray-400 hover:text-black transition-colors"
                >
                    <i className={`fas ${isHeroPaused ? 'fa-play' : 'fa-pause'} text-xs`}></i>
                </button>
            </div>

            {/* Title Section */}
            <div className="ml-5">
                <h1 className="mt-7 text-2xl font-serif uppercase tracking-widest">Matching Modal Sets</h1>
                <p className="mt-2 mb-3 text-lg font-serif italic text-gray-400">Available in two sizes</p>
            </div>

            {/* Dynamic Product Slider */}
            <div className="relative px-4 md:px-8">
                {/* Scroll Buttons */}
                <button
                    onClick={() => scroll('left')}
                    className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all hover:scale-110"
                >
                    <i className="fas fa-chevron-left text-gray-700"></i>
                </button>
                <button
                    onClick={() => scroll('right')}
                    className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white shadow-lg rounded-full p-3 transition-all hover:scale-110"
                >
                    <i className="fas fa-chevron-right text-gray-700"></i>
                </button>

                {/* Scrollable Container */}
                <div
                    ref={scrollRef}
                    className="flex gap-6 overflow-x-auto scroll-smooth pb-6 scrollbar-hide"
                    style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                >
                    {loading ? (
                        <div className="w-full text-center py-20 text-gray-400">Loading products...</div>
                    ) : error ? (
                        <p className="text-red-500 w-full text-center py-20">{error}</p>
                    ) : products.length === 0 ? (
                        <div className="w-full text-center py-20 text-gray-400">No products found.</div>
                    ) : (
                        products.map((product) => {
                            // Ensure leading slash for images from backend
                            const imageUrl = product.image
                                ? (product.image.startsWith('http') ? product.image : (product.image.startsWith('/') ? product.image : `/${product.image}`))
                                : '/stone.webp';

                            return (
                                <div key={product._id} className="flex-shrink-0">
                                    <div className="relative group cursor-pointer w-64">
                                        <Link to={`/product-detail/${product._id}`}>
                                            <div
                                                className="h-80 w-64 rounded-2xl bg-cover bg-center shadow-2xl transition-all duration-300 group-hover:scale-[1.02]"
                                                style={{ backgroundImage: `url(${imageUrl})` }}
                                            />
                                        </Link>
                                        <div className="my-3 tracking-widest text-center">
                                            <Link to={`/product-detail/${product._id}`} className="hover:underline font-medium block uppercase line-clamp-1">
                                                {product.productName}
                                            </Link>
                                            <div className="mt-2 text-sm text-gray-600">
                                                <span>{renderPrice(product.price)}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>

            <div className="text-center mt-10 text-gray-400 underline">
                <Link to="/products">View all</Link>
            </div>

            {/* Feature Section 1: Our Sizing */}
            <div className="flex flex-col md:flex-row items-center justify-center mt-20 px-8 md:px-16">
                <div className="w-full md:w-1/2">
                    <img
                        src="https://www.yanabyhazera.com/cdn/shop/files/E9FE5E39-C76B-4C2F-B7C5-A904C9AD8C68.png?v=1751264668&width=1070"
                        className="w-full h-[500px] object-cover"
                        alt="Sizing Comparison"
                    />
                </div>
                <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-16 text-center md:text-left">
                    <span className="text-gray-500 text-sm tracking-wide font-serif uppercase">Our Sizing</span>
                    <h1 className="text-4xl font-serif mt-2 uppercase">Classic/Mini</h1>
                    <p className="mt-4 text-gray-500 font-serif leading-relaxed">
                        YANA's goal is to ensure there is something for everyone, which is why we have
                        introduced two sizes: the classic size measuring 180x70cm and the mini size at 165x50cm.
                    </p>
                </div>
            </div>

            {/* Feature Section 2: Twelve Shades */}
            <div className="flex flex-col md:flex-row items-center justify-center mt-20 px-8 md:px-16">
                <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-16 text-center md:text-left order-2 md:order-1">
                    <span className="text-gray-500 text-sm tracking-wide font-serif uppercase">Chapter I</span>
                    <h1 className="text-4xl font-serif mt-2 uppercase">Twelve Shades</h1>
                    <p className="mt-4 text-gray-500 font-serif leading-relaxed">
                        Chapter One features 12 shades, offering a mix of neutral and bold colors, which will not only
                        build your collection but also elevate it to new heights.
                    </p>
                </div>
                <div className="w-full md:w-1/2 order-1 md:order-2">
                    <img src="/ALL-COLORS.webp" className="w-full h-[500px] object-cover" alt="Color Palette" />
                </div>
            </div>

            {/* Feature Section 3: Our Material */}
            <div className="flex flex-col md:flex-row items-center justify-center mt-20 px-8 md:px-16">
                <div className="w-full md:w-1/2">
                    <img src="/card-3.webp" className="w-full h-[500px] object-cover" alt="Material Texture" />
                </div>
                <div className="w-full md:w-1/2 mt-8 md:mt-0 md:pl-16 text-center md:text-left">
                    <span className="text-gray-500 text-sm tracking-wide font-serif uppercase">Our Material</span>
                    <h1 className="text-4xl font-serif mt-2 uppercase">Premium Modal</h1>
                    <p className="mt-4 text-gray-500 font-serif leading-relaxed">
                        Premium modal is distinguished by its smooth and airy lightness. Its breathable and flowing
                        drape enables the hijab to gracefully envelop the face and shoulders. The single stitch edge ensures it sits
                        perfectly in place, enhancing your overall look.
                    </p>
                </div>
            </div>

            {/* Our Story Section */}
            <section className="relative mt-8 mb-8 w-full h-[500px]">
                <img src="/SECOND-BACKGROUND.webp" alt="Our Story Background" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40"></div>
                <div className="relative z-10 flex items-center h-full px-10 justify-center lg:justify-start lg:ml-40">
                    <div className="text-left text-white">
                        <h2 className="text-3xl leading-loose md:text-4xl font-serif mb-4">Our Story</h2>
                        <Link
                            to="/about-us"
                            className="px-6 py-2 border border-white text-white hover:bg-white hover:text-black transition rounded-md inline-block"
                        >
                            Explore here
                        </Link>
                    </div>
                </div>
            </section>

            {/* Tagline */}
            <div className="text-center tracking-wide my-20 leading-relaxed px-4">
                <span className="font-serif text-black text-3xl md:text-4xl uppercase">Yana by Hazera</span>
                <br /><br />
                <span className="text-gray-500 my-11 italic text-lg md:text-xl">"The Crossroads of Fashion and Faith"</span>
            </div>

            {/* Support Feature Highlights Carousel */}
            <div className="my-20 px-4 md:px-8">
                <div
                    id="features-slider"
                    className="flex overflow-x-auto lg:grid lg:grid-cols-5 gap-8 pb-10 scrollbar-hide snap-x snap-mandatory lg:snap-none"
                    onScroll={(e) => {
                        const el = e.currentTarget;
                        const index = Math.round(el.scrollLeft / el.offsetWidth) + 1;
                        const indicator = document.getElementById('features-index');
                        if (indicator) indicator.innerText = `${index} / 5`;
                    }}
                >
                    <div className="min-w-[80vw] md:min-w-[40vw] lg:min-w-0 snap-center bg-gray-50/50 p-8 rounded-2xl hover:shadow-lg transition-shadow">
                        <p className="text-sm font-bold text-black font-serif uppercase mb-4 tracking-widest border-b border-gray-100 pb-2">Free Delivery</p>
                        <p className="text-gray-500 font-serif text-sm leading-relaxed">Uncover the Benefits of Free UK Express Delivery on Orders Above £50.</p>
                    </div>

                    <div className="min-w-[80vw] md:min-w-[40vw] lg:min-w-0 snap-center bg-gray-50/50 p-8 rounded-2xl hover:shadow-lg transition-shadow border-t lg:border-t-0 lg:border-l border-gray-100">
                        <p className="text-sm font-bold text-black font-serif uppercase mb-4 tracking-widest border-b border-gray-100 pb-2">Exchanges & Refunds</p>
                        <p className="text-gray-500 font-serif text-sm leading-relaxed">Discover Clarity in Our Transparent Refunds Policy.</p>
                    </div>

                    <div className="min-w-[80vw] md:min-w-[40vw] lg:min-w-0 snap-center bg-gray-50/50 p-8 rounded-2xl hover:shadow-lg transition-shadow border-t lg:border-t-0 lg:border-l border-gray-100">
                        <p className="text-sm font-bold text-black font-serif uppercase mb-4 tracking-widest border-b border-gray-100 pb-2">Premium Quality</p>
                        <p className="text-gray-500 font-serif text-sm leading-relaxed">Each piece is crafted from premium modal fabric, ensuring a soft, breathable fabric that lasts.</p>
                    </div>

                    <div className="min-w-[80vw] md:min-w-[40vw] lg:min-w-0 snap-center bg-gray-50/50 p-8 rounded-2xl hover:shadow-lg transition-shadow border-t lg:border-t-0 lg:border-l border-gray-100">
                        <p className="text-sm font-bold text-black font-serif uppercase mb-4 tracking-widest border-b border-gray-100 pb-2">Customer Service</p>
                        <p className="text-gray-500 font-serif text-sm leading-relaxed">Get Exceptional Support Throughout Each Phase of Your Purchase.</p>
                    </div>

                    <div className="min-w-[80vw] md:min-w-[40vw] lg:min-w-0 snap-center bg-gray-50/50 p-8 rounded-2xl hover:shadow-lg transition-shadow border-t lg:border-t-0 lg:border-l border-gray-100">
                        <p className="text-sm font-bold text-black font-serif uppercase mb-4 tracking-widest border-b border-gray-100 pb-2">Secure Payments</p>
                        <p className="text-gray-500 font-serif text-sm leading-relaxed">Embrace the Confidence of Secure Online Shopping.</p>
                    </div>
                </div>
                {/* Feature Pagination Centered (Visible on mobile) */}
                <div id="features-index" className="flex lg:hidden justify-center text-gray-400 font-serif tracking-widest text-sm mt-4">
                    1 / 5
                </div>
            </div>
        </div >
    );
};

export default Home;
