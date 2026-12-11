const mongoose = require('mongoose');

const productSchema = mongoose.Schema({
    productName: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    image: {
        type: String,
        required: false
    },
    images: [{ // Array of additional images
        type: String
    }],
    category: {
        type: String,
        required: false
    },
    description: {
        type: String,
        required: false
    },
    material: {
        type: String,
        required: false
    },
    careInstructions: {
        type: String,
        required: false
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Product', productSchema);
