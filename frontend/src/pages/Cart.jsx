import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

/**
 * Cart Component
 * 
 * Converted from cart.html.
 * Manages cart state from localStorage and syncs with backend if needed.
 * Includes quantity management, product removal, and recommendations.
 */
const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [recommendations, setRecommendations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadCart();
        fetchRecommendations();
    }, []);

    const loadCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        // Group items by ID and Size to handle quantities correctly
        const grouped = cart.reduce((acc, item) => {
            const key = `${item._id}-${item.size || 'Classic'}`;
            if (acc[key]) {
                acc[key].qty += (item.quantity || 1);
            } else {
                acc[key] = { ...item, qty: item.quantity || 1 };
            }
            return acc;
        }, {});
        setCartItems(Object.values(grouped));
    };

    const fetchRecommendations = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/products');
            setRecommendations(res.data.slice(0, 4));
            setLoading(false);
        } catch (err) {
            console.error('Error fetching recommendations:', err);
            setLoading(false);
        }
    };

    const updateQty = (id, size, change) => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const index = cart.findIndex(item => item._id === id && (item.size || 'Classic') === size);

        if (index !== -1) {
            if (change > 0) {
                cart.push({ ...cart[index], quantity: 1 });
            } else {
                // Find all instances and remove one
                const itemIndices = cart.map((item, idx) =>
                    item._id === id && (item.size || 'Classic') === size ? idx : -1
                ).filter(idx => idx !== -1);

                if (itemIndices.length > 1) {
                    cart.splice(itemIndices[0], 1);
                }
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
            window.dispatchEvent(new Event('cartUpdate'));
        }
    };

    const removeItem = (id, size) => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const filtered = cart.filter(item => !(item._id === id && (item.size || 'Classic') === size));
        localStorage.setItem('cart', JSON.stringify(filtered));
        loadCart();
        window.dispatchEvent(new Event('cartUpdate'));
    };

    const calculateSubtotal = () => {
        return cartItems.reduce((acc, item) => acc + (item.price * item.qty), 0);
    };

    const handleCheckout = () => {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
            alert('Please sign in to checkout');
            navigate('/sign-in');
            return;
        }
        // Proceed to checkout logic (to be implemented)
        alert('Checkout functionality coming soon!');
    };

    return (
        <div className="cart-page font-serif max-w-7xl mx-auto px-4 py-10 min-h-[50vh]">
            {cartItems.length === 0 ? (
                /* Empty State */
                <div className="text-center py-20">
                    <h1 className="text-4xl leading-loose">Your cart is empty</h1>
                    <Link
                        to="/products"
                        className="inline-block border border-black px-8 py-3 mt-8 hover:bg-black hover:text-white transition uppercase tracking-widest text-sm"
                    >
                        Continue Shopping
                    </Link>
                    <div className="mt-8 text-sm">
                        <h2 className="text-2xl mb-2">Have an account?</h2>
                        <p><Link to="/sign-in" className="hover:underline">Login</Link> to check out faster.</p>
                    </div>
                </div>
            ) : (
                /* Filled State */
                <div>
                    <h1 className="text-3xl mb-8 text-center uppercase tracking-tight">Your Cart</h1>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b text-xs tracking-widest text-gray-500 uppercase">
                                    <th className="py-4 font-normal">Product</th>
                                    <th className="py-4 font-normal">Quantity</th>
                                    <th className="py-4 font-normal text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cartItems.map((item) => (
                                    <tr key={`${item._id}-${item.size}`} className="border-b">
                                        <td className="py-4 flex items-center gap-4">
                                            <Link to={`/product-detail/${item._id}`}>
                                                <img
                                                    src={item.image ? (item.image.startsWith('http') ? item.image : (item.image.startsWith('/') ? item.image : `/${item.image}`)) : '/stone.webp'}
                                                    className="w-16 h-20 object-cover rounded hover:opacity-80 transition"
                                                    alt={item.productName}
                                                />
                                            </Link>
                                            <div>
                                                <Link to={`/product-detail/${item._id}`} className="hover:underline">
                                                    <h3 className="font-medium uppercase">{item.productName}</h3>
                                                </Link>
                                                <div className="text-sm text-gray-500">{item.size || 'Classic'}</div>
                                                <button
                                                    onClick={() => removeItem(item._id, item.size || 'Classic')}
                                                    className="text-xs text-red-500 underline mt-1"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </td>
                                        <td className="py-4">
                                            <div className="flex items-center border border-gray-300 w-fit rounded">
                                                <button
                                                    className="px-3 py-1 hover:bg-gray-100"
                                                    onClick={() => updateQty(item._id, item.size || 'Classic', -1)}
                                                >
                                                    -
                                                </button>
                                                <span className="px-3 py-1 text-sm">{item.qty}</span>
                                                <button
                                                    className="px-3 py-1 hover:bg-gray-100"
                                                    onClick={() => updateQty(item._id, item.size || 'Classic', 1)}
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </td>
                                        <td className="py-4 text-right font-medium">
                                            Rs. {(item.price * item.qty).toLocaleString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-10 flex flex-col items-end border-t pt-8">
                        <div className="flex justify-between w-full md:w-1/3 mb-4 text-lg font-medium">
                            <span>Subtotal</span>
                            <span>Rs. {calculateSubtotal().toLocaleString()} PKR</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-6 font-serif italic">Taxes and shipping calculated at checkout</p>
                        <button
                            onClick={handleCheckout}
                            className="bg-black text-white px-10 py-3 uppercase tracking-widest text-sm hover:bg-gray-800 transition rounded-sm"
                        >
                            Check Out
                        </button>
                    </div>
                </div>
            )}

            {/* Recommendations Section */}
            <div className="mt-20">
                <h2 className="text-xl font-serif mb-8 border-b pb-2">You might also like this:</h2>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 px-4">
                    {recommendations.map(prod => {
                        const recImageUrl = prod.image
                            ? (prod.image.startsWith('http') ? prod.image : (prod.image.startsWith('/') ? prod.image : `/${prod.image}`))
                            : '/stone.webp';

                        return (
                            <div key={prod._id} className="group">
                                <Link to={`/product-detail/${prod._id}`}>
                                    <div
                                        className="h-64 w-full rounded-2xl bg-cover bg-center shadow-lg transition-transform duration-300 group-hover:-translate-y-1"
                                        style={{ backgroundImage: `url(${recImageUrl})` }}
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
                <div className="text-center mt-10">
                    <Link
                        to="/products"
                        className="inline-block border border-gray-200 px-6 py-2 hover:bg-black hover:text-white transition uppercase text-xs tracking-widest"
                    >
                        View All
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
