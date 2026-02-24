import React from 'react';
import vinSightClose from '../assets/VIN-SIGHT-CLOSEUP.jpg';
import { Link } from 'react-router-dom';

function ChromeExtension({ darkMode, setDarkMode }) {
     const containerStyle = {
       maxWidth: '1200px',
       margin: '40px auto',
       padding: '40px 20px',
       backgroundColor: darkMode ? '#121212' : '#f5f5f5',
       color: darkMode ? '#ffffff' : '#333333',
    };

    const headerStyle = {
        textAlign: 'center',
        marginBottom: '40px',
    };


    const contentStyle = {
        display: 'flex',
        flexDirection: 'column',
        gap: '40px',
    };

    const imageContainerStyle = {
        textAlign: 'center',
    };

    const imgStyle = {
        maxWidth: '100%',
        width: 'auto',
        height: 'auto',
        borderRadius: '12px',
        boxShadow: darkMode ? '0 8px 24px rgba(255, 255, 255, 0.1)' : '0 0 10px rgba(0, 0, 0, 0.15)',
    };

    const sectionStyle = {
        marginBottom: '30px',
    };

    const techStackStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
        marginTop: '15px',
    };

    const techBadgeStyle = {
        padding: '8px 16px',
        borderRadius: '20px',
        backgroundColor: darkMode ? '#333333' : '#f0f0f0',
        color: darkMode ? '#ffffff' : '#333333',
        fontSize: '14px',
        border: darkMode ? '1px solid #555555' : '1px solid #dddddd',
    };


    const linkStyle = {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '10px 20px',
        backgroundColor: darkMode ? 'red' : 'red',
        color: '#ffffff',
        textDecoration: 'none',
        borderRadius: '8px',
        marginBottom: '20px',
        transition: 'background-color 0.3s ease',
    };

    return (
    <>
        <div style={containerStyle}>
            <Link to="/" style={linkStyle}>
                Back to Home
            </Link>

            <div style={headerStyle}>
                <h1>VIN-SIGHT Chrome Extension</h1>
                <p style={{ fontSize: '18px', marginTop: '10px' }}>
                    A Chrome extension that provides detailed vehicle information based on VIN numbers.
                </p>
            </div>

            <div style={contentStyle}>
                {/* Image Section */}
                <div style={imageContainerStyle}>
                    <img src={vinSightClose} alt="VIN-SIGHT Chrome Extension" style={imgStyle} />
                </div> 
            </div>
        </div>
    </>
    
);

}

export default ChromeExtension;