import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './shared/header';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';
import './App.css';

function AppContent() {
    const location = useLocation();
    // Vérifier si c'est une page 404 (toute page non définie)
    const validPaths = ['/', '/menu', '/about', '/portfolio', '/blog', '/contact'];
    const is404 = !validPaths.includes(location.pathname);
    // Masquer le header seulement sur la page 404
    const shouldHideHeader = is404;

    return (
        <div className="App">
            {!shouldHideHeader && <Header />}
            
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/about" element={<About />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/blog" element={<div style={{padding: '2rem', color: 'white', textAlign: 'center', minHeight: '100vh', background: '#000'}}>Blog - En construction 📝</div>} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
