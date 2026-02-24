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
        fontWeight: '500',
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

                <section style={sectionStyle}>
                    <h2>Project Overview</h2>
                    <p style={{ fontSize: '16px', color: darkMode ? '#cccccc' : '#666666' }}>
                        In a fast-paced service drive, every minute spent digging through outdated 
                        service manuals or clunky DMS systems is a minute lost. <strong>VIN-sight</strong> is a 
                        productivity tool built for Service Advisors, Technicians, and DIY enthusiasts. 
                        It streamlines the vehicle intake process by providing a unified view of factory 
                        specs and AI-generated maintenance data.
                    </p>
                </section>

                {/* What I Learned */}
                <section style={sectionStyle}>
                    <h2>What I Learned</h2>
                    <ul>
                        <li style={{ marginBottom: '10px' }}>
                            <strong>Chrome Extension Development:</strong> Gained hands-on experience with the Chrome Extensions API, including background scripts, content scripts, and manifest files.
                        </li>
                        <li style={{ marginBottom: '10px' }}>
                            <strong>AI Integration:</strong> Learned how to integrate AI services to generate dynamic maintenance data based on VIN information.
                        </li>
                        <li style={{ marginBottom: '10px' }}>
                            <strong>User-Centered Design:</strong> Developed a deep understanding of the needs of service advisors and technicians, leading to a more intuitive and efficient user interface.
                        </li>
                    </ul>
                </section>

                {/* Technologies Used */}
                <section style={sectionStyle}>
                    <h2>Technologies Used</h2>
                    <div style={techStackStyle}>
                        <span style={techBadgeStyle}>JavaScript(ES6)</span>
                        <span style={techBadgeStyle}>Gemini 1.5 Flash AI</span>
                        <span style={techBadgeStyle}>NHTSA vPio API</span>
                        <span style={techBadgeStyle}>Chrome Manifest V3</span>
                        <span style={techBadgeStyle}>Asynchronous Programming</span>
                    </div>
                </section>

                {/* Key Features */}
                <section style={sectionStyle}>
                    <h2>Key Features</h2>
                    <ul>
                        <li style={{ marginBottom: '10px' }}>
                            <strong>Real-Time VIN Lookup:</strong> Instantly retrieves detailed vehicle information based on VIN input.
                        </li>
                        <li style={{ marginBottom: '10px' }}>
                            <strong>AI-Generated Maintenance Data:</strong> Provides predictive maintenance insights using AI algorithms.
                        </li>
                        <li style={{ marginBottom: '10px' }}>
                            <strong>User-Friendly Interface:</strong> Designed for quick access and easy navigation, enhancing productivity for service advisors and technicians.
                        </li>
                    </ul>
                </section>

                {/* Lessons & Growth */}
                <section style={sectionStyle}>
                    <h2>Lessons & Growth</h2>
                    <p style={{ fontSize: '16px', fontWeight: '500', color: darkMode ? '#cccccc' : '#666666' }}>
                        This project was a significant milestone in my development journey. 
                        It challenged me to learn new technologies and think critically about 
                        user experience in a niche industry. The skills I gained from building 
                        this Chrome extension have been invaluable, and I'm excited to continue 
                        exploring innovative solutions in the automotive service space.
                    </p>
                </section>

                {/* Project Links */}
                <section style={sectionStyle}>
                    <h2>Project Link</h2>
                    <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
                        <a
                            href="https://github.com/corbinreak/VIN-SIGHT"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ ...linkStyle, backgroundColor: darkMode ? '#cccccc' : '#666666'}}
                        >
                            View GitHub Repository
                        </a>
                    </div>
                </section>
            </div>
        </div>
    </>
);

}

export default ChromeExtension;