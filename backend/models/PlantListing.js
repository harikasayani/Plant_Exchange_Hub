// server/models/PlantListing.js
const mongoose = require('mongoose');

const PlantListingSchema = new mongoose.Schema({
    // Simplified model: 'owner' field omitted for this minimal example
    plantName: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    type: { 
        type: String,
        enum: ['plant', 'seed', 'cutting', 'eco-idea'],
        default: 'plant'
    },
    location: { // Example: "San Francisco, CA"
        type: String,
        required: true
    },
    isAvailable: {
        type: Boolean,
        default: true
    },
    imageUrl: {
        type: String,
        default: 'https://via.placeholder.com/150'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('PlantListing', PlantListingSchema);