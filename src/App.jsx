import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './Components/Header';
import About from './Components/About';
import Projects from './Components/Projects';
import Contact from './Components/Contact';
import Footer from './Components/Footer';
import AboutExtended from './Components/About-Extended';
import Project1  from './Components/Project1';
import Project2  from './Components/Project2';
import Project3 from './Components/Project3';
import Project4 from './Components/Project4';
import ChromeExtension from './Components/chromeExtension';

import './App.css';




  function MainContent({ darkMode, setDarkMode }) {
    const location = useLocation();

    const showMain = location.pathname === '/';

    return (

      <>
        {showMain && (
          <>
            <About darkMode={darkMode} setDarkMode={setDarkMode} />
            <Projects darkMode={darkMode} setDarkMode={setDarkMode} />
          </>
        )}
        <div className="content">
          <Routes>
              <Route path="/" element={<Contact />} />
              <Route path="/about-extended" element={<AboutExtended darkMode={darkMode} setDarkMode={setDarkMode} />} />
              <Route path="/Project1" element={<Project1 darkMode={darkMode} setDarkMode={setDarkMode} />} />
              <Route path="/Project2" element={<Project2 darkMode={darkMode} setDarkMode={setDarkMode} />} />
              <Route path="/Project3" element={<Project3 darkMode={darkMode} setDarkMode={setDarkMode} />} />
              <Route path="/Project4" element={<Project4 darkMode={darkMode} setDarkMode={setDarkMode} />} />
              <Route path="/chromeExtension" element={<ChromeExtension darkMode={darkMode} setDarkMode={setDarkMode} />} />
          </Routes>
        </div>
      </>
    );
  }
 function App() {

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    document.documentElement.className = darkMode ? 'dark' : 'light';
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

 return (
  <BrowserRouter>
  <div className="App">
    <Header darkMode={darkMode} setDarkMode={setDarkMode} />
    <div>
    <MainContent darkMode={darkMode} setDarkMode={setDarkMode} />
    </div>
    <div className="footer">
      <div className="footer-line">
        <p style={{ marginTop: '15px' }}>&copy; 2025 Corbin Reak</p>
        <Footer darkMode={darkMode} setDarkMode={setDarkMode} />
      </div>
    </div>
  </div>
</BrowserRouter>
);


}

export default App
