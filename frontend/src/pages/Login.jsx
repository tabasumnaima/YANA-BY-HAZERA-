import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

/**
 * Login Page
 * 
 * Converted from sign-in.html.
 * Maintains original Tailwind styling and logic.
 */
const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const [isSuccess, setIsSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                setIsSuccess(true);
                setMessage('Login Successful!');
                // Store user info
                localStorage.setItem('user', JSON.stringify(data));

                // Dispatch event to update header if needed (e.g., login state)
                window.dispatchEvent(new Event('userLogin'));

                setTimeout(() => navigate('/'), 1000);
            } else {
                setIsSuccess(false);
                setMessage(data.message || 'Login failed');
            }
        } catch (error) {
            console.error('Error:', error);
            setMessage('Server error. Please check backend.');
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[calc(100vh-80px)] bg-white py-12">
            <div className="w-[380px] bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
                {/* Logo */}
                <img src="/YANA-LOGO.avif" alt="YANA Logo" className="mx-auto w-46 mb-6" />

                {/* Heading */}
                <h2 className="text-2xl font-semibold text-gray-900 text-left">Sign in</h2>
                <p className="text-gray-500 text-sm mt-1 mb-6 text-left">Choose how you'd like to sign in</p>

                {/* Sign in with Shop button */}
                <button
                    className="w-full bg-[#635BFF] hover:bg-[#5146FF] text-white font-medium rounded-md py-3 mb-6 transition-colors duration-300"
                    onClick={() => console.log('Shop Sign In')}
                >
                    Sign in with Shop
                </button>

                {/* Divider */}
                <div className="flex items-center mb-6">
                    <div className="flex-grow border-t border-gray-300"></div>
                    <span className="mx-3 text-gray-500 text-sm">or</span>
                    <div className="flex-grow border-t border-gray-300"></div>
                </div>

                {/* Email input and Continue button */}
                <form id="loginForm" onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-gray-800 text-sm focus:outline-none focus:ring-1 focus:ring-gray-400"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border border-gray-300 rounded-md px-4 py-2.5 text-gray-800 text-sm mt-3 focus:outline-none focus:ring-1 focus:ring-gray-400"
                    />

                    <button
                        type="submit"
                        className="w-full bg-gray-200 text-gray-500 font-medium rounded-md py-2.5 mt-3 transition duration-300 hover:bg-gray-900 hover:text-white"
                    >
                        Continue
                    </button>
                    {message && (
                        <div className={`mt-3 text-sm text-center ${isSuccess ? 'text-green-500' : 'text-red-500'}`}>
                            {message}
                        </div>
                    )}
                </form>

                {/* Footer Links */}
                <div className="mt-6 text-sm text-gray-500 text-left">
                    <Link to="/return-policy" className="hover:underline mr-3">Privacy policy</Link>
                    <Link to="/terms-of-service" className="hover:underline">Terms of service</Link>
                </div>

                <p className="mt-4 text-center text-sm text-gray-600">
                    Don't have an account? <Link to="/signup" className="text-blue-500 hover:underline">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
