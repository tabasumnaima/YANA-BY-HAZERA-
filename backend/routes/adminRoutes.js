const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');

// @route   POST /api/admin/login
// @desc    Auth admin & get token
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    console.log(`[Admin Login Attempt] Email: ${email}, Password: ${password}`); // DEBUG LOG

    try {
        const admin = await Admin.findOne({ email });

        if (admin) {
            console.log(`[Admin Found] ID: ${admin._id}`);
            if (admin.password === password) {
                console.log('[Admin Login Success]');
                res.json({
                    _id: admin._id,
                    email: admin.email,
                    message: "Admin Logged in Successfully"
                });
            } else {
                console.log('[Admin Login Failed] Incorrect Password');
                res.status(401).json({ message: 'Invalid email or password' });
            }
        } else {
            console.log('[Admin Login Failed] Admin Not Found');
            res.status(401).json({ message: 'Invalid email or password' });
        }
    } catch (error) {
        console.error(`[Admin Login Error] ${error.message}`);
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
