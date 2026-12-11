import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { currencyRates, currencySymbols } from '../utils/constants';

/**
 * Products Component
 * 
 * Converted from products.html.
 * Includes filtering by availability, multiple sorting options,
 * and dynamic currency conversion.
 */
const Products = ({ category }) => {
    const [allProducts, setAllProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter & Sort State
    const [sortOption, setSortOption] = useState('Featured');
    const [availability, setAvailability] = useState({ inStock: false, outOfStock: false });

    // Currency State
    const [currentCurrency, setCurrentCurrency] = useState(localStorage.getItem('currency') || 'PKR');

    useEffect(() => {
        const handleCurrencyUpdate = (e) => {
            setCurrentCurrency(e.detail.currency);
        };
        window.addEventListener('currencyUpdate', handleCurrencyUpdate);
        return () => window.removeEventListener('currencyUpdate', handleCurrencyUpdate);
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/products');
                setAllProducts(response.data);
                setLoading(false);
            } catch (err) {
                console.error('Error loading products:', err);
                setError('Failed to load products. Ensure backend is running.');
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        applyFiltersAndSort();
    }, [allProducts, sortOption, availability, category]);

    const applyFiltersAndSort = () => {
        let result = [...allProducts];

        // 0. Category Filter
        if (category) {
            result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
        }

        // 1. Availability Filter
        if (availability.inStock && !availability.outOfStock) {
            result = result.filter(p => p.countInStock > 0);
        } else if (!availability.inStock && availability.outOfStock) {
            result = result.filter(p => p.countInStock <= 0);
        }

        // 2. Sort
        switch (sortOption) {
            case 'Price, low to high':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'Price, high to low':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'Alphabetically, A-Z':
                result.sort((a, b) => a.productName.localeCompare(b.productName));
                break;
            case 'Alphabetically, Z-A':
                result.sort((a, b) => b.productName.localeCompare(a.productName));
                break;
            case 'Date, new to old':
                result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
                break;
            case 'Date, old to new':
                result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
                break;
            default:
                break;
        }

        setFilteredProducts(result);
    };

    const renderPrice = (price) => {
        const rate = currencyRates[currentCurrency] || 1;
        const symbol = currencySymbols[currentCurrency] || currentCurrency;
        const finalPrice = price * rate;
        return `${symbol} ${finalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    };

    return (
        <div className="products-page">
            <h1 className="text-4xl font-serif pl-10 py-5 uppercase">{category || 'All Products'}</h1>

            <div className="bg-white font-serif text-gray-600">
                {/* Main Filter/Sort Bar */}
                <div className="flex items-center justify-between mx-10 my-10 flex-wrap gap-6">
                    <div className="flex gap-10">
                        <div className="relative w-16 hidden sm:block">
                            <p className="text-gray-600">Filter:</p>
                        </div>

                        {/* Availability Dropdown */}
                        <div className="relative z-50 hidden sm:block">
                            <input type="checkbox" id="Availability" className="hidden peer/Availability" />
                            <label htmlFor="Availability" className="cursor-pointer hover:underline flex items-center text-gray-600">
                                Availability
                            </label>
                            <label htmlFor="Availability" className="fixed inset-0 bg-black bg-opacity-0 hidden peer-checked/Availability:block z-40"></label>
                            <ul className="absolute top-full left-0 w-80 border border-black rounded-2xl bg-white shadow-lg opacity-0 peer-checked/Availability:opacity-100 transform -translate-y-2 peer-checked/Availability:translate-y-3 transition-all duration-300 ease-in-out z-50">
                                <li className="p-3 text-gray-600 border-b flex justify-between">
                                    <span>{[availability.inStock, availability.outOfStock].filter(Boolean).length} selected</span>
                                    <span
                                        className="underline hover:decoration-2 cursor-pointer"
                                        onClick={() => setAvailability({ inStock: false, outOfStock: false })}
                                    >
                                        Reset
                                    </span>
                                </li>
                                <li className="p-3 text-gray-600 hover:bg-gray-100">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={availability.inStock}
                                            onChange={(e) => setAvailability(prev => ({ ...prev, inStock: e.target.checked }))}
                                        />
                                        <span>In stock</span>
                                    </label>
                                </li>
                                <li className="p-3 text-gray-400">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={availability.outOfStock}
                                            onChange={(e) => setAvailability(prev => ({ ...prev, outOfStock: e.target.checked }))}
                                        />
                                        <span>Out of stock</span>
                                    </label>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Sort Section */}
                    <div className="flex items-center space-x-3 md:ml-auto">
                        <span className="text-sm font-medium">Sort by:</span>
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value)}
                            className="border border-gray-300 rounded-md px-3 py-1.5 text-sm text-gray-700 focus:outline-none cursor-pointer"
                        >
                            <option>Featured</option>
                            <option>Best Selling</option>
                            <option>Alphabetically, A-Z</option>
                            <option>Alphabetically, Z-A</option>
                            <option>Price, low to high</option>
                            <option>Price, high to low</option>
                            <option>Date, old to new</option>
                            <option>Date, new to old</option>
                        </select>
                    </div>

                    {/* Product Count */}
                    <div className="text-sm font-medium text-gray-600">
                        {filteredProducts.length} products
                    </div>
                </div>
            </div>

            {/* Product Grid */}
            <div id="products-container" className="flex justify-center flex-wrap gap-5 px-10 pb-20 min-h-[400px]">
                {loading ? (
                    <div className="w-full text-center py-20 text-gray-400">Loading products...</div>
                ) : error ? (
                    <div className="w-full text-center py-10 text-red-500">{error}</div>
                ) : filteredProducts.length === 0 ? (
                    <div className="w-full text-center py-20 text-gray-500">No products found.</div>
                ) : (
                    filteredProducts.map(product => {
                        const imageUrl = product.image
                            ? (product.image.startsWith('http') ? product.image : (product.image.startsWith('/') ? product.image : `/${product.image}`))
                            : '/stone.webp';

                        return (
                            <div key={product._id} className="w-64">
                                <Link to={`/product-detail/${product._id}`}>
                                    <div
                                        className="bg-gray-100 relative group cursor-pointer h-80 w-64 rounded-2xl bg-cover bg-center shadow-2xl transition-all duration-300 hover:scale-[1.02]"
                                        style={{ backgroundImage: `url(${imageUrl})` }}
                                    />
                                </Link>
                                <div className="my-3 tracking-widest">
                                    <Link to={`/product-detail/${product._id}`} className="hover:underline uppercase font-medium line-clamp-1 block">
                                        {product.productName}
                                    </Link>
                                    <div className="mt-3 text-gray-600">
                                        <span>{renderPrice(product.price)}</span>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default Products;
