const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// @route   GET /api/products
// @desc    Get all products
router.get('/', async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   GET /api/products/:id
// @desc    Get single product
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   POST /api/products
// @desc    Create a product
router.post('/', async (req, res) => {
    console.log('[Create Product Request] Body:', req.body); // DEBUG LOG

    const { productName, price, image, images, category, description, material, careInstructions } = req.body;

    try {
        const product = new Product({
            productName,
            price,
            image,
            images,
            category,
            description,
            material,
            careInstructions
        });

        const createdProduct = await product.save();
        console.log('[Create Product Success] ID:', createdProduct._id); // DEBUG LOG
        res.status(201).json(createdProduct);
    } catch (error) {
        console.error('[Create Product Error]', error.message); // DEBUG LOG
        res.status(500).json({ message: error.message });
    }
});

// @route   PUT /api/products/:id
// @desc    Update a product
router.put('/:id', async (req, res) => {
    const { productName, price, image, images, category, description, material, careInstructions } = req.body;

    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            product.productName = productName || product.productName;
            product.price = price || product.price;
            product.image = image || product.image;
            product.images = images || product.images;
            product.category = category || product.category;
            product.description = description || product.description;
            product.material = material || product.material;
            product.careInstructions = careInstructions || product.careInstructions;

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @route   DELETE /api/products/:id
// @desc    Delete a product
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (product) {
            await Product.deleteOne({ _id: req.params.id });
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
