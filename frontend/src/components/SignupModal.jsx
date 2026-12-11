import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const SignupModal = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const user = localStorage.getItem('user');

        if (!user) {
            const timer = setTimeout(() => {
                setIsVisible(true);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, []);

    const closeModal = () => setIsVisible(false);

    if (!isVisible) return null;

    return (
        <div id="signup-modal" className="fixed inset-0 z-[9999] flex items-center justify-center">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300"
                onClick={closeModal}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white w-[90%] max-w-md p-8 rounded-xl shadow-2xl animate-fadeIn">
                <button
                    onClick={closeModal}
                    className="absolute top-4 right-4 text-gray-500 hover:text-black transition"
                >
                    <i className="fas fa-times text-xl"></i>
                </button>

                <div className="text-center font-serif">
                    <h2 className="text-2xl mb-2 uppercase">Join us</h2>
                    <p className="text-gray-600 mb-6 italic">Sign up to get exclusive offers and updates.</p>

                    <Link
                        to="/signup"
                        onClick={closeModal}
                        className="block w-full bg-black text-white py-3 rounded-md hover:bg-gray-800 transition font-medium mb-3 uppercase tracking-widest text-sm"
                    >
                        Create Account
                    </Link>

                    <Link
                        to="/sign-in"
                        onClick={closeModal}
                        className="block w-full border border-gray-300 text-gray-700 py-3 rounded-md hover:bg-gray-50 transition font-medium uppercase tracking-widest text-sm"
                    >
                        Sign In
                    </Link>

                    <button
                        onClick={closeModal}
                        className="mt-6 text-xs text-gray-500 hover:underline uppercase tracking-widest"
                    >
                        Continue without signing up
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SignupModal;
