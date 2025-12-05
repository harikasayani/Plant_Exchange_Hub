// client/src/components/PlantCard.js
import React from 'react';

const PlantCard = ({ listing }) => {
    return (
        <div style={cardStyle}>
            <img src={listing.imageUrl} alt={listing.plantName} style={imageStyle} />
            <h3 style={{ margin: '10px 0' }}>{listing.plantName}</h3>
            <p>{listing.description.substring(0, 70)}...</p>
            <p style={{ fontSize: '0.9em', color: '#666' }}>
                Type: {listing.type} | Location: {listing.location}
            </p>
            <button style={buttonStyle}>Request Exchange</button>
        </div>
    );
};

// Basic inline styles (Use a proper CSS file in a real app!)
const cardStyle = {
    border: '1px solid #ccc',
    padding: '15px',
    borderRadius: '8px',
    margin: '10px',
    width: '300px',
    boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
};

const imageStyle = {
    width: '100%',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '4px'
};

const buttonStyle = {
    padding: '10px 15px',
    backgroundColor: '#4CAF50',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginTop: '10px'
};

export default PlantCard;