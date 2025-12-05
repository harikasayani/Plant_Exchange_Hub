// client/src/screens/RegisterScreen.js
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const RegisterScreen = () => {
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post(
                'http://localhost:5000/api/users/register', 
                { username, email, password }
            );
            
            // On success, store token and redirect
            localStorage.setItem('userInfo', JSON.stringify(data));
            setMessage('Registration Successful!');
            navigate('/'); 
        } catch (error) {
            setMessage(error.response.data.message || 'Registration failed.');
        }
    };

    return (
        <div style={containerStyle}>
            <h2>Register</h2>
            {message && <p style={{color: message.includes('Successful') ? 'green' : 'red'}}>{message}</p>}
            <form onSubmit={submitHandler} style={formStyle}>
                <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required style={inputStyle} />
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required style={inputStyle} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={inputStyle} />
                <button type="submit" style={buttonStyle}>Register</button>
            </form>
        </div>
    );
};

 // client/src/screens/RegisterScreen.js (Make sure these are at the bottom of the file)

// ... (code for RegisterScreen component)

const containerStyle = { textAlign: 'center', padding: '50px' };
const formStyle = { display: 'inline-block', minWidth: '300px' };
const inputStyle = { width: '100%', padding: '10px', margin: '10px 0', borderRadius: '4px', border: '1px solid #ccc' };
const buttonStyle = { padding: '10px 20px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' };

export default RegisterScreen;