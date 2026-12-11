import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { countries } from '../utils/constants';

/**
 * Header Component
 * 
 * Includes Top Banner, Main Navigation, Search Overlay, and Sidebar.
 * Converted from index.html / products.html.
 * Uses peer-checked logic for pure CSS interactions where possible,
 * and React state for dynamic data like cart count.
 */
const Header = () => {
    const [cartCount, setCartCount] = useState(0);
    const [bannerIndex, setBannerIndex] = useState(0);
    const [bannerDirection, setBannerDirection] = useState('left');
    const [currentCurrency, setCurrentCurrency] = useState(localStorage.getItem('currency') || 'PKR');
    const [selectedCountry, setSelectedCountry] = useState(localStorage.getItem('country') || 'Pakistan');
    const [isScrolled, setIsScrolled] = useState(false);

    const bannerMessages = [
        "CHAPTER I RESTOKED",
        "CHAPTER II HAS ARRIVED",
        "FREE UK EXPRESS DELIVERY ON ORDERS OVER £50"
    ];

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleCurrencySync = (e) => {
            setCurrentCurrency(e.detail.currency);
            setSelectedCountry(e.detail.country);
        };
        window.addEventListener('currencyUpdate', handleCurrencySync);
        return () => window.removeEventListener('currencyUpdate', handleCurrencySync);
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setBannerDirection('left');
            setBannerIndex((prev) => (prev + 1) % bannerMessages.length);
        }, 7000);
        return () => clearInterval(interval);
    }, []);

    const nextBanner = () => {
        setBannerDirection('left');
        setBannerIndex((prev) => (prev + 1) % bannerMessages.length);
    };
    const prevBanner = () => {
        setBannerDirection('right');
        setBannerIndex((prev) => (prev - 1 + bannerMessages.length) % bannerMessages.length);
    };

    const handleCurrencyUpdate = (country, code) => {
        const cleanCode = code.split(' ')[0];
        setCurrentCurrency(cleanCode);
        setSelectedCountry(country);
        localStorage.setItem('currency', cleanCode);
        localStorage.setItem('country', country);
        window.dispatchEvent(new CustomEvent('currencyUpdate', { detail: { currency: cleanCode, country } }));

        const toggle = document.getElementById('toggle');
        if (toggle) toggle.checked = false;
    };

    useEffect(() => {
        const updateCount = () => {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            // Sum up quantities if they exist, else count items
            const count = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
            setCartCount(count);
        };

        // Initial count
        updateCount();

        // Listen for custom cartUpdate event (dispatched by Add to Cart logic)
        window.addEventListener('cartUpdate', updateCount);
        // Also listen for storage changes (for multiple tabs)
        window.addEventListener('storage', updateCount);

        return () => {
            window.removeEventListener('cartUpdate', updateCount);
            window.removeEventListener('storage', updateCount);
        };
    }, []);

    return (
        <>
            {/* Fixed Header Wrapper */}
            <div className="fixed top-0 left-0 w-full z-[1000]">
                {/* Main toggles (Hidden Checkboxes) */}
                <input type="checkbox" id="menu-toggle" className="hidden peer/menu" />
                <input type="checkbox" id="search-toggle" className="hidden peer/search" />

                {/* Overlay for Sidebar */}
                <label htmlFor="menu-toggle" className="fixed inset-0 bg-black bg-opacity-30 hidden peer-checked/menu:block z-[40]" aria-hidden="true"></label>

                {/* Top Banner */}
                <div className="bg-gray-100 border-b border-gray-200 uppercase text-gray-400">
                    <div className="relative flex items-center justify-center text-[10px] md:text-xs tracking-widest font-medium h-10 overflow-hidden px-10">
                        <button
                            onClick={prevBanner}
                            className="absolute left-4 md:left-8 p-1 text-gray-400 hover:text-black transition-colors"
                        >
                            <i className="fas fa-chevron-left text-[10px]"></i>
                        </button>

                        <div className={`flex items-center justify-center text-center px-4 ${bannerDirection === 'left' ? 'animate-slide-left' : 'animate-slide-right'}`} key={bannerIndex}>
                            {bannerMessages[bannerIndex]}
                        </div>

                        <button
                            onClick={nextBanner}
                            className="absolute right-4 md:right-8 p-1 text-gray-400 hover:text-black transition-colors"
                        >
                            <i className="fas fa-chevron-right text-[10px]"></i>
                        </button>
                    </div>
                </div>

                {/* Main Navigation */}
                <header className="bg-white border-b border-gray-200 font-serif h-20 shadow-sm relative z-50">
                    <div className="max-w-7xl mx-auto flex items-center justify-between h-full px-4 md:px-8">
                        {/* Left: Menu Toggle */}
                        <div className="flex-1 flex justify-start items-center">
                            <label htmlFor="menu-toggle" className="cursor-pointer text-gray-700 hover:text-black transition-colors p-2">
                                <i className="fa-solid fa-bars text-xl peer-checked/menu:hidden"></i>
                                <i className="fas fa-times text-2xl hidden peer-checked/menu:block"></i>
                            </label>
                        </div>

                        {/* Center: Logo */}
                        <div className="flex-none absolute left-1/2 transform -translate-x-1/2">
                            <Link to="/">
                                <img src="/YANA-LOGO.avif" className="h-auto w-40 md:w-46" alt="YANA Logo" />
                            </Link>
                        </div>

                        {/* Right: Icons & Currency */}
                        <div className="flex-1 flex justify-end items-center gap-1 md:gap-4">
                            {/* Currency Dropdown (CSS Controlled) */}
                            <div className="relative hidden lg:block">
                                <input type="checkbox" id="toggle" className="peer hidden" />
                                <label htmlFor="toggle" className="flex items-center justify-between w-48 px-4 py-2 bg-white cursor-pointer select-none hover:underline transition-all text-sm tracking-widest">
                                    <span id="selected-country" className="text-gray-800">{selectedCountry} | {currentCurrency}</span>
                                    <span className="w-2 h-2 border-b-2 border-r-2 border-gray-500 rotate-45 transition-transform peer-checked:rotate-[225deg] ml-2"></span>
                                </label>

                                <div className="absolute right-0 mt-3 w-80 bg-white rounded-xl shadow-2xl overflow-hidden opacity-0 invisible peer-checked:opacity-100 peer-checked:visible transition-all duration-300 z-[80] border border-gray-100">
                                    <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                                        <span className="text-xs font-bold uppercase tracking-wider">Select Country</span>
                                        <label htmlFor="toggle" className="cursor-pointer text-gray-400 hover:text-black"><i className="fas fa-times"></i></label>
                                    </div>
                                    <div id="currency-list" className="max-h-80 overflow-y-auto py-2 scrollbar-hide">
                                        {countries.map((c) => (
                                            <div
                                                key={c.name}
                                                onClick={() => handleCurrencyUpdate(c.name, c.code)}
                                                className="flex justify-between items-center px-6 py-3 cursor-pointer hover:bg-gray-50 group text-sm transition-colors"
                                            >
                                                <span className="text-gray-700">{c.name}</span>
                                                <span className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity uppercase font-medium">{c.code}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Search Icon */}
                            <label htmlFor="search-toggle" className="cursor-pointer hover:text-black transition-colors p-2">
                                <i className="fa-solid fa-magnifying-glass text-lg"></i>
                            </label>

                            {/* User Profile */}
                            <Link to="/sign-in" className="hover:text-black transition-colors p-2 hidden sm:block">
                                <i className="fa-solid fa-user text-lg"></i>
                            </Link>

                            {/* Admin Dashboard */}
                            <Link to="/admin-login" className="hover:text-black transition-colors p-2 text-[10px] md:text-xs font-bold hidden md:block tracking-widest">
                                ADMIN
                            </Link>

                            {/* Cart Icon */}
                            <Link to="/cart" className="cursor-pointer hover:text-black transition-colors p-2 relative">
                                <i className="fa-solid fa-bag-shopping text-lg"></i>
                                {cartCount > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center animate-pulse">
                                        {cartCount}
                                    </span>
                                )}
                            </Link>
                        </div>
                    </div>
                </header>

                {/* Search Overlay Container */}
                <div className="fixed top-0 left-0 w-full bg-white p-6 flex items-center justify-center shadow-lg 
                transform -translate-y-full peer-checked/search:translate-y-0 
                transition-transform duration-500 ease-in-out z-[100] border-b-2 border-gray-100">
                    <div className="relative w-full max-w-2xl flex items-center">
                        <input
                            type="text"
                            placeholder="SEARCH PRODUCTS..."
                            className="w-full p-4 text-xl border-b border-gray-200
                             focus:outline-none focus:border-black transition-all
                              placeholder-gray-300 text-center uppercase tracking-widest
                             font-serif"
                        />
                        <label htmlFor="search-toggle" className="text-2xl text-gray-400
                         hover:text-black cursor-pointer ml-4 p-2 absolute right-0">
                            <i className="fas fa-times"></i>
                        </label>
                    </div>
                </div>

                {/* Sidebar Navigation */}
                <aside className="fixed top-0 left-0 h-full w-[310px] bg-white text-black -translate-x-full peer-checked/menu:translate-x-0 transition-transform duration-500 ease-in-out z-[110] shadow-2xl font-serif">
                    <div className="flex flex-col h-full px-8 py-10">
                        <div className="flex justify-between items-center mb-10">
                            <label htmlFor="menu-toggle" className="cursor-pointer text-3xl hover:text-gray-400 p-2">×</label>
                        </div>

                        <nav className="flex-grow">
                            <ul className="space-y-6 text-lg tracking-wide">
                                <li><Link to="/" className="hover:text-gray-500 transition-colors uppercase">Home</Link></li>

                                {/* Shop Submenu Toggles */}
                                <li>
                                    <input type="checkbox" id="shop-toggle" className="hidden peer/shop" />
                                    <label htmlFor="shop-toggle" className="flex justify-between items-center cursor-pointer hover:text-gray-500 transition-colors uppercase">
                                        <span>Shop</span>
                                        <span className="text-xl transition-transform duration-300 peer-checked/shop:rotate-90">→</span>
                                    </label>
                                    <div className="fixed top-0 left-0 h-full w-[310px] bg-white -translate-x-full peer-checked/shop:translate-x-0 transition-transform duration-500 ease-in-out z-[120] shadow-2xl p-8">
                                        <label htmlFor="shop-toggle" className="flex items-center mb-10 cursor-pointer text-gray-400 hover:text-black uppercase text-sm tracking-widest">
                                            <span className="text-xl mr-2">←</span> Back
                                        </label>
                                        <h2 className="text-2xl font-semibold mb-8 uppercase tracking-tighter border-b pb-2">Shop</h2>
                                        <ul className="space-y-4">
                                            <li><Link to="/premium-model" className="block py-2 border-b border-gray-50 hover:pl-2 transition-all uppercase text-sm">premium model</Link></li>
                                            <li><Link to="/sparkles" className="block py-2 border-b border-gray-50 hover:pl-2 transition-all uppercase text-sm">Sparkles</Link></li>
                                            <li><Link to="/products" className="block py-2 border-b border-gray-50 hover:pl-2 transition-all uppercase text-sm">View All</Link></li>
                                        </ul>
                                    </div>
                                </li>

                                {/* Help Submenu */}
                                <li>
                                    <input type="checkbox" id="help-toggle" className="hidden peer/help" />
                                    <label htmlFor="help-toggle" className="flex justify-between items-center cursor-pointer hover:text-gray-500 transition-colors uppercase">
                                        <span>Help</span>
                                        <span className="text-xl transition-transform duration-300 peer-checked/help:rotate-90">→</span>
                                    </label>
                                    <div className="fixed top-0 left-0 h-full w-[310px] bg-white -translate-x-full peer-checked/help:translate-x-0 transition-transform duration-500 ease-in-out z-[120] shadow-2xl p-8">
                                        <label htmlFor="help-toggle" className="flex items-center mb-10 cursor-pointer text-gray-400 hover:text-black uppercase text-sm tracking-widest">
                                            <span className="text-xl mr-2">←</span> Back
                                        </label>
                                        <h2 className="text-2xl font-semibold mb-8 uppercase tracking-tighter border-b pb-2">Help</h2>
                                        <ul className="space-y-4">
                                            <li><Link to="/contact-us" className="block py-2 border-b border-gray-50 hover:pl-2 transition-all uppercase text-sm">Contact Us</Link></li>
                                            <li><Link to="/shipping-policy" className="block py-2 border-b border-gray-50 hover:pl-2 transition-all uppercase text-sm">Shipping Policy</Link></li>
                                            <li><Link to="/return-policy" className="block py-2 border-b border-gray-50 hover:pl-2 transition-all uppercase text-sm">Return Policy</Link></li>
                                        </ul>
                                    </div>
                                </li>

                                <li><Link to="/about-us" className="hover:text-gray-500 transition-colors uppercase">Our Story</Link></li>
                                <li><Link to="/admin-login" className="hover:text-gray-500 transition-colors uppercase">Admin</Link></li>
                            </ul>
                        </nav>

                        <div className="mt-auto pt-10 border-t border-gray-100 flex gap-6 text-2xl text-gray-400">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors"><i className="fab fa-instagram"></i></a>
                            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors"><i className="fab fa-tiktok"></i></a>
                        </div>
                    </div>
                </aside>
            </div>
        </>
    );
};

export default Header;
