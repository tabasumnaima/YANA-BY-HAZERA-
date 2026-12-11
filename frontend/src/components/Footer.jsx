import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { countries } from '../utils/constants';

/**
 * Footer Component
 * 
 * Extracted from products.html.
 * Includes Newsletter signup, Logo, Support links, Social media, and Payment methods.
 */
const Footer = () => {
    const [currentCurrency, setCurrentCurrency] = useState(localStorage.getItem('currency') || 'PKR');
    const [selectedCountry, setSelectedCountry] = useState(localStorage.getItem('country') || 'Pakistan');

    useEffect(() => {
        const handleCurrencyUpdate = (e) => {
            setCurrentCurrency(e.detail.currency);
            setSelectedCountry(e.detail.country);
        };
        window.addEventListener('currencyUpdate', handleCurrencyUpdate);
        return () => window.removeEventListener('currencyUpdate', handleCurrencyUpdate);
    }, []);

    const handleCurrencyChange = (country, code) => {
        const cleanCode = code.split(' ')[0];
        setCurrentCurrency(cleanCode);
        setSelectedCountry(country);
        localStorage.setItem('currency', cleanCode);
        localStorage.setItem('country', country);
        window.dispatchEvent(new CustomEvent('currencyUpdate', { detail: { currency: cleanCode, country } }));

        const toggle = document.getElementById('footer-toggle');
        if (toggle) toggle.checked = false;
    };

    return (
        <footer className="mt-20">
            <div className="text-center font-serif my-[90px]">
                <div>
                    <p className="text-4xl">V.I.P</p><br />
                    <p className="text-gray-500">Get the latest on restocks and new arrivals here.</p><br />

                    <form className="w-full max-w-sm mx-auto" onSubmit={(e) => e.preventDefault()}>
                        <div className="relative">
                            <input type="email" placeholder="Email" required
                                className="w-full h-12 pl-4 pr-10 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-gray-400" />
                            <button type="submit"
                                className="absolute inset-y-0 right-3 flex items-center text-gray-600 text-xl">
                                →
                            </button>
                        </div>
                    </form>
                </div>
            </div>

            <div className="flex align-middle justify-center">
                <img src="/yana-second-logo.webp" className="w-[400px] h-[220px]" alt="YANA Logo Large" />
            </div>

            <div>
                <p className="mt-[30px] leading-loose text-xl font-serif font-bold text-center">SUPPORT</p><br />
                <div className="leading-loose font-serif text-gray-500 flex justify-center align-middle text-center flex-col">
                    <Link to="/about-us" className="hover:underline">About us</Link>
                    <Link to="/contact-us" className="hover:underline">Contact Us</Link>
                    <Link to="/size-guide" className="hover:underline">Size Guide</Link>
                    <Link to="/privacy-policy" className="hover:underline">Privacy Policy</Link>
                    <Link to="/return-policy" className="hover:underline">Returns Policy</Link>
                    <Link to="/shipping-policy" className="hover:underline">Shipping Policy</Link>
                    <Link to="/terms-of-service" className="hover:underline">Terms of service</Link>
                    <Link to="/care-policy" className="hover:underline">Care Policy</Link>
                </div>
            </div>

            <div className="mt-10 border-t border-gray-200 pt-8 pb-10">
                <div className="flex flex-col items-center space-y-6">
                    {/* Social Media Icons */}
                    <div className="flex space-x-6 hover:animate-pulse">
                        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer"
                            className="text-gray-600 hover:text-pink-600 text-2xl">
                            <i className="fab fa-instagram"></i>
                        </a>
                        <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer"
                            className="text-gray-600 hover:text-black text-2xl">
                            <i className="fab fa-tiktok"></i>
                        </a>
                    </div>

                    {/* Country / Region Dropdown */}
                    <div className="relative">
                        <input type="checkbox" id="footer-toggle" className="hidden peer" />
                        <label htmlFor="footer-toggle" className="flex items-center justify-between min-w-[200px] px-4 py-2 border border-gray-300 rounded-md bg-white cursor-pointer select-none hover:border-gray-400 transition-all text-sm">
                            <span className="text-gray-700">{selectedCountry} | {currentCurrency}</span>
                            <i className="fas fa-chevron-up ml-2 text-[10px] transition-transform peer-checked:rotate-180"></i>
                        </label>

                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-72 bg-white rounded-xl shadow-2xl overflow-hidden opacity-0 invisible peer-checked:opacity-100 peer-checked:visible transition-all duration-300 z-[80] border border-gray-100">
                            <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <span className="text-xs font-bold uppercase tracking-wider">Select Country</span>
                                <label htmlFor="footer-toggle" className="cursor-pointer text-gray-400 hover:text-black"><i className="fas fa-times"></i></label>
                            </div>
                            <div className="max-h-60 overflow-y-auto py-2 scrollbar-hide">
                                {countries.map((c) => (
                                    <div
                                        key={c.name}
                                        onClick={() => handleCurrencyChange(c.name, c.code)}
                                        className="flex justify-between items-center px-6 py-3 cursor-pointer hover:bg-gray-50 group text-sm transition-colors text-left"
                                    >
                                        <span className="text-gray-700">{c.name}</span>
                                        <span className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity uppercase font-medium">{c.code}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Payment Methods */}
                    <div className="flex flex-wrap justify-center gap-3">
                        <img src="/amex-logo.png" className="h-10" alt="Amex" />
                        <img src="/apple-logo.png" className="h-10" alt="Apple Pay" />
                        <img src="/visa-logo.png" className="h-10" alt="Visa" />
                        <img src="/master-card(red-orange).png" className="h-10" alt="Mastercard" />
                        <img src="/paypol-logo.png" className="h-10" alt="PayPal" />
                        <img src="/discover-logo.png" className="h-10" alt="Discover" />
                        <img src="/google-pay-logo.jpeg" className="h-10" alt="Google Pay" />
                        <img src="/ideal-logo.png" className="h-10" alt="iDEAL" />
                    </div>

                    {/* Footer Bottom */}
                    <p className="text-xs text-gray-500">© 2025, YANA Powered by Shopify</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
