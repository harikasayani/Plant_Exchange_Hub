// client/src/components/Header.js
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
    const navigate = useNavigate();
    const userInfo = localStorage.getItem('userInfo'); // Check if user is logged in

    const logoutHandler = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    return (
        <header style={headerStyle}>
            <Link to="/" style={logoStyle}>🌱 Plant Hub</Link>
            <nav>
                {userInfo ? (
                    <>
                        <span style={{ marginRight: '15px' }}>Hi, User!</span>
                        <button onClick={logoutHandler} style={navButtonStyle}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={linkStyle}>Login</Link>
                        <Link to="/register" style={linkStyle}>Register</Link>
                    </>
                )}
            </nav>
        </header>
    );
};

const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 30px',
    backgroundColor: '#007BFF',
    color: 'white'
};
const logoStyle = {
    color: 'white',
    textDecoration: 'none',
    fontSize: '1.5em',
    fontWeight: 'bold'
};
const linkStyle = {
    color: 'white',
    textDecoration: 'none',
    marginLeft: '20px'
};
const navButtonStyle = {
    padding: '8px 15px',
    backgroundColor: 'white',
    color: '#007BFF',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    marginLeft: '20px'
};

export default Header;