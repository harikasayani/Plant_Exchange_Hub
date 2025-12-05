// client/src/screens/AddPlantScreen.js

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddPlantScreen = () => {
    const navigate = useNavigate();
    const userInfo = localStorage.getItem('userInfo');

    // Redirect if not logged in
    if (!userInfo) {
        alert('You must be logged in to add a plant.');
        navigate('/login');
        return null; 
    }

    const [formData, setFormData] = useState({
        plantName: '',
        description: '',
        type: 'plant',
        location: '',
        quantity: 1, // NEW FIELD
        phoneNumber: '', // NEW FIELD
        imageUrl: '', // Required for demo (In real app, use file upload)
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('Posting...');
        try {
            // Include token in headers (simple way to mimic authentication)
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    // Note: True authorization requires a middleware on the backend
                    // Authorization: `Bearer ${JSON.parse(userInfo).token}` 
                },
            };
            
            await axios.post('http://localhost:5000/api/plants', formData, config);
            
            setMessage('Plant listing created successfully! Redirecting...');
            setTimeout(() => {
                navigate('/');
            }, 2000); 

        } catch (err) {
            setMessage('Failed to create listing. Please fill all fields.');
        }
    };

    return (
        <div style={containerStyle}>
            <h2>Post Your Plant for Exchange</h2>
            {message && <p style={{color: message.includes('successfully') ? 'green' : 'red'}}>{message}</p>}

            <form onSubmit={handleSubmit} style={formStyle}>
                <input name="plantName" placeholder="Plant Name" value={formData.plantName} onChange={handleChange} required style={inputStyle} />
                <textarea name="description" placeholder="Detailed Description" value={formData.description} onChange={handleChange} required style={inputStyle} />
                
                {/* Custom Fields */}
                <input name="quantity" type="number" placeholder="Number of Plants/Cuttings" value={formData.quantity} onChange={handleChange} required style={inputStyle} min="1" />
                <input name="location" placeholder="City or Neighborhood" value={formData.location} onChange={handleChange} required style={inputStyle} />
                <input name="phoneNumber" type="tel" placeholder="Contact Phone Number" value={formData.phoneNumber} onChange={handleChange} required style={inputStyle} />
                <input name="imageUrl" placeholder="Image URL (e.g., from Imgur)" value={formData.imageUrl} onChange={handleChange} required style={inputStyle} />
                
                <select name="type" value={formData.type} onChange={handleChange} required style={inputStyle}>
                    <option value="plant">Plant</option>
                    <option value="seed">Seed</option>
                    <option value="cutting">Cutting</option>
                    <option value="eco-idea">Eco-Idea</option>
                </select>
                
                <button type="submit" style={buttonStyle}>Submit Listing</button>
            </form>
        </div>
    );
};

// Styles
const containerStyle = { textAlign: 'center', padding: '20px' };
const formStyle = { margin: '20px auto', border: '1px solid #ddd', borderRadius: '8px', maxWidth: '500px', backgroundColor: '#f9f9f9', padding: '20px' };
const inputStyle = { width: '95%', padding: '10px', margin: '8px 0', borderRadius: '4px', border: '1px solid #ccc' };
const buttonStyle = { padding: '12px 25px', backgroundColor: '#28A745', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', marginTop: '15px' };


export default AddPlantScreen;