import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Admin Dashboard Page
 * 
 * Converted from admin-dashboard.html.
 * Allows adding, editing, and deleting products.
 */
const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [formData, setFormData] = useState({
        id: '',
        productName: '',
        price: '',
        category: '',
        image: '',
        description: '',
        material: '',
        careInstructions: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const navigate = useNavigate();

    const API_URL = 'http://localhost:5000/api/products';

    useEffect(() => {
        if (!localStorage.getItem('adminUser')) {
            navigate('/admin-login');
        } else {
            fetchProducts();
        }
    }, [navigate]);

    const fetchProducts = async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            setProducts(data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { id, ...productData } = formData;

        try {
            const method = id ? 'PUT' : 'POST';
            const url = id ? `${API_URL}/${id}` : API_URL;

            const res = await fetch(url, {
                method: method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(productData)
            });

            const data = await res.json();

            if (res.ok) {
                alert('Product Saved Successfully!');
                resetForm();
                fetchProducts();
            } else {
                console.error('Save Error:', data);
                alert(`Error saving product: ${data.message || 'Unknown error'}`);
            }
        } catch (err) {
            console.error(err);
        }
    };

    const handleEdit = (product) => {
        setFormData({
            id: product._id,
            productName: product.productName,
            price: product.price,
            category: product.category,
            image: product.image,
            description: product.description || '',
            material: product.material || '',
            careInstructions: product.careInstructions || ''
        });
        setIsEditing(true);
        window.scrollTo(0, 0);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
                fetchProducts();
            } catch (err) {
                console.error(err);
            }
        }
    };

    const resetForm = () => {
        setFormData({
            id: '',
            productName: '',
            price: '',
            category: '',
            image: '',
            description: '',
            material: '',
            careInstructions: ''
        });
        setIsEditing(false);
    };

    const logout = () => {
        localStorage.removeItem('adminUser');
        navigate('/admin-login');
    };

    return (
        <div className="bg-gray-50 font-serif min-h-screen">
            {/* Navbar */}
            <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-serif">YANA Admin Panel</h1>
                <button onClick={logout} className="text-red-500 hover:text-red-700 font-medium">Logout</button>
            </nav>

            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Add Product Form */}
                <div className="bg-white p-6 rounded-lg shadow mb-8">
                    <h2 className="text-xl font-semibold mb-4">{isEditing ? 'Edit Product' : 'Add Product'}</h2>
                    <form id="productForm" onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            type="text"
                            id="productName"
                            placeholder="Product Name"
                            required
                            value={formData.productName}
                            onChange={handleInputChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="number"
                            id="price"
                            placeholder="Price (PKR)"
                            required
                            value={formData.price}
                            onChange={handleInputChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="text"
                            id="category"
                            placeholder="Category"
                            required
                            value={formData.category}
                            onChange={handleInputChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="text"
                            id="image"
                            placeholder="Image Filename (e.g., stone-1.webp)"
                            required
                            value={formData.image}
                            onChange={handleInputChange}
                            className="border p-2 rounded"
                        />
                        <textarea
                            id="description"
                            placeholder="Description"
                            value={formData.description}
                            onChange={handleInputChange}
                            className="border p-2 rounded md:col-span-2"
                        ></textarea>
                        <input
                            type="text"
                            id="material"
                            placeholder="Material Info"
                            value={formData.material}
                            onChange={handleInputChange}
                            className="border p-2 rounded"
                        />
                        <input
                            type="text"
                            id="careInstructions"
                            placeholder="Care Instructions"
                            value={formData.careInstructions}
                            onChange={handleInputChange}
                            className="border p-2 rounded"
                        />

                        <div className="md:col-span-2 flex gap-4">
                            <button
                                type="submit"
                                className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
                            >
                                {isEditing ? 'Update Product' : 'Add Product'}
                            </button>
                            {isEditing && (
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="bg-gray-300 text-black px-6 py-2 rounded hover:bg-gray-400"
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                {/* Product List */}
                <div className="bg-white p-6 rounded-lg shadow">
                    <h2 className="text-xl font-semibold mb-4">Current Products</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="p-3 border-b">Image</th>
                                    <th className="p-3 border-b">Name</th>
                                    <th className="p-3 border-b">Category</th>
                                    <th className="p-3 border-b">Price</th>
                                    <th className="p-3 border-b">Actions</th>
                                </tr>
                            </thead>
                            <tbody id="productTableBody">
                                {products.map(product => (
                                    <tr key={product._id}>
                                        <td className="p-3 border-b">
                                            <img src={product.image} alt={product.productName} className="w-12 h-12 object-cover rounded" />
                                        </td>
                                        <td className="p-3 border-b font-medium">{product.productName}</td>
                                        <td className="p-3 border-b text-gray-600">{product.category}</td>
                                        <td className="p-3 border-b">Rs. {product.price}</td>
                                        <td className="p-3 border-b">
                                            <button onClick={() => handleEdit(product)} className="text-blue-600 hover:text-blue-800 mr-3">
                                                <i className="fas fa-edit"></i>
                                            </button>
                                            <button onClick={() => handleDelete(product._id)} className="text-red-500 hover:text-red-700">
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
