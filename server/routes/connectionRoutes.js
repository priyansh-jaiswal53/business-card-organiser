const express = require('express');
const router = express.Router();
const multer = require('multer');
const { storage } = require('../config/cloudinary');
const Connection = require('../models/Connection');

const upload = multer({ storage });

// @desc    Get all connections (Paginated)
// @route   GET /api/connections
router.get('/', async (req, res) => {
    try {
        const { search, page = 1, limit = 10 } = req.query;
        let query = {};
        if (search) {
            query = { companyName: { $regex: search, $options: 'i' } };
        }

        const skip = (page - 1) * limit;
        const total = await Connection.countDocuments(query);
        const connections = await Connection.find(query)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit));

        // Map legacy single imagePath to new imagePaths array
        const mappedConnections = connections.map(conn => {
            const doc = conn.toObject();
            if (doc.imagePath && (!doc.imagePaths || doc.imagePaths.length === 0)) {
                doc.imagePaths = [doc.imagePath];
            }
            return doc;
        });

        res.json({
            connections: mappedConnections,
            total,
            page: parseInt(page),
            totalPages: Math.ceil(total / limit)
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Create a new connection
// @route   POST /api/connections
router.post('/', upload.array('images', 5), async (req, res) => {
    try {
        const { companyName, description, email, contactNumber, address, website, contactPerson, summit } = req.body;
        // With Cloudinary, file.path is the full URL
        const imagePaths = req.files ? req.files.map(file => file.path) : [];

        const newConnection = new Connection({
            companyName,
            description,
            email,
            contactNumber,
            address,
            website,
            contactPerson,
            summit,
            imagePaths
        });

        const savedConnection = await newConnection.save();
        res.status(201).json(savedConnection);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Update a connection
// @route   PUT /api/connections/:id
router.put('/:id', upload.array('images', 5), async (req, res) => {
    try {
        const { companyName, description, email, contactNumber, address, website, contactPerson, summit, existingImages } = req.body;

        // Parse existing images if any
        let imagePaths = existingImages ? JSON.parse(existingImages) : [];

        // Add new images
        if (req.files && req.files.length > 0) {
            const newPaths = req.files.map(file => file.path);
            imagePaths = [...imagePaths, ...newPaths].slice(0, 5);
        }

        const updatedConnection = await Connection.findByIdAndUpdate(
            req.params.id,
            {
                companyName,
                description,
                email,
                contactNumber,
                address,
                website,
                contactPerson,
                summit,
                imagePaths
            },
            { new: true }
        );

        if (!updatedConnection) return res.status(404).json({ message: 'Record not found' });
        res.json(updatedConnection);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Delete a connection
// @route   DELETE /api/connections/:id
router.delete('/:id', async (req, res) => {
    try {
        const connection = await Connection.findById(req.params.id);
        if (!connection) return res.status(404).json({ message: 'Not found' });

        await Connection.deleteOne({ _id: req.params.id });
        res.json({ message: 'Connection removed' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
