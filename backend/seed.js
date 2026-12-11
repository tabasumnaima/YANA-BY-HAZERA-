const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product');
const Admin = require('./models/Admin');
const connectDB = require('./db');

dotenv.config();
connectDB();

const products = [
    { productName: "VANTA BLACK", price: 5500, image: "premium-model-1.webp", category: "Premium Modal" },
    { productName: "UMBER BROWN", price: 5500, image: "premium-model-2.webp", category: "Premium Modal" },
    { productName: "BRULEE BEIGE", price: 5500, image: "premium-model-3.webp", category: "Premium Modal" },
    { productName: "MIDNIGHT BLUE", price: 5900, image: "premium-model-4.webp", category: "Premium Modal" },
    { productName: "ROSEWOOD", price: 5900, image: "premium-model-5.webp", category: "Premium Modal" },
    { productName: "MOSS", price: 5900, image: "premium-model-6.webp", category: "Premium Modal" },
    { productName: "WESTERIA", price: 5500, image: "premium-model-7.webp", category: "Premium Modal" },
    { productName: "ICE GRAY", price: 5500, image: "premium-model-8.webp", category: "Premium Modal" },
    { productName: "OFFWHITE", price: 5500, image: "premium-model-10.webp", category: "Premium Modal" },
    { productName: "STONE", price: 5500, image: "premium-model-12.webp", category: "Premium Modal" },
    { productName: "OLD MAHOGANY", price: 5500, image: "premium-model-11.webp", category: "Premium Modal" },
    { productName: "MEADOW MIST", price: 5500, image: "premium-model-100.webp", category: "Premium Modal" },
    { productName: "FROSTY BLUE", price: 5500, image: "premium-model-13.webp", category: "Premium Modal" },
    { productName: "PEACH PIE", price: 5500, image: "premium-model-14.webp", category: "Premium Modal" },
    { productName: "NIGHT SKY", price: 5500, image: "premium-model-15.webp", category: "Premium Modal" },
    { productName: "GREY DAY", price: 5500, image: "premium-model-16.webp", category: "Premium Modal" },
];

const admins = [
    { email: "admin@example.com", password: "admin" } // Hardcoded admin
];

const seedData = async () => {
    try {
        await Product.deleteMany();
        await Product.insertMany(products);
        console.log('Products Imported!');

        await Admin.deleteMany();
        await Admin.insertMany(admins);
        console.log('Admin Imported!');

        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

seedData();
