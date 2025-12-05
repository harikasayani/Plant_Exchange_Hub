// server/routes/plantRoutes.js
const express = require('express');
const router = express.Router();
const PlantListing = require('../models/PlantListing');

// @route   GET /api/plants - READ all listings
router.get('/', async (req, res) => {
    try {
        const listings = await PlantListing.find({ isAvailable: true }).sort({ createdAt: -1 });
        res.json(listings);
    } catch (err) {
        res.status(500).send('Server Error fetching listings');
    }
});

// @route   POST /api/plants - CREATE a new listing
router.post('/', async (req, res) => {
    try {
        const newListing = new PlantListing(req.body);
        const listing = await newListing.save();
        res.status(201).json(listing);
    } catch (err) {
        // Handle validation errors (e.g., missing required fields)
        res.status(400).json({ message: 'Invalid listing data', error: err.message });
    }
});

// @route   PUT /api/plants/:id - UPDATE a listing (e.g., mark as exchanged)
router.put('/:id', async (req, res) => {
    try {
        const updatedListing = await PlantListing.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );
        if (!updatedListing) {
            return res.status(404).json({ message: 'Listing not found' });
        }
        res.json(updatedListing);
    } catch (err) {
        res.status(500).send('Server Error updating listing');
    }
});

// @route   DELETE /api/plants/:id - DELETE a listing
router.delete('/:id', async (req, res) => {
    try {
        const listing = await PlantListing.findByIdAndDelete(req.params.id);
        if (!listing) {
            return res.status(404).json({ message: 'Listing not found' });
        }
        res.json({ message: 'Listing removed' });
    } catch (err) {
        res.status(500).send('Server Error deleting listing');
    }
});

module.exports = router;