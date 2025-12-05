
// /*
// // client/src/screens/HomeScreen.js (UPDATED)

// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom'; // Import useNavigate
// import PlantCard from '../components/PlantCard';
// // NOTE: PlantForm is NO LONGER imported here, it will have its own screen

// const HomeScreen = () => {
//     const [listings, setListings] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const navigate = useNavigate();
    
//     // Check if user is logged in
//     //const userInfo = localStorage.getItem('userInfo'); 

//     const fetchListings = async () => {
//         try {
//             const res = await axios.get('http://localhost:5000/api/plants');
//             setListings(res.data);
//             setLoading(false);
//         } catch (err) {
//             console.error('Error fetching data:', err);
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchListings();
//     }, []);

//     // Handlers for the two main buttons
//     const handleBrowseClick = () => {
//         // Option 1: Scroll to listings (we will use this)
//         document.getElementById('listings-section').scrollIntoView({ behavior: 'smooth' });
//     };

//     const handleAddPlantClick = () => {
//         // if (userInfo) {
//         //     navigate('/add-plant'); // Navigate to the new Add Plant page
//         // } else {
//         //     alert('Please login to add a plant listing.');
//         //     navigate('/login');
//         // }
//         navigate('/add-plant');
//     };

//     return (
//         <div style={{ padding: '20px', textAlign: 'center' }}>
//             <h2>Welcome to the Plant Exchange Hub!</h2>
//             <p>Connect with your community to share and swap green life.</p>
            
//             <div style={buttonGroupStyle}>
//                 <button onClick={handleBrowseClick} style={browseButtonStyle}>
//                     Browse Plant Listings
//                 </button>
//                 <button onClick={handleAddPlantClick} style={addButtonStyle}>
//                     {userInfo ? '➕ Add Your Plant' : 'Login to Add Plant'}
//                 </button>
//             </div>

//             <h3 id="listings-section" style={{ marginTop: '40px' }}>Available Listings</h3>
//             {loading ? (
//                 <p>Loading listings...</p>
//             ) : listings.length === 0 ? (
//                 <p>No plants available yet!</p>
//             ) : (
//                 <div style={gridStyle}>
//                     {listings.map(listing => (
//                         <PlantCard key={listing._id} listing={listing} />
//                     ))}
//                 </div>
//             )}
//         </div>
//     );
// };

// // Styles
// const gridStyle = {
//     display: 'flex',
//     flexWrap: 'wrap',
//     justifyContent: 'center'
// };

// const buttonGroupStyle = {
//     margin: '30px auto',
//     display: 'flex',
//     gap: '20px',
//     justifyContent: 'center'
// };

// const baseButtonStyle = {
//     padding: '12px 25px',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontWeight: 'bold',
//     transition: 'background-color 0.3s'
// };

// const browseButtonStyle = {
//     ...baseButtonStyle,
//     backgroundColor: '#007BFF', // Blue
//     color: 'white',
//     ':hover': { backgroundColor: '#0056b3' }
// };

// const addButtonStyle = {
//     ...baseButtonStyle,
//     backgroundColor: '#28A745', // Green
//     color: 'white',
//     ':hover': { backgroundColor: '#1e7e34' }
// };

// export default HomeScreen;*/
// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import PlantCard from '../components/PlantCard';
// // NOTE: Assuming PlantCard is correctly defined elsewhere

// const HomeScreen = () => {
//     // State to hold fetched plant listings and loading status
//     const [listings, setListings] = useState([]);
//     const [loading, setLoading] = useState(true);
    
//     const navigate = useNavigate();
    
//     // FIX: Read userInfo from localStorage so it is available for button text
//     // The value will be a JSON string or null.
//     const userInfo = localStorage.getItem('userInfo'); 

//     // Function to fetch plant data from the backend API
//     const fetchListings = async () => {
//         try {
//             // This is an open public endpoint that doesn't require a token
//             const res = await axios.get('http://localhost:5000/api/plants');
//             setListings(res.data);
//             setLoading(false);
//         } catch (err) {
//             console.error('Error fetching plant listings:', err);
//             // Optionally set an error state here
//             setLoading(false);
//         }
//     };

//     // useEffect runs once when the component mounts to fetch data
//     useEffect(() => {
//         fetchListings();
//     }, []);

//     // Scroll handler for the 'Browse Listings' button
//     const handleBrowseClick = () => {
//         const listingsSection = document.getElementById('listings-section');
//         if (listingsSection) {
//             listingsSection.scrollIntoView({ behavior: 'smooth' });
//         }
//     };

//     // Navigation handler for the 'Add Plant' button
//     const handleAddPlantClick = () => {
//         // Since the /add-plant route is protected by ProtectedRoutes in App.js, 
//         // a non-logged-in user will be redirected to /login automatically.
//         // We can navigate directly here.
//         navigate('/add-plant');
//     };

//     return (
//         <div style={{ padding: '20px', textAlign: 'center' }}>
//             <h2 style={{ color: '#007BFF' }}>Welcome to the Plant Exchange Hub!</h2>
//             <p>Connect with your community to share and swap green life.</p>
            
