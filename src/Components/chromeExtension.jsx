import React, { useState } from 'react';
import vinSightClose from '../assets/VIN-SIGHT-CLOSEUP.jpg';
import vinSightExample from '../assets/VIN-SIGHT2.jpg';
import vinSightExampleFurther from '../assets/VIN-SIGHT3.jpg';
import vinSightCloseupExtended from '../assets/VIN-SIGHT-CLOSEUP2.jpg';
import vinSightCloseupFurExtended from '../assets/VIN-SIGHT-CLOSEUP3.jpg';
import { Link } from 'react-router-dom';

function ChromeExtension({ darkMode, setDarkMode }) {
    // SlideShow logic 
    const [slideIndex, setSlideIndex] = useState(0)
    
    // Image Array for the slideshow
    const slides = [
        { src: vinSightClose, alt: 'VIN-SIGHT Chrome Extension', caption: 'VIN-SIGHT Chrome Extension - Main Interface' },
        { src: vinSightExample, alt: 'VIN-SIGHT Example 1', caption: 'VIN-SIGHT Example 1 - Detailed View' },
        { src: vinSightExampleFurther, alt: 'VIN-SIGHT Example 2', caption: 'VIN-SIGHT Example 2 - Further Details' },
        { src: vinSightCloseupExtended, alt: 'VIN-SIGHT Closeup Extended', caption: 'VIN-SIGHT Closeup Extended - Extended View' },
        { src: vinSightCloseupFurExtended, alt: 'VIN-SIGHT Closeup Further Extended', caption: 'VIN-SIGHT Closeup Further Extended - Further Extended View' },
    ]
    
    const moveSlide = (n) => {
        setSlideIndex((prev) => {
            let next = prev + n;
            if (next >= slides.length) return 0; // Loop back to first slide
            if (next < 0) return slides.length - 1; // Loop back to last slide
            return next;
        })
    }
    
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

    const slideshowContainerStyle = {
        position: 'relative',
        maxWidth: '800px',
        margin: 'auto',
        textAlign: 'center',
        lineHeight: 0,
    }

    const arrowStyle = {
        cursor: 'pointer',
        postiion: 'absolute',
        top: '5px',
        width: 'auto',
        top: '50%',
        padding: '16px',
        color: 'white',
        fontWeight: 'bold',
        fontSize: '18px',
        transition: '0.6 ease',
        borderRadius: ' 0 3px 3px 0',
        userSelect: 'none',
        backgroundColor: 'rgba(0,0,0,0.3)',
        border: 'none',
        textDecoration: 'none',        
    }

    const dotStyle = (index) => ({
        cursor: 'pointer',
        height: '15px',
        width: '15px',
        margin: '0 2px',
        backgroundColor: slideIndex === index ? (darkMode ? '#fff' : '#717171') : '#bbb',
        borderRadius: '50%',
        display: 'inline-block',
        transition: 'background-color 0.6s ease',
        border: 'none'
    })

    const imageContainerStyle = {
        textAlign: 'center',
    };

    const imgStyle = {
        maxWidth: '100%',
        maxHeight: '650px',
        width: 'auto',
        height: '100%',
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
                {/* Image / Slide ShowSection */}
                <div style={slideshowContainerStyle}>
                    
                    <img src={slides[slideIndex].src} alt={slides[slideIndex].alt} style={imgStyle} />
                    <div style= {{ color: darkMode ? '#fff' : '#333', padding: '15px 0'}}>
                        {slides[slideIndex].caption}
                    </div>
                    
                    <div style={{ padding: '8px 12px', margin: '8px',  position: 'relative', top: 0, color: darkMode ? '#fff' : '#333', marginLeft: '30px'}}>
                        {slideIndex + 1} / {slides.length}
                    </div>
               

                    <button style={{ ...arrowStyle, left: 0, borderRadius: '3px 0 0 3px'}} onClick={() => moveSlide(-1)}>&#10094;</button>
                    <button style={{ ...arrowStyle, right: 0, borderRadius: '0 3px 3px 0'}} onClick={() => moveSlide(1)}>&#10095;</button>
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