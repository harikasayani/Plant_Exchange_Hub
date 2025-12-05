// client/src/components/PlantForm.js
import React, { useState } from 'react';
import axios from 'axios';

const PlantForm = ({ onAdd }) => {
    const [formData, setFormData] = useState({
        plantName: '',
        description: '',
        type: 'plant',
        location: 'Local Community',
        imageUrl: 'https://via.placeholder.com/150'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/plants', formData);
            alert('Plant listing created successfully!');
            onAdd(res.data); // Update parent state with new listing
            // Reset form
            setFormData({
                plantName: '',
                description: '',
                type: 'plant',
                location: 'Local Community',
                imageUrl: 'https://via.placeholder.com/150'
            });
        } catch (err) {
            alert('Failed to create listing. Check server logs.');
        }
    };

    return (
        <form onSubmit={handleSubmit} style={formStyle}>
            <h2>List a Plant for Exchange</h2>
            <input name="plantName" placeholder="Plant Name" value={formData.plantName} onChange={handleChange} required style={inputStyle} />
            <textarea name="description" placeholder="Description" value={formData.description} onChange={handleChange} required style={inputStyle} />
            <select name="type" value={formData.type} onChange={handleChange} required style={inputStyle}>
                <option value="plant">Plant</option>
                <option value="seed">Seed</option>
                <option value="cutting">Cutting</option>
                <option value="eco-idea">Eco-Idea</option>
            </select>
            <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} required style={inputStyle} />
            <button type="submit" style={buttonStyle}>Post Listing</button>
        </form>
    );
};

// Basic inline styles
const formStyle = {
    padding: '20px',
    margin: '20px auto',
    border: '1px solid #ddd',
    borderRadius: '8px',
    maxWidth: '500px',
    backgroundColor: '#f9f9f9'
};
const inputStyle = {
    width: '95%',
    padding: '10px',
    margin: '8px 0',
    borderRadius: '4px',
    border: '1px solid #ccc'
};
const buttonStyle = {
    padding: '10px 15px',
    backgroundColor: '#007BFF',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
};

export default PlantForm;