//             <div style={buttonGroupStyle}>
//                 <button onClick={handleBrowseClick} style={browseButtonStyle}>
//                     Browse Plant Listings
//                 </button>
//                 <button 
//                     onClick={handleAddPlantClick} 
//                     style={addButtonStyle}
//                     // The button text changes based on login status
//                     title={userInfo ? 'Click to add a new plant listing' : 'You must log in to add a plant'}
//                 >
//                     {userInfo ? '➕ Add Your Plant' : 'Login to Add Plant'}
//                 </button>
//             </div>
//             {userInfo?
//             <h3 id="listings-section" style={{ marginTop: '40px', color: '#28A745' }}>Available Listings</h3>
//             {loading ? (
//                 <p>Loading listings...</p>
//             ) : listings.length === 0 ? (
//                 <p>No plants available yet! Be the first to add one.</p>
//             ) : (
//                 <div style={gridStyle}>
//                     {listings.map(listing => (
//                         <PlantCard key={listing._id} listing={listing} />
//                     ))}
//                 </div>
//             )}
//             :
//             <h2>Login to view the </h2>
//             }
            
//         </div>
//     );
// };

// // --- Inline Styles ---

// const gridStyle = {
//     display: 'flex',
//     flexWrap: 'wrap',
//     justifyContent: 'center',
//     gap: '20px',
//     maxWidth: '1200px',
//     margin: '0 auto'
// };

// const buttonGroupStyle = {
//     margin: '30px auto',
//     display: 'flex',
//     gap: '20px',
//     justifyContent: 'center'
// };

// const baseButtonStyle = {
//     padding: '12px 25px',
//     border: 'none',
//     borderRadius: '6px',
//     cursor: 'pointer',
//     fontWeight: 'bold',
//     transition: 'background-color 0.3s',
//     fontSize: '16px'
// };

// const browseButtonStyle = {
//     ...baseButtonStyle,
//     backgroundColor: '#007BFF', // Primary Blue
//     color: 'white',
// };

// const addButtonStyle = {
//     ...baseButtonStyle,
//     backgroundColor: '#28A745', // Success Green
//     color: 'white',
// };

// // NOTE: For true :hover effects, you would typically use CSS classes or a CSS-in-JS library.

// export default HomeScreen;
// client/src/screens/HomeScreen.js (FIXED)

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import PlantCard from '../components/PlantCard';
// NOTE: Assuming PlantCard is correctly defined elsewhere

const HomeScreen = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    
    const navigate = useNavigate();
    
    // FIX: Read userInfo from localStorage so it is defined
    const userInfo = localStorage.getItem('userInfo'); 

    // Function to fetch plant data from the backend API
    const fetchListings = async () => {
        try {
            // Note: If you want to require a token for fetching listings, 
            // you'd need to add authorization headers here.
            const res = await axios.get('http://localhost:5000/api/plants');
            setListings(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching plant listings:', err);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchListings();
    }, []);

    const handleBrowseClick = () => {
        const listingsSection = document.getElementById('listings-section');
        if (listingsSection) {
            listingsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const handleAddPlantClick = () => {
        // ProtectedRoutes handles redirection if userInfo is null
        navigate('/add-plant');
    };

    const renderPlantListings = () => {
        // This function encapsulates the complex loading/data rendering logic
        return (
            <> 
                <h3 id="listings-section" style={{ marginTop: '40px', color: '#28A745' }}>Available Listings</h3>
                {loading ? (
                    <p>Loading listings...</p>
                ) : listings.length === 0 ? (
                    <p>No plants available yet! Be the first to add one.</p>
                ) : (
                    <div style={gridStyle}>
                        {listings.map(listing => (
                            <PlantCard key={listing._id} listing={listing} />
                        ))}
                    </div>
                )}
            </>
        );
    };

    return (
        <div style={{ padding: '20px', textAlign: 'center' }}>
            <h2 style={{ color: '#007BFF' }}>Welcome to the Plant Exchange Hub!</h2>
            <p>Connect with your community to share and swap green life.</p>
            
            <div style={buttonGroupStyle}>
                <button onClick={handleBrowseClick} style={browseButtonStyle}>
                    Browse Plant Listings
                </button>
                <button 
                    onClick={handleAddPlantClick} 
                    style={addButtonStyle}
                    title={userInfo ? 'Click to add a new plant listing' : 'You must log in to add a plant'}
                >
                    {userInfo ? '➕ Add Your Plant' : 'Login to Add Plant'}
                </button>
            </div>
            
            {/* FIX: Conditional rendering using the function for clarity and correct syntax */}
            {userInfo ? (
                renderPlantListings()
            ) : (
                <h2 style={{ color: '#dc3545', marginTop: '40px' }}>
                    Please log in to view the full plant exchange catalog.
                </h2>
            )}
        </div>
    );
};

// --- Inline Styles ---

const gridStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
    maxWidth: '1200px',
    margin: '0 auto'
};

const buttonGroupStyle = {
    margin: '30px auto',
    display: 'flex',
    gap: '20px',
    justifyContent: 'center'
};

const baseButtonStyle = {
    padding: '12px 25px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
    fontSize: '16px'
};

const browseButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#007BFF', // Primary Blue
    color: 'white',
};

const addButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#28A745', // Success Green
    color: 'white',
};

export default HomeScreen;