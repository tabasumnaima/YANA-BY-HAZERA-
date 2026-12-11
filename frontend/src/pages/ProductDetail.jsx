import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { currencyRates, currencySymbols } from '../utils/constants';

/**
 * ProductDetail Component
 * 
 * Converted from product-detail.html.
 * Handles product data fetching, image display, size selection, 
 * related products, and "Add to Cart" functionality.
 */
const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [relatedProducts, setRelatedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedSize, setSelectedSize] = useState('Classic');
    const [currentCurrency, setCurrentCurrency] = useState(localStorage.getItem('currency') || 'PKR');

    useEffect(() => {
        const handleCurrencyUpdate = (e) => setCurrentCurrency(e.detail.currency);
        window.addEventListener('currencyUpdate', handleCurrencyUpdate);
        return () => window.removeEventListener('currencyUpdate', handleCurrencyUpdate);
    }, []);

    // Fetch product details and related products
    useEffect(() => {
        const fetchProductData = async () => {
            try {
                setLoading(true);
                const [productRes, allProductsRes] = await Promise.all([
                    axios.get(`http://localhost:5000/api/products/${id}`),
                    axios.get('http://localhost:5000/api/products')
                ]);

                setProduct(productRes.data);

                // Set related products (excluding current)
                const related = allProductsRes.data
                    .filter(p => p._id !== id)
                    .slice(0, 5);
                setRelatedProducts(related);

                setLoading(false);
            } catch (err) {
                console.error('Error loading product:', err);
                setError('Error loading product details.');
                setLoading(false);
            }
        };

        if (id) {
            fetchProductData();
        }
    }, [id]);

    const handleAddToCart = async () => {
        if (!product) return;

        // Check for user in localStorage
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            alert('Please sign in to add items to cart');
            navigate('/sign-in');
            return;
        }

        const user = JSON.parse(userStr);
        const userId = user._id || user.id;

        try {
            // Add to backend API
            const response = await axios.post('http://localhost:5000/api/cart/add', {
                userId: userId,
                productId: product._id,
                size: selectedSize,
                quantity: 1
            });

            if (response.status === 200 || response.status === 201) {
                // Update localStorage to sync with UI (as per original logic)
                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                cart.push({
                    ...product,
                    size: selectedSize,
                    quantity: 1
                });
                localStorage.setItem('cart', JSON.stringify(cart));

                // Dispatch event for Header to update count
                window.dispatchEvent(new Event('cartUpdate'));

                alert('Added to cart!');
            }
        } catch (err) {
            console.error('Error adding to cart:', err);
            alert('Error adding to cart. Please ensure you are logged in and the backend is running.');
        }
    };

    if (loading) return <div className="text-center py-20 text-xl font-serif">Loading Product...</div>;
    if (error) return <div className="text-center py-20 text-xl font-serif text-red-500">{error}</div>;
    if (!product) return <div className="text-center py-20 text-xl font-serif">Product Not Found</div>;

    return (
        <div className="product-detail-page bg-white text-gray-800 font-serif">
            <div className="max-w-6xl mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-2 gap-20">

                {/* LEFT SIDE (Image Gallery) */}
                <div className="relative">
                    <div className="aspect-[3/4] w-full rounded-lg overflow-hidden main-image shadow">
                        <img
                            src={product?.image ? (product.image.startsWith('http') ? product.image : (product.image.startsWith('/') ? product.image : `/${product.image}`)) : '/stone.webp'}
                            alt={product?.productName}
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* RIGHT SIDE (Details) */}
                <div>
                    <h1 className="text-3xl font-semibold tracking-tight mb-2 uppercase">{product.productName}</h1>
                    <p className="text-lg text-gray-700 mb-1">
                        {currencySymbols[currentCurrency] || currentCurrency} {(product.price * (currencyRates[currentCurrency] || 1)).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {currentCurrency}
                    </p>
                    <p className="text-sm text-gray-500 mb-5">
                        Taxes included. <span className="underline cursor-pointer">Shipping</span> calculated at checkout.
                    </p>

                    {/* Size Buttons */}
                    <p className="font-semibold mb-2">Size</p>
                    <div className="flex gap-3 mb-4">
                        {['Classic', 'Mini'].map((size) => (
                            <button
                                key={size}
                                onClick={() => setSelectedSize(size)}
                                className={`px-5 py-2 rounded-full border transition ${selectedSize === size
                                    ? 'bg-black text-white border-black'
                                    : 'border-gray-400 hover:bg-black hover:text-white'
                                    }`}
                            >
                                {size}
                            </button>
                        ))}
                    </div>

                    {/* In Stock */}
                    <p className="text-green-600 font-medium mb-4 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                    </p>

                    {/* Action Buttons */}
                    <button
                        onClick={handleAddToCart}
                        className="w-full bg-black text-white py-3 rounded-md mb-3 hover:bg-gray-900 transition flex items-center justify-center gap-2"
                        disabled={product.countInStock <= 0}
                    >
                        {product.countInStock > 0 ? 'Add to cart' : 'Sold Out'}
                    </button>
                    <button className="w-full bg-[#5C3BFF] text-white py-3 rounded-md mb-2 hover:bg-[#472ed4] transition">
                        Buy with Shop
                    </button>

                    {/* Description */}
                    <p className="text-gray-500 mb-5 leading-relaxed tracking-wide text-sm">
                        {product.description || 'No description available.'}
                    </p>
                    <p className="text-gray-500 text-sm mb-5">*INCLUDING HIJAB AND UNDERCAP</p>

                    {/* Details Accordions */}
                    <details className="mb-3 border-t border-gray-200 pt-3" open>
                        <summary className="cursor-pointer font-medium hover:text-black transition">Material</summary>
                        <div className="text-gray-500 mt-2 font-serif text-sm px-2 whitespace-pre-line">
                            {product.material || 'Premium modal with single stitch edge.\nUndercap: Jersey cotton'}
                        </div>
                    </details>

                    <details className="mb-3 border-t border-gray-200 pt-3">
                        <summary className="cursor-pointer font-medium hover:text-black transition">Care Instructions</summary>
                        <div className="text-gray-500 mt-2 font-serif text-sm px-2 whitespace-pre-line">
                            {product.careInstructions || 'We recommend dry cleaning. Alternatively, hand wash in cold water.'}
                        </div>
                    </details>
                </div>
            </div>

            {/* Related Products */}
            <div className="max-w-7xl mx-auto px-8 mt-20 mb-20">
                <h2 className="text-3xl mb-8 font-serif uppercase">Other you might like..</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    {relatedProducts.map(prod => {
                        const relImageUrl = prod.image
                            ? (prod.image.startsWith('http') ? prod.image : (prod.image.startsWith('/') ? prod.image : `/${prod.image}`))
                            : '/stone.webp';

                        return (
                            <div key={prod._id} className="group">
                                <Link to={`/product-detail/${prod._id}`}>
                                    <div
                                        className="h-64 w-full rounded-2xl bg-cover bg-center shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
                                        style={{ backgroundImage: `url(${relImageUrl})` }}
                                    />
                                </Link>
                                <div className="my-3 tracking-widest text-center">
                                    <Link to={`/product-detail/${prod._id}`} className="font-medium hover:underline uppercase block line-clamp-1">
                                        {prod.productName}
                                    </Link>
                                    <p className="text-sm text-gray-500 mt-1">
                                        Rs. {prod.price.toLocaleString()} PKR
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
